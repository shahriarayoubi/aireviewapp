import type { Request, Response } from 'express';
import { chatService } from '../services/chat.service';

import z from 'zod';

const chatRequestSchema = z.object({
   prompt: z
      .string()
      .trim()
      .min(10, 'Prompt must be at least 10 characters long')
      .max(1000, 'Prompt must be at most 1000 characters long'),
   conversationId: z.uuid(),
});

export const chatController = {
   async sendMessage(req: Request, res: Response) {
      try {
         const parseResult = chatRequestSchema.safeParse(req.body);

         if (!parseResult.success) {
            const errorTree = z.treeifyError(parseResult.error);
            return res.status(400).json(errorTree);
         }

         const { prompt, conversationId } = parseResult.data;

         const response = await chatService.sendMessage(prompt, conversationId);

         res.json({ message: response.message });
      } catch (error) {
         res.status(500).send({ error: 'Failed to generate a response' });
      }
   },
};
