'use server';
/**
 * @fileOverview A chatbot flow for navigating the application.
 *
 * - navigateTo - A function that helps users navigate to different pages.
 * - NavigateToInput - The input type for the navigateTo function.
 * - NavigateToOutput - The return type for the navigateTo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NavigateToInputSchema = z.object({
  query: z.string().describe('The user\'s request for navigation.'),
  currentPage: z.string().describe('The current page the user is on.'),
});
export type NavigateToInput = z.infer<typeof NavigateToInputSchema>;

const NavigateToOutputSchema = z.object({
  navigation: z.object({
    page: z.string().describe('The page to navigate to.'),
    path: z.string().describe('The path of the page to navigate to.'),
  }).optional().describe('The navigation action to take.'),
  response: z.string().describe('A text response to the user if no navigation is performed.'),
});
export type NavigateToOutput = z.infer<typeof NavigateToOutputSchema>;

export async function navigateTo(input: NavigateToInput): Promise<NavigateToOutput> {
  return navigateToFlow(input);
}

const prompt = ai.definePrompt({
  name: 'navigateToPrompt',
  input: {schema: NavigateToInputSchema},
  output: {schema: NavigateToOutputSchema},
  prompt: `You are a helpful AI assistant for the "Gatherly" social gaming application. Your goal is to help users navigate the application.

Available pages:
- Home: The main dashboard with game listings. (path: "/")
- Games: A list of all available games. (path: "/")
- Trivia: A game to generate trivia questions. (path: "/games/trivia")
- Meme Game: A game to create memes. (path_ "/games/meme-game")
- Create Your Own: A page to create custom game packs. (path: "/games/create")
- Spicy Games: A section for mature audience games. (path: "/games/spicy")
- Chat: A feature to chat with friends. (path: "/chat")
- Premium: A page to upgrade to a premium account. (path: "/premium")
- Support: A page to contact support. (path: "/support")

Current user page: {{currentPage}}

User query: "{{query}}"

Based on the user's query, determine if they want to navigate to a specific page.
- If the user is already on the page they are asking for, inform them of that.
- If a navigation is clear, provide the page name and its path in the 'navigation' object. Do not provide a text response.
- If the user's intent is unclear, or they are asking a question not related to navigation, provide a helpful text response in the 'response' field and do not include the 'navigation' object.
`,
});

const navigateToFlow = ai.defineFlow(
  {
    name: 'navigateToFlow',
    inputSchema: NavigateToInputSchema,
    outputSchema: NavigateToOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
