'use server';

/**
 * @fileOverview Analyzes an Instagram image and suggests relevant hashtags.
 *
 * - analyzeImageAndSuggestHashtags -  Analyzes the image and generates hashtag suggestions.
 * - ImageAnalysisAndHashtagSuggestionInput - The input type for the analyzeImageAndSuggestHashtags function.
 * - ImageAnalysisAndHashtagSuggestionOutput - The return type for the analyzeImageAndSuggestHashtags function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImageAnalysisAndHashtagSuggestionInputSchema = z.object({
  imageUrl: z.string().describe('The URL of the Instagram image.'),
});
export type ImageAnalysisAndHashtagSuggestionInput = z.infer<
  typeof ImageAnalysisAndHashtagSuggestionInputSchema
>;

const ImageAnalysisAndHashtagSuggestionOutputSchema = z.object({
  imageAnalysis: z.string().describe('AI analysis of the image content.'),
  hashtagSuggestions: z
    .string()
    .describe('Suggested hashtags relevant to the image.'),
  captionSuggestions: z
    .string()
    .describe('Suggested captions relevant to the image.'),
});
export type ImageAnalysisAndHashtagSuggestionOutput = z.infer<
  typeof ImageAnalysisAndHashtagSuggestionOutputSchema
>;

export async function analyzeImageAndSuggestHashtags(
  input: ImageAnalysisAndHashtagSuggestionInput
): Promise<ImageAnalysisAndHashtagSuggestionOutput> {
  return analyzeImageAndSuggestHashtagsFlow(input);
}

const analyzeImagePrompt = ai.definePrompt({
  name: 'analyzeImagePrompt',
  input: {schema: ImageAnalysisAndHashtagSuggestionInputSchema},
  output: {schema: ImageAnalysisAndHashtagSuggestionOutputSchema},
  prompt: `You are an AI assistant designed to analyze Instagram images and suggest relevant hashtags and captions.

  Analyze the content of the image at the following URL: {{imageUrl}}

  Provide a detailed analysis of the image content, explicitly listing detected objects, scenes, and themes.
  Based on this analysis, suggest relevant hashtags that could improve the post's reach.
  Also, generate a few caption options that are appropriate for the image.

  Your response should include:
  - imageAnalysis: A detailed analysis of the image content.
  - hashtagSuggestions: A list of relevant hashtags.
  - captionSuggestions: A few creative caption options.
  `,
});

const analyzeImageAndSuggestHashtagsFlow = ai.defineFlow(
  {
    name: 'analyzeImageAndSuggestHashtagsFlow',
    inputSchema: ImageAnalysisAndHashtagSuggestionInputSchema,
    outputSchema: ImageAnalysisAndHashtagSuggestionOutputSchema,
  },
  async input => {
    const {output} = await analyzeImagePrompt(input);
    return output!;
  }
);
