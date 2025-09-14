'use server';
/**
 * @fileOverview A decision guide flow for GCC model recommendations.
 *
 * - getDecision - A function that recommends a GCC model based on user input.
 * - DecisionGuideInput - The input type for the getDecision function.
 * - DecisionGuideOutput - The return type for the getDecision function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { getFirestore } from 'firebase-admin/firestore';
import { initializeApp, getApps } from 'firebase-admin/app';

if (!getApps().length) {
  initializeApp();
}
const db = getFirestore();

export const DecisionGuideInputSchema = z.object({
    ipControl: z.enum(['Yes', 'No']),
    speed: z.enum(['Yes', 'No']),
    newMarkets: z.enum(['Yes', 'No']),
    legacyOps: z.enum(['Yes', 'No']),
    riskAppetite: z.enum(['Fixed', 'Shared']),
});
export type DecisionGuideInput = z.infer<typeof DecisionGuideInputSchema>;

export const DecisionGuideOutputSchema = z.object({
  model: z.string().describe('The recommended GCC model.'),
  recommendation: z.string().describe('A brief explanation for the recommendation.'),
});
export type DecisionGuideOutput = z.infer<typeof DecisionGuideOutputSchema>;


const recommendationLogic = (input: DecisionGuideInput): DecisionGuideOutput => {
    if (input.riskAppetite === 'Shared') {
        return {
            model: 'Gainshare / Vested',
            recommendation: 'A Gainshare or Vested partnership is ideal for sharing risks and rewards, as it ties provider compensation directly to achieving mutually agreed-upon outcomes.'
        };
    }
    if (input.ipControl === 'Yes' && input.speed === 'No') {
        return {
            model: 'Greenfield Captive',
            recommendation: 'A Greenfield model provides maximum control over IP and operations, which is your highest priority. It requires more time to set up but ensures full ownership.'
        };
    }
    if (input.speed === 'Yes') {
        return {
            model: 'BOT/BOTT',
            recommendation: 'A Build-Operate-Transfer (BOT/BOTT) model is perfect for achieving rapid setup while still planning for eventual ownership and full control.'
        };
    }
    if (input.newMarkets === 'Yes') {
        return {
            model: 'Joint Venture (JV)',
            recommendation: 'A Joint Venture is recommended for entering new or regulated markets, as it allows you to leverage a local partner\'s expertise and navigate complexities.'
        };
    }
     if (input.legacyOps === 'Yes') {
        return {
            model: 'Carve-Out',
            recommendation: 'A Carve-Out model is best suited for consolidating or modernizing existing, fragmented operations into a dedicated and efficient GCC.'
        };
    }
    if (input.ipControl === 'No' && input.speed === 'No') {
        return {
            model: 'Managed Services',
            recommendation: 'A Managed Services model is suitable for standardized operations where direct ownership is not a priority, allowing you to focus on outcomes rather than processes.'
        };
    }

    return {
        model: 'Hybrid',
        recommendation: 'Your needs are diverse. A Hybrid model, combining elements of different approaches across functions, offers the flexibility to address your unique combination of priorities.'
    };
};


const decisionGuideFlow = ai.defineFlow(
  {
    name: 'decisionGuideFlow',
    inputSchema: DecisionGuideInputSchema,
    outputSchema: DecisionGuideOutputSchema,
  },
  async (input) => {
    const recommendation = recommendationLogic(input);
    
    // Save to Firestore
    try {
        await db.collection('decisionGuideSubmissions').add({
            ...input,
            recommendedModel: recommendation.model,
            recommendationText: recommendation.recommendation,
            submittedAt: new Date(),
        });
    } catch(e) {
        // Log the error but don't fail the flow. The recommendation is more important to the user.
        console.error("Failed to write to Firestore:", e);
    }
    
    return recommendation;
  }
);


export async function getDecision(
  input: DecisionGuideInput
): Promise<DecisionGuideOutput> {
  return await decisionGuideFlow(input);
}
