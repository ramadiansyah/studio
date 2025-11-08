'use server';

/**
 * @fileOverview AI-powered Instagram caption generation flow.
 *
 * This file defines a Genkit flow that takes image analysis data as input and generates
 * a set of relevant and engaging caption options for Instagram posts.
 *
 * @exports generateCaptions - The main function to trigger caption generation.
 * @exports CaptionGenerationInput - The input type for the generateCaptions function.
 * @exports CaptionGenerationOutput - The output type for the generateCaptions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for the caption generation flow
const CaptionGenerationInputSchema = z.object({
  imageAnalysis: z
    .string()
    .describe(
      'The analysis of the Instagram image content, including detected objects, scenes, and themes.'
    ),
});
export type CaptionGenerationInput = z.infer<typeof CaptionGenerationInputSchema>;

// Define the output schema for the caption generation flow
const CaptionGenerationOutputSchema = z.object({
  captions: z.array(z.string()).describe('A set of relevant caption options for the Instagram post.'),
});
export type CaptionGenerationOutput = z.infer<typeof CaptionGenerationOutputSchema>;

/**
 * Generates a set of caption options based on the image analysis.
 * @param input - The input object containing the image analysis.
 * @returns A promise that resolves to an object containing an array of caption options.
 */
export async function generateCaptions(input: CaptionGenerationInput): Promise<CaptionGenerationOutput> {
  return captionGenerationFlow(input);
}

// Define the prompt for generating captions
const captionPrompt = ai.definePrompt({
  name: 'captionPrompt',
  input: {schema: CaptionGenerationInputSchema},
  output: {schema: CaptionGenerationOutputSchema},
  prompt: `You are an expert social media manager who can write engaging and relevant captions for instagram posts.

  Given the following image analysis:
  {{imageAnalysis}}

  Generate 3 different caption options that are creative, engaging, and relevant to the image content. Return a diverse set of options.
  `,
});

// Define the Genkit flow for caption generation
const captionGenerationFlow = ai.defineFlow(
  {
    name: 'captionGenerationFlow',
    inputSchema: CaptionGenerationInputSchema,
    outputSchema: CaptionGenerationOutputSchema,
  },
  async input => {
    const {output} = await captionPrompt(input);
    return output!;
  }
);
