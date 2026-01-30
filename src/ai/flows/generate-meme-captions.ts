'use server';
/**
 * @fileOverview AI-powered meme caption generator.
 *
 * - generateMemeCaptions - A function that generates meme captions based on a given image.
 * - GenerateMemeCaptionsInput - The input type for the generateMemeCaptions function.
 * - GenerateMemeCaptionsOutput - The return type for the generateMemeCaptions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMemeCaptionsInputSchema = z.object({
  imageUri: z
    .string()
    .describe(
      "A meme template or image as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  topic: z.string().optional().describe('Optional topic to focus the meme captions.'),
  numberOfCaptions: z.number().min(1).max(5).default(3).describe('Number of meme captions to generate.'),
});
export type GenerateMemeCaptionsInput = z.infer<typeof GenerateMemeCaptionsInputSchema>;

const GenerateMemeCaptionsOutputSchema = z.object({
  captions: z.array(z.string()).describe('Generated meme captions.'),
});
export type GenerateMemeCaptionsOutput = z.infer<typeof GenerateMemeCaptionsOutputSchema>;

export async function generateMemeCaptions(input: GenerateMemeCaptionsInput): Promise<GenerateMemeCaptionsOutput> {
  return generateMemeCaptionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMemeCaptionsPrompt',
  input: {schema: GenerateMemeCaptionsInputSchema},
  output: {schema: GenerateMemeCaptionsOutputSchema},
  prompt: `You are a meme expert who generates funny and creative meme captions based on a given image and topic.

  Generate {{numberOfCaptions}} meme captions for the following image. Focus on the provided topic if available.

  Image: {{media url=imageUri}}
  Topic: {{topic}}

  Captions:
  `,
});

const generateMemeCaptionsFlow = ai.defineFlow(
  {
    name: 'generateMemeCaptionsFlow',
    inputSchema: GenerateMemeCaptionsInputSchema,
    outputSchema: GenerateMemeCaptionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
