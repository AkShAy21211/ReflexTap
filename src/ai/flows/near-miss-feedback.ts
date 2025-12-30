'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating near-miss feedback in a reflex game.
 *
 * The flow takes a numeric value representing how close the player was to success and returns a string
 * with encouraging feedback. This feedback is intended to vary based on the closeness of the attempt,
 * prompting the player to try again.
 *
 * - generateNearMissFeedback - A function that calls the nearMissFeedbackFlow.
 * - NearMissFeedbackInput - The input type for the generateNearMissFeedback function.
 * - NearMissFeedbackOutput - The return type for the generateNearMissFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NearMissFeedbackInputSchema = z.object({
  closeness: z
    .number()
    .describe(
      'A numeric value between 0 and 1 indicating how close the player was to succeeding. 1 is very close, 0 is far away.'
    ),
});
export type NearMissFeedbackInput = z.infer<typeof NearMissFeedbackInputSchema>;

const NearMissFeedbackOutputSchema = z.object({
  feedback: z.string().describe('Encouraging feedback based on closeness to success.'),
});
export type NearMissFeedbackOutput = z.infer<typeof NearMissFeedbackOutputSchema>;

export async function generateNearMissFeedback(
  input: NearMissFeedbackInput
): Promise<NearMissFeedbackOutput> {
  return nearMissFeedbackFlow(input);
}

const nearMissFeedbackPrompt = ai.definePrompt({
  name: 'nearMissFeedbackPrompt',
  input: {schema: NearMissFeedbackInputSchema},
  output: {schema: NearMissFeedbackOutputSchema},
  prompt: `You are a game master providing encouraging feedback to a player who almost succeeded in a reflex game.
  The player has just failed, but was very close to succeeding. The "closeness" value indicates how close they were to succeeding, with 1 being the closest and 0 being the furthest.
  Generate a short, encouraging message that motivates the player to try again. Tailor the message to the closeness value.

  If the closeness is above 0.9, provide extremely positive feedback, like "So close!" or "Unbelievable!"
  If the closeness is between 0.7 and 0.9, provide very positive feedback, like "Almost there!" or "Just a little more!"
  If the closeness is between 0.5 and 0.7, provide positive feedback, like "Not bad!" or "Keep trying!"
  If the closeness is below 0.5, provide general feedback, like "You can do it!" or "Try again!"

  Closeness: {{{closeness}}}
  Feedback: `,
});

const nearMissFeedbackFlow = ai.defineFlow(
  {
    name: 'nearMissFeedbackFlow',
    inputSchema: NearMissFeedbackInputSchema,
    outputSchema: NearMissFeedbackOutputSchema,
  },
  async input => {
    const {output} = await nearMissFeedbackPrompt(input);
    return output!;
  }
);
