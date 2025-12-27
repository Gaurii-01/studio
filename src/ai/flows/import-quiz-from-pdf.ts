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
    title: z.string().describe('The title of the quiz, derived from the document content.'),
    questions: z.array(
      z.object({
        question: z.string().describe('The text of the question.'),
        options: z.array(z.string()).describe('The possible answers to the question. Must contain 4 options.'),
        correctAnswer: z.string().describe('The correct answer to the question, which must be one of the provided options.'),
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
  prompt: `You are an expert educator specializing in creating quizzes from teaching materials. Your task is to act as a Retrieval-Augmented Generation (RAG) system.

First, you will thoroughly analyze the provided PDF document. Then, based *only* on the information contained within that document, you will generate a quiz.

Follow these instructions carefully:
1.  **Analyze the Document**: Read the entire PDF document to understand its content, topics, and key concepts.
    - PDF Document: {{media url=pdfDataUri}}
2.  **Generate a Quiz**: Create a quiz object based on the document's content.
3.  **Title**: The quiz title should be derived from the main topic of the document.
4.  **Questions**: Generate at least 5 relevant questions.
5.  **Options**: Each question must have exactly four plausible options.
6.  **Correct Answer**: For each question, the correct answer must be one of the four options and must be directly verifiable from the provided document.
7.  **Output Format**: Return a single, valid JSON object that conforms to the specified output schema. Do not include any text or formatting outside of the JSON object.`,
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
