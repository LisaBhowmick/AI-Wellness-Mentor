import { Redis } from '@upstash/redis';

interface Message {
    role: 'user' | 'assistant' | 'system';
    content: string;
    timestamp: number;
}

class RedisService {
    private redis: Redis | null = null;
    private readonly historyLimit: number;
    private readonly enabled: boolean;

    constructor() {
        const url = process.env.UPSTASH_REDIS_REST_URL;
        const token = process.env.UPSTASH_REDIS_REST_TOKEN;
        this.historyLimit = parseInt(process.env.CONVERSATION_HISTORY_LIMIT || '10', 10);

        // Check if Redis is configured
        this.enabled = !!(url && token);

        if (this.enabled) {
            try {
                this.redis = new Redis({
                    url: url!,
                    token: token!,
                });
                console.log('[Redis] Upstash Redis initialized successfully');
            } catch (error) {
                console.error('[Redis] Failed to initialize Redis:', error);
                this.enabled = false;
            }
        } else {
            console.warn('[Redis] Redis not configured - conversation history disabled');
        }
    }

    /**
     * Add a message to the conversation history
     */
    async addMessage(userId: string, role: 'user' | 'assistant', content: string): Promise<void> {
        if (!this.enabled || !this.redis) {
            return; // Silently skip if Redis is not available
        }

        try {
            const key = `conversation:${userId}`;
            const message: Message = {
                role,
                content,
                timestamp: Date.now(),
            };

            // Get existing conversation
            const existing = await this.redis.get<Message[]>(key) || [];

            // Add new message
            existing.push(message);

            // Keep only the last N messages (maintain context window)
            const trimmed = existing.slice(-this.historyLimit);

            // Store back to Redis with 7-day expiration
            await this.redis.set(key, trimmed, { ex: 7 * 24 * 60 * 60 });

            console.log(`[Redis] Stored ${role} message for user ${userId}`);
        } catch (error) {
            console.error('[Redis] Error storing message:', error);
            // Don't throw - gracefully degrade to no context
        }
    }

    /**
     * Get conversation history for a user
     */
    async getConversationHistory(userId: string, limit?: number): Promise<Message[]> {
        if (!this.enabled || !this.redis) {
            return []; // Return empty history if Redis is not available
        }

        try {
            const key = `conversation:${userId}`;
            const messages = await this.redis.get<Message[]>(key) || [];

            // Apply limit if specified
            const effectiveLimit = limit || this.historyLimit;
            const limitedMessages = messages.slice(-effectiveLimit);

            console.log(`[Redis] Retrieved ${limitedMessages.length} messages for user ${userId}`);
            return limitedMessages;
        } catch (error) {
            console.error('[Redis] Error retrieving conversation:', error);
            return []; // Return empty on error
        }
    }

    /**
     * Format conversation history for Ollama chat API
     */
    formatForOllama(messages: Message[]): Array<{ role: string; content: string }> {
        return messages.map(msg => ({
            role: msg.role,
            content: msg.content,
        }));
    }

    /**
     * Clear conversation history for a user
     */
    async clearConversation(userId: string): Promise<void> {
        if (!this.enabled || !this.redis) {
            return;
        }

        try {
            const key = `conversation:${userId}`;
            await this.redis.del(key);
            console.log(`[Redis] Cleared conversation for user ${userId}`);
        } catch (error) {
            console.error('[Redis] Error clearing conversation:', error);
        }
    }

    /**
     * Check if Redis is enabled and available
     */
    isEnabled(): boolean {
        return this.enabled;
    }
}

// Export singleton instance
export const redisService = new RedisService();
