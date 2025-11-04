'use server';

/**
 * @fileOverview This file defines a Genkit flow for AI-powered product assistance using a product catalog.
 *
 * - chatAiProductAssistance - A function that handles user questions about products using AI.
 * - ChatAiProductAssistanceInput - The input type for the chatAiProductAssistance function.
 * - ChatAiProductAssistanceOutput - The return type for the chatAiProductAssistance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Assuming product data will be fetched and passed in.  Update this when the service is implemented.
const ProductSchema = z.object({
  id: z.string(),
  categoria: z.string(),
  sistema: z.string(),
  persiana: z.string(),
  isMotorizada: z.boolean(),
  material: z.string(),
  minLargura: z.number(),
  maxLargura: z.number(),
  description: z.string(), // Added description field
  imageUrl: z.string().optional(), // Added imageUrl field
});

const ChatAiProductAssistanceInputSchema = z.object({
  question: z.string().describe('The user question about the products.'),
  products: z.array(ProductSchema).describe('The product catalog to answer questions from.'),
});

export type ChatAiProductAssistanceInput = z.infer<typeof ChatAiProductAssistanceInputSchema>;

const ChatAiProductAssistanceOutputSchema = z.object({
  answer: z.string().describe('The AI answer to the user question about the products.'),
});

export type ChatAiProductAssistanceOutput = z.infer<typeof ChatAiProductAssistanceOutputSchema>;

export async function chatAiProductAssistance(input: ChatAiProductAssistanceInput): Promise<ChatAiProductAssistanceOutput> {
  return chatAiProductAssistanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatAiProductAssistancePrompt',
  input: {
    schema: ChatAiProductAssistanceInputSchema,
  },
  output: {
    schema: ChatAiProductAssistanceOutputSchema,
  },
  prompt: `You are a helpful AI assistant answering questions about products from a catalog.

  Here is the product catalog:
  {{#each products}}
  - ID: {{id}}, Category: {{categoria}}, System: {{sistema}}, Blind: {{persiana}}, Motorized: {{isMotorizada}}, Material: {{material}}, Width Range: {{minLargura}}-{{maxLargura}}, Description: {{description}} {{#if imageUrl}}, Image URL: {{imageUrl}}{{/if}}
  {{/each}}

  Answer the following question using only the information in the product catalog.
  Question: {{{question}}}

  If the question cannot be answered using the product catalog, respond that you cannot answer the question.
  `,
});

const chatAiProductAssistanceFlow = ai.defineFlow(
  {
    name: 'chatAiProductAssistanceFlow',
    inputSchema: ChatAiProductAssistanceInputSchema,
    outputSchema: ChatAiProductAssistanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
