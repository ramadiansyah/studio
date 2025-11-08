'use server';

import { z } from 'zod';
import {
  analyzeImageAndSuggestHashtags,
  ImageAnalysisAndHashtagSuggestionOutput,
} from '@/ai/flows/image-analysis-hashtag-suggestion';
import {
  generateCaptions,
  CaptionGenerationOutput,
} from '@/ai/flows/ai-caption-generation';

const FormSchema = z.object({
  imageUrl: z.string().url({ message: 'Please enter a valid URL.' }),
});

export interface AnalysisResult extends ImageAnalysisAndHashtagSuggestionOutput, CaptionGenerationOutput {
  imageUrl: string;
}

export type State = {
  message?: string | null;
  result?: AnalysisResult;
  error?: boolean;
};

export async function analyzeInstagramPost(
  prevState: State | undefined,
  formData: FormData
): Promise<State> {
  const validatedFields = FormSchema.safeParse({
    imageUrl: formData.get('imageUrl'),
  });

  if (!validatedFields.success) {
    return {
      message: validatedFields.error.flatten().fieldErrors.imageUrl?.[0] || "Invalid URL provided.",
      error: true,
    };
  }

  const { imageUrl } = validatedFields.data;

  try {
    const analysisResult = await analyzeImageAndSuggestHashtags({ imageUrl });
    if (!analysisResult?.imageAnalysis) {
        throw new Error('Image analysis failed to produce a result.');
    }
    const captionResult = await generateCaptions({ imageAnalysis: analysisResult.imageAnalysis });

    return {
      message: 'Analysis successful!',
      result: { ...analysisResult, ...captionResult, imageUrl },
      error: false,
    };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred during analysis.';
    return {
      message: `Analysis failed: ${errorMessage}`,
      error: true,
    };
  }
}
