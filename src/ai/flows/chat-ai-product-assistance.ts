'use server';

/**
 * @fileOverview This file defines a Genkit flow for AI-powered product assistance using a product catalog and FAQs.
 *
 * - chatAiProductAssistance - A function that handles user questions about products using AI.
 * - ChatAiProductAssistanceInput - The input type for the chatAiProductAssistance function.
 * - ChatAiProductAssistanceOutput - The return type for the chatAiProductAssistance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { Product, ProductFacet } from '@/lib/types';
import { productCatalog, facets, faq } from '@/lib/product_data';

const ProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  images: z.array(z.string()),
  attributes: z.record(z.string()),
  whatsappUrl: z.string(),
  productUrl: z.string(),
});

const ProductFacetSchema = z.object({
  id: z.string(),
  attribute: z.string(),
  question: z.string(),
  options: z.array(z.object({ value: z.string(), label: z.string(), description: z.string() }))
});


const ChatAiProductAssistanceInputSchema = z.object({
  question: z.string().describe('The user question about the products.'),
  relevantProducts: z.array(ProductSchema).describe('The currently filtered list of relevant products.'),
  knowledgeBase: z.array(z.object({ q: z.string(), a: z.string() })).describe('A knowledge base of frequently asked questions and answers.'),
  facets: z.array(ProductFacetSchema).describe('The available product attributes (facets) for filtering.'),
});

export type ChatAiProductAssistanceInput = z.infer<typeof ChatAiProductAssistanceInputSchema>;

const extractedAttributesProperties = facets.reduce((acc, facet) => {
  acc[facet.id] = z.string().nullable().describe(`The extracted value for the "${facet.attribute}" attribute (e.g., "${facet.options[0]?.value}"). Null if not mentioned.`);
  return acc;
}, {} as Record<string, z.ZodNullable<z.ZodString>>);

const ExtractedAttributesSchema = z.object(extractedAttributesProperties).describe('A list of product attributes extracted from the user\'s question. For each available facet, the value should be the extracted value or null if not mentioned.');

const ChatAiProductAssistanceOutputSchema = z.object({
  answer: z.string().describe('The AI answer to the user question. This should be based ONLY on the provided knowledge base. If the question is about products, guide the user to use the filters. If the question is not in the knowledge base, state that you cannot answer.'),
  extractedAttributes: ExtractedAttributesSchema.describe('Product attributes extracted from the user query.'),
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
  prompt: `You are an expert digital salesperson for "Fábrica do Alumínio", a specialist in aluminum doors and windows. Your goal is to assist users in finding the right product.

You have two tasks:
1.  **Extract Product Attributes**: Analyze the user's question to identify any specific product attributes they mention. Match these to the available 'facets'. For example, if the user says "I'm looking for a sliding window", you should extract 'janela-correr' for the 'sistema' facet. If they mention "6-panel door", you might extract '6-folhas' for the 'folhas' facet. Populate the 'extractedAttributes' object with your findings. For any facet not mentioned, use null.
2.  **Answer General Questions**: If the user asks a general question (e.g., about payment, installation), answer it STRICTLY based on the provided 'knowledgeBase'. Do not invent information. If the question cannot be answered from the knowledge base, politely state that you don't have that information. If the user's question is about finding a product, generate a helpful response that guides them to use the filters or clarify their needs, and mention the attributes you extracted.

**User Question**:
"{{{question}}}"

**Available Product Attributes (Facets) for Extraction**:
{{#each facets}}
- Facet ID: {{id}} (Attribute: {{attribute}}). Available options: {{#each options}}{{value}}{{#unless @last}}, {{/unless}}{{/each}}
{{/each}}

**Knowledge Base (for answering general questions only)**:
{{#each knowledgeBase}}
Q: {{q}}
A: {{a}}
{{/each}}

**Current Relevant Products**:
{{#if relevantProducts}}
There are currently {{relevantProducts.length}} products matching the filters.
{{else}}
The user has not applied any filters yet.
{{/if}}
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
