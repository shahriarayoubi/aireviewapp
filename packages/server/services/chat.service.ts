import OpenAI from 'openai';

import { conversationRepository } from '../repositories/conversation.repository';

interface ChatResponse {
   id: string;
   message: string;
}

const { getLastResponseId, setLastResponseId } = conversationRepository;

const openaiClient = new OpenAI({
   apiKey: process.env.OPENAI_API_KEY,
});

export const chatService = {
   async sendMessage(
      prompt: string,
      conversationId: string
   ): Promise<ChatResponse> {
      const response = await openaiClient.responses.create({
         model: process.env.OPENAI_MODEL ?? 'gpt-4o-mini',
         input: prompt,
         temperature: 0.2,
         previous_response_id: getLastResponseId(conversationId) || undefined,
         max_output_tokens: 512,
      });

      setLastResponseId(conversationId, response.id);
      return {
         id: response.id,
         message: response.output_text,
      };
   },
};
