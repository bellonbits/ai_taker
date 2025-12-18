import Groq from 'groq-sdk';
import dotenv from 'dotenv';

dotenv.config();

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

export const groqService = {
    async generateCompletion(prompt: string) {
        try {
            const completion = await groq.chat.completions.create({
                messages: [
                    {
                        role: 'user',
                        content: prompt,
                    },
                ],
                model: process.env.GROQ_MODEL || 'mixtral-8x7b-32768',
            });

            return completion.choices[0]?.message?.content || '';
        } catch (error) {
            console.error('Error calling Groq API:', error);
            throw new Error('Failed to generate completion from Groq AI');
        }
    }
};
