import TelegramBot from 'node-telegram-bot-api';
import { ollamaService } from '../ollama/service';

class TelegramService {
    private bot: TelegramBot;
    private readonly useWebhook: boolean;

    constructor() {
        const token = process.env.TELEGRAM_BOT_TOKEN;
        if (!token) {
            throw new Error('TELEGRAM_BOT_TOKEN is not defined in environment variables');
        }

        const webhookUrl = process.env.TELEGRAM_WEBHOOK_URL;
        this.useWebhook = !!webhookUrl;

        // Initialize bot with polling or webhook mode
        this.bot = new TelegramBot(token, {
            polling: !this.useWebhook,
        });

        this.setupMessageHandlers();
        console.log(`[Telegram] Bot initialized in ${this.useWebhook ? 'webhook' : 'polling'} mode`);
    }

    private setupMessageHandlers() {
        // Handle text messages
        this.bot.on('message', async (msg) => {
            if (msg.text) {
                await this.handleTextMessage(msg);
            }
        });

        // Handle errors
        this.bot.on('polling_error', (error) => {
            console.error('[Telegram] Polling error:', error);
        });

        this.bot.on('webhook_error', (error) => {
            console.error('[Telegram] Webhook error:', error);
        });
    }

    private async handleTextMessage(msg: TelegramBot.Message) {
        const chatId = msg.chat.id;
        const userId = msg.from?.id.toString() || chatId.toString();
        const userInput = msg.text || '';

        console.log(`[Telegram] Message from user ${userId}: ${userInput}`);

        try {
            // Send typing indicator
            await this.bot.sendChatAction(chatId, 'typing');

            // Generate AI response using Ollama
            const aiResponse = await ollamaService.generateAIResponse(userId, userInput);

            // Send response back to user
            await this.bot.sendMessage(chatId, aiResponse, {
                reply_to_message_id: msg.message_id,
            });

            console.log(`[Telegram] Response sent to user ${userId}`);
        } catch (error) {
            console.error('[Telegram] Error handling message:', error);
            await this.bot.sendMessage(
                chatId,
                'Sorry, I encountered an error processing your request. Please try again.',
            );
        }
    }

    async setWebhook(url: string): Promise<void> {
        if (!this.useWebhook) {
            console.log('[Telegram] Skipping webhook setup - using polling mode');
            return;
        }

        try {
            await this.bot.setWebHook(`${url}/telegram/webhook`);
            console.log(`[Telegram] Webhook set to: ${url}/telegram/webhook`);
        } catch (error) {
            console.error('[Telegram] Error setting webhook:', error);
            throw error;
        }
    }

    getBot(): TelegramBot {
        return this.bot;
    }

    async processUpdate(update: TelegramBot.Update): Promise<void> {
        if (!this.useWebhook) {
            console.warn('[Telegram] processUpdate called but not in webhook mode');
            return;
        }
        await this.bot.processUpdate(update);
    }
}

// Export singleton instance
export const telegramService = new TelegramService();
