'use server';

/**
 * @fileOverview Uses a description of desired product features to recommend relevant products.
 *
 * - recommendProductsFromDescription - A function that takes a product description and returns recommended products.
 * - RecommendProductsFromDescriptionInput - The input type for the recommendProductsFromDescription function.
 * - RecommendProductsFromDescriptionOutput - The return type for the recommendProductsFromDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProductSchema = z.object({
  id: z.string(),
  categoria: z.string(),
  sistema: z.string(),
  persiana: z.string(),
  isMotorizada: z.boolean(),
  material: z.string(),
  minLargura: z.number(),
  maxLargura: z.number(),
  imageUrl: z.string(),
  description: z.string(),
  preco: z.number(),
});

export type Product = z.infer<typeof ProductSchema>;

const RecommendProductsFromDescriptionInputSchema = z.object({
  description: z.string().describe('A description of the desired product features.'),
  products: z.array(ProductSchema).describe('A list of available products.'),
});
export type RecommendProductsFromDescriptionInput = z.infer<
  typeof RecommendProductsFromDescriptionInputSchema
>;

const RecommendProductsFromDescriptionOutputSchema = z.array(ProductSchema);
export type RecommendProductsFromDescriptionOutput = z.infer<
  typeof RecommendProductsFromDescriptionOutputSchema
>;

export async function recommendProductsFromDescription(
  input: RecommendProductsFromDescriptionInput
): Promise<RecommendProductsFromDescriptionOutput> {
  return recommendProductsFromDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendProductsFromDescriptionPrompt',
  input: {
    schema: RecommendProductsFromDescriptionInputSchema,
  },
  output: {
    schema: RecommendProductsFromDescriptionOutputSchema,
  },
  prompt: `You are an expert product recommendation system. You will be given a description of desired product features, and a list of available products. You will return a list of the products that best match the description.

Desired product features: {{{description}}}

Available products: {{#each products}}{{{this}}}{{/each}}`,
});

const recommendProductsFromDescriptionFlow = ai.defineFlow(
  {
    name: 'recommendProductsFromDescriptionFlow',
    inputSchema: RecommendProductsFromDescriptionInputSchema,
    outputSchema: RecommendProductsFromDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
