import { Router, Request, Response } from 'express';
import { telegramService } from './service';

const router = Router();

// Webhook endpoint for Telegram updates (POST)
router.post('/webhook', async (req: Request, res: Response) => {
    try {
        const update = req.body;

        if (!update) {
            return res.sendStatus(400);
        }

        // Process the update
        await telegramService.processUpdate(update);

        return res.sendStatus(200);
    } catch (error) {
        console.error('[Telegram] Error processing webhook update:', error);
        return res.sendStatus(500);
    }
});

// Health check endpoint for Telegram bot
router.get('/status', (req: Request, res: Response) => {
    res.json({
        status: 'ok',
        message: 'Telegram bot is running',
        mode: process.env.TELEGRAM_WEBHOOK_URL ? 'webhook' : 'polling'
    });
});

export default router;
