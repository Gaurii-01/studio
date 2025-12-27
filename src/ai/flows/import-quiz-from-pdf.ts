'use server';

/**
 * @fileOverview This file defines a Genkit flow to import a quiz from a PDF document using AI.
 *
 * - importQuizFromPdf - A function that handles the PDF import and quiz generation process.
 * - ImportQuizFromPdfInput - The input type for the importQuizFromPdf function, including the PDF data URI.
 * - ImportQuizFromPdfOutput - The return type for the importQuizFromPdf function, which is a quiz object.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImportQuizFromPdfInputSchema = z.object({
  pdfDataUri: z
    .string()
    .describe(
      "A PDF document as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ImportQuizFromPdfInput = z.infer<typeof ImportQuizFromPdfInputSchema>;

const ImportQuizFromPdfOutputSchema = z.object({
  quiz: z.object({
    title: z.string().describe('The title of the quiz.'),
    questions: z.array(
      z.object({
        question: z.string().describe('The text of the question.'),
        options: z.array(z.string()).describe('The possible answers to the question.'),
        correctAnswer: z.string().describe('The correct answer to the question.'),
      })
    ).describe('The questions in the quiz.'),
  }).describe('The generated quiz.'),
});
export type ImportQuizFromPdfOutput = z.infer<typeof ImportQuizFromPdfOutputSchema>;


export async function importQuizFromPdf(input: ImportQuizFromPdfInput): Promise<ImportQuizFromPdfOutput> {
  return importQuizFromPdfFlow(input);
}

const prompt = ai.definePrompt({
  name: 'importQuizFromPdfPrompt',
  input: {schema: ImportQuizFromPdfInputSchema},
  output: {schema: ImportQuizFromPdfOutputSchema},
  prompt: `You are an expert teacher specializing in creating quizzes from existing material.\n\nYou will be provided with a PDF document. You will extract questions, options, and the correct answer from this PDF document, and return them as a valid JSON object matching the output schema.\n\nPDF Document: {{media url=pdfDataUri}}`,
});

const importQuizFromPdfFlow = ai.defineFlow(
  {
    name: 'importQuizFromPdfFlow',
    inputSchema: ImportQuizFromPdfInputSchema,
    outputSchema: ImportQuizFromPdfOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
