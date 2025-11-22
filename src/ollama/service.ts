import { Ollama } from 'ollama';
import wellnessMentorPrompt from '../prompts/systemPrompt';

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

            const response = await this.ollama.chat({
                model: this.modelName,
                messages: [
                    {
                        role: 'system',
                        content: wellnessMentorPrompt,
                    },
                    {
                        role: 'user',
                        content: userInput,
                    },
                ],
            });

            const aiResponse = response.message.content;
            console.log(`[Ollama] AI Response: ${aiResponse}`);

            return aiResponse;
        } catch (error) {
            console.error('[Ollama] Error generating AI response:', error);
            return 'Sorry, I encountered an error processing your request. Please try again.';
        }
    }
}

// Export singleton instance
export const ollamaService = new OllamaService();
