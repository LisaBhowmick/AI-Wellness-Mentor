import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import whatsappRouter from './whatsapp/routes';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static assets (for generated images and audio files)
app.use('/generatedImages', express.static(path.join(__dirname, '..', 'generatedImages')));
app.use('/audioFile', express.static(path.join(__dirname, '..', 'audioFile')));

// Routes
app.use('/whatsapp', whatsappRouter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'AI Wellness Mentor is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📱 WhatsApp webhook: http://localhost:${PORT}/whatsapp/webhook`);
});
