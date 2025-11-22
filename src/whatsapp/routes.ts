import { Router, Request, Response } from 'express';
import { whatsappService } from './service';

const router = Router();

// Webhook verification endpoint (GET)
router.get('/webhook', (req: Request, res: Response) => {
    const mode = req.query['hub.mode'];
    const challenge = req.query['hub.challenge'];
    const token = req.query['hub.verify_token'];

    const verificationToken = process.env.WHATSAPP_CLOUD_API_WEBHOOK_VERIFICATION_TOKEN;

    if (!mode || !token) {
        return res.status(403).send('Error verifying token');
    }

    if (mode === 'subscribe' && token === verificationToken) {
        console.log('[WhatsApp] Webhook verified successfully');
        return res.status(200).send(challenge?.toString());
    }

    return res.status(403).send('Forbidden');
});

// Webhook message handler endpoint (POST)
router.post('/webhook', async (req: Request, res: Response) => {
    const { messages } = req?.body?.entry?.[0]?.changes?.[0]?.value ?? {};

    if (!messages) {
        return res.sendStatus(200);
    }

    const message = messages[0];
    const messageSender = message.from;
    const messageID = message.id;

    await whatsappService.markMessageAsRead(messageID);

    // Only handle text messages
    if (message.type === 'text') {
        const text = message.text.body;
        await whatsappService.sendWhatsAppMessage(
            messageSender,
            text,
            messageID,
        );
    }

    return res.status(200).send('Message processed');
});

export default router;
