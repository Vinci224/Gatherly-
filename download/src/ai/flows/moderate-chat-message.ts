'use server';
/**
 * @fileOverview An AI flow to moderate user-generated chat messages.
 *
 * - moderateChatMessage - A function that checks if a message contains profanity.
 * - ModerateMessageInput - The input type for the moderateChatMessage function.
 * - ModerateMessageOutput - The return type for the moderateChatMessage function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ModerateMessageInputSchema = z.object({
  message: z.string().describe('The user-submitted chat message to moderate.'),
});
export type ModerateMessageInput = z.infer<typeof ModerateMessageInputSchema>;

const ModerateMessageOutputSchema = z.object({
  isProfane: z.boolean().describe('True if the message contains profanity, otherwise false.'),
});
export type ModerateMessageOutput = z.infer<typeof ModerateMessageOutputSchema>;

export async function moderateChatMessage(input: ModerateMessageInput): Promise<ModerateMessageOutput> {
  return moderateChatMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'moderateChatMessagePrompt',
  input: { schema: ModerateMessageInputSchema },
  output: { schema: ModerateMessageOutputSchema },
  prompt: `You are a content moderator for a social gaming app. Your task is to determine if a given text contains profanity or seriously inappropriate language.

  Analyze the following chat message: "{{message}}"
  
  Respond with JSON. Set 'isProfane' to true if it contains any curse words, hate speech, or sexually explicit language. Otherwise, set it to false. Be strict.
  `,
  config: {
    safetySettings: [
      { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
    ]
  }
});

const moderateChatMessageFlow = ai.defineFlow(
  {
    name: 'moderateChatMessageFlow',
    inputSchema: ModerateMessageInputSchema,
    outputSchema: ModerateMessageOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);
