// Load environment variables FIRST before any other imports
import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import path from 'path';
import telegramRouter from './telegram/routes';
import { telegramService } from './telegram/service';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static assets (for generated images and audio files)
app.use('/generatedImages', express.static(path.join(__dirname, '..', 'generatedImages')));
app.use('/audioFile', express.static(path.join(__dirname, '..', 'audioFile')));

// Routes
app.use('/telegram', telegramRouter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'AI Wellness Mentor is running' });
});

// Start server
app.listen(PORT, async () => {
  console.log(`🚀 Server is running on port ${PORT}`);

  const webhookUrl = process.env.TELEGRAM_WEBHOOK_URL;
  if (webhookUrl) {
    console.log(`📱 Telegram webhook mode enabled`);
    console.log(`📱 Webhook endpoint: ${webhookUrl}/telegram/webhook`);
    await telegramService.setWebhook(webhookUrl);
  } else {
    console.log(`📱 Telegram polling mode enabled (good for local development)`);
  }

  console.log(`✅ Telegram bot is ready!`);
});
