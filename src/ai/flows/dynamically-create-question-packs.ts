'use server';
/**
 * @fileOverview A flow that dynamically creates new question packs on demand based on a topic.
 *
 * - createQuestionPack - A function that generates a question pack based on a given topic.
 * - CreateQuestionPackInput - The input type for the createQuestionPack function.
 * - CreateQuestionPackOutput - The return type for the createQuestionPack function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CreateQuestionPackInputSchema = z.object({
  topic: z.string().describe('The topic for the question pack.'),
  numberOfQuestions: z.number().describe('The number of questions to generate.'),
});
export type CreateQuestionPackInput = z.infer<typeof CreateQuestionPackInputSchema>;

const CreateQuestionPackOutputSchema = z.object({
  questions: z.array(z.string()).describe('An array of trivia questions based on the topic.'),
});
export type CreateQuestionPackOutput = z.infer<typeof CreateQuestionPackOutputSchema>;

export async function createQuestionPack(input: CreateQuestionPackInput): Promise<CreateQuestionPackOutput> {
  return createQuestionPackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'createQuestionPackPrompt',
  input: {schema: CreateQuestionPackInputSchema},
  output: {schema: CreateQuestionPackOutputSchema},
  prompt: `You are an expert trivia question generator. Generate {{numberOfQuestions}} trivia questions on the topic of {{topic}}.\n\nFormat each question as a string in a JSON array. For example:\n[\n  "Question 1",\n  "Question 2",\n  "Question 3"\n]`, 
});

const createQuestionPackFlow = ai.defineFlow(
  {
    name: 'createQuestionPackFlow',
    inputSchema: CreateQuestionPackInputSchema,
    outputSchema: CreateQuestionPackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
