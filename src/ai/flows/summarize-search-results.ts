'use server';

/**
 * @fileOverview Summarizes the key attributes of products based on filters.
 *
 * - summarizeProducts - A function that summarizes the products based on the filters.
 * - SummarizeProductsInput - The input type for the summarizeProducts function.
 * - SummarizeProductsOutput - The return type for the summarizeProducts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeProductsInputSchema = z.object({
  products: z.array(z.record(z.any())).describe('The products to summarize.'),
  categoria: z.string().optional().describe('The product category.'),
  sistema: z.string().optional().describe('The product system.'),
  persiana: z.string().optional().describe('The product type.'),
  isMotorizada: z.string().optional().describe('Whether the product is motorized.'),
  material: z.string().optional().describe('The product material.'),
});

export type SummarizeProductsInput = z.infer<typeof SummarizeProductsInputSchema>;

const SummarizeProductsOutputSchema = z.object({
  summary: z.string().describe('A summary of the key attributes of the products.'),
});

export type SummarizeProductsOutput = z.infer<typeof SummarizeProductsOutputSchema>;

export async function summarizeProducts(input: SummarizeProductsInput): Promise<SummarizeProductsOutput> {
  return summarizeProductsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeProductsPrompt',
  input: {schema: SummarizeProductsInputSchema},
  output: {schema: SummarizeProductsOutputSchema},
  prompt: `Summarize the key attributes of the following products, given the filters applied:\n\nFilters:\nCategory: {{categoria}}\nSystem: {{sistema}}\nType: {{persiana}}\nMotorized: {{isMotorizada}}\nMaterial: {{material}}\n\nProducts: {{products}}\n\nSummary:`, 
});

const summarizeProductsFlow = ai.defineFlow(
  {
    name: 'summarizeProductsFlow',
    inputSchema: SummarizeProductsInputSchema,
    outputSchema: SummarizeProductsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
