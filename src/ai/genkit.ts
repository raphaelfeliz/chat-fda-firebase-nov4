import 'dotenv/config';
import { genkit } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';

export const ai = genkit({
  plugins: [googleAI()],              // uses GEMINI_API_KEY or GOOGLE_API_KEY
  model: 'googleai/gemini-2.5-flash', // or 'googleai/gemini-2.5-pro'
  enableTracingAndMetrics: true,
  logLevel: 'debug',
});

