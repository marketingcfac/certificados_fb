'use server';

/**
 * @fileOverview A flow to automatically categorize labs based on their certification type.
 *
 * - categorizeLabs - A function that categorizes labs based on certification type.
 * - CategorizeLabsInput - The input type for the categorizeLabs function.
 * - CategorizeLabsOutput - The return type for the categorizeLabs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CategorizeLabsInputSchema = z.object({
  labName: z.string().describe('The name of the laboratory.'),
  certificationDetails: z.string().describe('Details about the laboratory\'s certifications.'),
});
export type CategorizeLabsInput = z.infer<typeof CategorizeLabsInputSchema>;

const CategorizeLabsOutputSchema = z.object({
  category: z.string().describe('The category of the lab based on its certifications.'),
});
export type CategorizeLabsOutput = z.infer<typeof CategorizeLabsOutputSchema>;

export async function categorizeLabs(input: CategorizeLabsInput): Promise<CategorizeLabsOutput> {
  return categorizeLabsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'categorizeLabsPrompt',
  input: {schema: CategorizeLabsInputSchema},
  output: {schema: CategorizeLabsOutputSchema},
  prompt: `You are an expert in laboratory certifications. Based on the provided laboratory name and certification details, determine the most appropriate category for the lab.

Lab Name: {{{labName}}}
Certification Details: {{{certificationDetails}}}

Category:`, // Use Handlebars here
});

const categorizeLabsFlow = ai.defineFlow(
  {
    name: 'categorizeLabsFlow',
    inputSchema: CategorizeLabsInputSchema,
    outputSchema: CategorizeLabsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
