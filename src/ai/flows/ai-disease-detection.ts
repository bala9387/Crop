/**
 * @fileOverview Client-side Mock for Disease Detection.
 */

import { z } from 'zod';

export const AIDiseaseDetectionInputSchema = z.object({
  imageUrl: z.string(),
});
export type AIDiseaseDetectionInput = z.infer<typeof AIDiseaseDetectionInputSchema>;

export const AIDiseaseDetectionOutputSchema = z.object({
  analysis: z.string(),
  diagnosis: z.string(),
  confidence: z.number(),
});
export type AIDiseaseDetectionOutput = z.infer<typeof AIDiseaseDetectionOutputSchema>;

export async function aiDiseaseDetection(input: AIDiseaseDetectionInput): Promise<AIDiseaseDetectionOutput> {
  // Simulated Latency
  await new Promise(resolve => setTimeout(resolve, 2000));

  return {
    analysis: "Simulated Analysis: The leaf shows signs of minor discoloration consistent with early blight. However, this is a demo response.",
    diagnosis: "Early Blight (Simulated)",
    confidence: 0.85
  };
}
