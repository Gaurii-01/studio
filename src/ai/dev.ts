import { config } from 'dotenv';
config();

import '@/ai/flows/import-quiz-from-pdf.ts';
import '@/ai/flows/generate-quiz-with-ai.ts';
import '@/ai/flows/analyze-session-results.ts';