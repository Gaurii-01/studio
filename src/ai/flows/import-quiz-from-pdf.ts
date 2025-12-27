'use server';

/**
 * PeerQuiz AI
 * Import Quiz from PDF (Next.js ESM SAFE)
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

/* ------------------------------------------------------------------ */
/* INPUT SCHEMA */
/* ------------------------------------------------------------------ */

const ImportQuizFromPdfInputSchema = z.object({
  pdfBase64: z.string().min(100),
});

export type ImportQuizFromPdfInput = z.infer<
  typeof ImportQuizFromPdfInputSchema
>;

/* ------------------------------------------------------------------ */
/* OUTPUT SCHEMA */
/* ------------------------------------------------------------------ */

const ImportQuizFromPdfOutputSchema = z.object({
  quiz: z.object({
    title: z.string(),
    questions: z.array(
      z.object({
        question: z.string(),
        options: z.array(z.string()).length(4),
        correctAnswer: z.string(),
      })
    ),
  }),
});

export type ImportQuizFromPdfOutput = z.infer<
  typeof ImportQuizFromPdfOutputSchema
>;

/* ------------------------------------------------------------------ */
/* PROMPT */
/* ------------------------------------------------------------------ */

const importQuizPrompt = ai.definePrompt({
  name: 'importQuizFromPdfPrompt',
  input: {
    schema: z.object({
      extractedText: z.string(),
    }),
  },
  output: { schema: ImportQuizFromPdfOutputSchema },

  prompt: `
You are an expert teacher.

You are given TEXT extracted from a PDF.
Create a quiz strictly based on this text.

DOCUMENT TEXT:
"""
{{extractedText}}
"""

Rules:
- Quiz title must reflect document topic
- Generate at least 20 questions
- Each question must have exactly 4 options
- Exactly 1 correct answer
- All content must be verifiable from the text
- Do NOT use outside knowledge

Return ONLY valid JSON:

{
  "quiz": {
    "title": "Derived title",
    "questions": [
      {
        "question": "...",
        "options": ["A","B","C","D"],
        "correctAnswer": "A"
      }
    ]
  }
}

No markdown.
No explanation.
No extra text.
`,
});

/* ------------------------------------------------------------------ */
/* FLOW */
/* ------------------------------------------------------------------ */

const importQuizFromPdfFlow = ai.defineFlow(
  {
    name: 'importQuizFromPdfFlow',
    inputSchema: ImportQuizFromPdfInputSchema,
    outputSchema: ImportQuizFromPdfOutputSchema,
  },
  async (input) => {
    /* ---------- STEP 1: Decode PDF ---------- */
    const pdfBuffer = Buffer.from(input.pdfBase64, 'base64');

    /* ---------- STEP 2: Dynamically import pdf-parse (ESM FIX) ---------- */
    const pdfParseModule = await import('pdf-parse');
    const pdfParse =
      // support both module shapes just in case
      (pdfParseModule as any).default ??
      (pdfParseModule as any);

    /* ---------- STEP 3: Extract text ---------- */
    const pdfData = await pdfParse(pdfBuffer);
    const extractedText = pdfData?.text?.trim();

    if (!extractedText || extractedText.length < 100) {
      throw new Error('PDF text extraction failed or document too small');
    }

    /* ---------- STEP 4: Generate quiz ---------- */
    const result = await importQuizPrompt({
      extractedText,
    });

    if (!result.output) {
      throw new Error('AI failed to generate quiz');
    }

    return result.output;
  }
);

/* ------------------------------------------------------------------ */
/* EXPORT */
/* ------------------------------------------------------------------ */

export async function importQuizFromPdf(
  input: ImportQuizFromPdfInput
): Promise<ImportQuizFromPdfOutput> {
  return importQuizFromPdfFlow(input);
}
