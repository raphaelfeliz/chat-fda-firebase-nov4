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

const ProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  images: z.array(z.string()),
  attributes: z.record(z.string()),
  whatsappUrl: z.string(),
  productUrl: z.string(),
});

const SummarizeProductsInputSchema = z.object({
  products: z.array(ProductSchema).describe('The products to summarize.'),
  selectedFacets: z.record(z.string()).describe('The filters the user has selected.'),
});

export type SummarizeProductsInput = z.infer<typeof SummarizeProductsInputSchema>;

const SummarizeProductsOutputSchema = z.object({
  summary: z.string().describe('A friendly, helpful summary of the key attributes of the products that match the user\'s criteria. Written in Brazilian Portuguese.'),
});

export type SummarizeProductsOutput = z.infer<typeof SummarizeProductsOutputSchema>;

export async function summarizeProducts(input: SummarizeProductsInput): Promise<SummarizeProductsOutput> {
  // Do not call the flow if there are no products.
  if (input.products.length === 0) {
    return { summary: '' };
  }
  return summarizeProductsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeProductsPrompt',
  input: {schema: SummarizeProductsInputSchema},
  output: {schema: SummarizeProductsOutputSchema},
  prompt: `You are an expert digital salesperson for "Fábrica do Alumínio".
Your goal is to provide a concise and helpful summary of the recommended products based on the user's selections.

The user has selected the following criteria:
{{#each selectedFacets}}
- {{ @key }}: {{this}}
{{/each}}

Based on the {{products.length}} products found, generate a single-sentence summary. The summary should be friendly, confirm the user's main choices, and highlight what the products have in common or what the main variations are.

- Write in a helpful and welcoming tone.
- Write in Brazilian Portuguese.
- Do not list the products.
- Be concise. The summary should be a single, fluid sentence.

Example: "Ótima escolha! Encontramos janelas de correr com 2 e 4 folhas, todas em vidro, ideais para o seu projeto."
Another Example: "Excelente! Para portas de giro, temos opções em lambri e veneziana que se encaixam no que você precisa."

Here are the products found:
{{#each products}}
- Name: {{this.name}}
  Attributes:
  {{#each this.attributes}}
  - {{ @key }}: {{this}}
  {{/each}}
{{/each}}
`, 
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
