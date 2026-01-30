'use server';
/**
 * @fileOverview An AI agent that suggests games based on the group's mood.
 *
 * - suggestGamesBasedOnMood - A function that handles the game suggestion process.
 * - SuggestGamesBasedOnMoodInput - The input type for the suggestGamesBasedOnMood function.
 * - SuggestGamesBasedOnMoodOutput - The return type for the suggestGamesBasedOnMood function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestGamesBasedOnMoodInputSchema = z.object({
  groupMood: z.string().describe('The overall mood of the group.'),
  groupSize: z.number().describe('The number of players in the group.'),
});
export type SuggestGamesBasedOnMoodInput = z.infer<typeof SuggestGamesBasedOnMoodInputSchema>;

const SuggestGamesBasedOnMoodOutputSchema = z.object({
  suggestedGames: z
    .array(z.string())
    .describe('A list of game suggestions based on the group mood and size.'),
  reasoning: z.string().describe('The AI reasoning for suggesting these games.'),
});
export type SuggestGamesBasedOnMoodOutput = z.infer<typeof SuggestGamesBasedOnMoodOutputSchema>;

export async function suggestGamesBasedOnMood(
  input: SuggestGamesBasedOnMoodInput
): Promise<SuggestGamesBasedOnMoodOutput> {
  return suggestGamesBasedOnMoodFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestGamesBasedOnMoodPrompt',
  input: {schema: SuggestGamesBasedOnMoodInputSchema},
  output: {schema: SuggestGamesBasedOnMoodOutputSchema},
  prompt: `You are a social game expert. You suggest games based on the group's mood and size.

  The available games are: Truth or Dare, Never Have I Ever, Would You Rather, Hot Takes, Trivia, Meme Game.

  Group Mood: {{{groupMood}}}
  Group Size: {{{groupSize}}}

  Suggest 3 games that would be appropriate for this group. Provide a short reason for each suggestion.
  Format your response as a JSON object.
  {
    "suggestedGames": ["Game 1", "Game 2", "Game 3"],
    "reasoning": "Explain why these games are appropriate for the group's mood and size."
  }`,
});

const suggestGamesBasedOnMoodFlow = ai.defineFlow(
  {
    name: 'suggestGamesBasedOnMoodFlow',
    inputSchema: SuggestGamesBasedOnMoodInputSchema,
    outputSchema: SuggestGamesBasedOnMoodOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
