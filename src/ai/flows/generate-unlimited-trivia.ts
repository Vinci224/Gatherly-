'use server';

/**
 * @fileOverview A trivia question generator AI agent.
 *
 * - generateTriviaQuestions - A function that handles the generation of trivia questions.
 * - GenerateTriviaQuestionsInput - The input type for the generateTriviaQuestions function.
 * - GenerateTriviaQuestionsOutput - The return type for the generateTriviaQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTriviaQuestionsInputSchema = z.object({
  topic: z.string().describe('The topic for the trivia questions.'),
  numberOfQuestions: z
    .number()
    .min(1)
    .max(20)
    .default(10) // set default value to 10
    .describe('The number of trivia questions to generate.'),
});
export type GenerateTriviaQuestionsInput = z.infer<typeof GenerateTriviaQuestionsInputSchema>;

const GenerateTriviaQuestionsOutputSchema = z.object({
  questions: z.array(z.string()).describe('The generated trivia questions.'),
});
export type GenerateTriviaQuestionsOutput = z.infer<typeof GenerateTriviaQuestionsOutputSchema>;

export async function generateTriviaQuestions(
  input: GenerateTriviaQuestionsInput
): Promise<GenerateTriviaQuestionsOutput> {
  return generateTriviaQuestionsFlow(input);
}

const triviaPrompt = ai.definePrompt({
  name: 'triviaPrompt',
  input: {schema: GenerateTriviaQuestionsInputSchema},
  output: {schema: GenerateTriviaQuestionsOutputSchema},
  prompt: `You are a trivia question generator. Generate {{{numberOfQuestions}}} trivia questions about {{{topic}}}. Return the questions as a JSON array.

For example, if the topic is "math", a valid response would be:

{
  "questions": [
    "What is 2 + 2?",
    "What is the square root of 9?",
    "What is pi?"
  ]
}
`,
});

const generateTriviaQuestionsFlow = ai.defineFlow(
  {
    name: 'generateTriviaQuestionsFlow',
    inputSchema: GenerateTriviaQuestionsInputSchema,
    outputSchema: GenerateTriviaQuestionsOutputSchema,
  },
  async input => {
    const {output} = await triviaPrompt(input);
    return output!;
  }
);
