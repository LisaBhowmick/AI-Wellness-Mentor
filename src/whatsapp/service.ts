import axios from 'axios';
import { ollamaService } from '../ollama/service';

class WhatsappService {
    private readonly url = `https://graph.facebook.com/${process.env.WHATSAPP_CLOUD_API_VERSION}/${process.env.WHATSAPP_CLOUD_API_PHONE_NUMBER_ID}/messages`;
    private readonly config = {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${process.env.WHATSAPP_CLOUD_API_ACCESS_TOKEN}`,
        },
    };

    async sendWhatsAppMessage(
        messageSender: string,
        userInput: string,
        messageID: string,
    ) {
        const aiResponse = await ollamaService.generateAIResponse(
            messageSender,
            userInput,
        );

        const data = {
            messaging_product: 'whatsapp',
            recipient_type: 'individual',
            to: messageSender,
            context: {
                message_id: messageID,
            },
            type: 'text',
            text: {
                preview_url: false,
                body: aiResponse,
            },
        };

        try {
            const response = await axios.post(this.url, data, this.config);
            console.log('[WhatsApp] Message Sent. Status:', response.data);
        } catch (error) {
            console.error('[WhatsApp] Error sending message:', error);
            return 'Axle broke!! Abort mission!!';
        }
    }

    async markMessageAsRead(messageID: string) {
        const data = {
            messaging_product: 'whatsapp',
            status: 'read',
            message_id: messageID,
        };

        try {
            const response = await axios.post(this.url, data, this.config);
            console.log('[WhatsApp] Message Marked As Read. Status:', response.data);
        } catch (error) {
            console.error('[WhatsApp] Error marking message as read:', error);
            return 'Axle broke!! Abort mission!!';
        }
    }
}

// Export singleton instance
export const whatsappService = new WhatsappService();
