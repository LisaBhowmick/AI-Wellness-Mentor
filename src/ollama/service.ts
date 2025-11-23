import { Ollama } from 'ollama';
import wellnessMentorPrompt from '../prompts/systemPrompt';
import { redisService } from '../redis/service';

class OllamaService {
    private readonly ollama: Ollama;
    private readonly modelName = 'llama3.2:3b-instruct-q4_K_M';

    constructor() {
        this.ollama = new Ollama({
            host: process.env.OLLAMA_HOST || 'http://localhost:11434',
        });
    }

    async generateAIResponse(
        userId: string,
        userInput: string,
    ): Promise<string> {
        try {
            console.log(`[Ollama] Generating response for user ${userId}: ${userInput}`);

            // Retrieve conversation history from Redis
            const history = await redisService.getConversationHistory(userId);
            const formattedHistory = redisService.formatForOllama(history);

            // Build messages array with system prompt, history, and new user message
            const messages = [
                {
                    role: 'system',
                    content: wellnessMentorPrompt,
                },
                ...formattedHistory,
                {
                    role: 'user',
                    content: userInput,
                },
            ];

            console.log(`[Ollama] Using ${formattedHistory.length} messages from history`);

            const response = await this.ollama.chat({
                model: this.modelName,
                messages,
                options: {
                    num_predict: 256,      // Limit response length for faster generation
                    temperature: 0.7,      // Slightly lower for faster, more focused responses
                    top_p: 0.9,            // Nucleus sampling
                    num_ctx: 2048,         // Reduce context window for faster processing
                },
            });

            const aiResponse = response.message.content;
            console.log(`[Ollama] AI Response: ${aiResponse}`);

            // Store the assistant's response in Redis (non-blocking)
            redisService.addMessage(userId, 'assistant', aiResponse).catch(err =>
                console.error('[Ollama] Error storing assistant message:', err)
            );

            return aiResponse;
        } catch (error) {
            console.error('[Ollama] Error generating AI response:', error);
            return 'Sorry, I encountered an error processing your request. Please try again.';
        }
    }

    async generateAIResponseStreaming(
        userId: string,
        userInput: string,
        onChunk: (chunk: string) => Promise<void>,
    ): Promise<string> {
        try {
            console.log(`[Ollama] Generating streaming response for user ${userId}: ${userInput}`);

            // Retrieve conversation history from Redis
            const history = await redisService.getConversationHistory(userId);
            const formattedHistory = redisService.formatForOllama(history);

            // Build messages array
            const messages = [
                {
                    role: 'system',
                    content: wellnessMentorPrompt,
                },
                ...formattedHistory,
                {
                    role: 'user',
                    content: userInput,
                },
            ];

            console.log(`[Ollama] Using ${formattedHistory.length} messages from history (streaming)`);

            const stream = await this.ollama.chat({
                model: this.modelName,
                messages,
                stream: true,
                options: {
                    num_predict: 256,
                    temperature: 0.7,
                    top_p: 0.9,
                    num_ctx: 2048,
                },
            });

            let fullResponse = '';

            for await (const chunk of stream) {
                const content = chunk.message.content;
                fullResponse += content;

                // Send chunk to callback
                await onChunk(content);
            }

            console.log(`[Ollama] Streaming complete. Full response: ${fullResponse}`);

            // Store the assistant's response in Redis (non-blocking)
            redisService.addMessage(userId, 'assistant', fullResponse).catch(err =>
                console.error('[Ollama] Error storing assistant message:', err)
            );

            return fullResponse;
        } catch (error) {
            console.error('[Ollama] Error generating streaming AI response:', error);
            return 'Sorry, I encountered an error processing your request. Please try again.';
        }
    }
}

// Export singleton instance
export const ollamaService = new OllamaService();
