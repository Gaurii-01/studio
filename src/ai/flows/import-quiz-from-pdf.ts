'use server';

/*
 * @fileOverview This file defines a Genkit flow to import a quiz from a PDF document using AI.
 * 
 * - importQuizFromPdf - A function that handles the PDF import and quiz generation process.
 * - ImportQuizFromPdfInput - The input type for the importQuizFromPdf function, including the PDF data URI.
 * - ImportQuizFromPdfOutput - The return type for the importQuizFromPdf function, which is a quiz object.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Defined Input Schema with stricter validation for the Data URI prefix
const ImportQuizFromPdfInputSchema = z.object({
  pdfDataUri: z
    .string()
    .describe(
      "A PDF document as a data URI that must include a MIME type and use Base64 encoding."
    )
    // Adding validation to ensure the format is correct before sending to AI
    .refine((val) => val.startsWith('data:application/pdf;base64,'), {
      message: "Invalid Data URI format. Must start with 'data:application/pdf;base64,'",
    }),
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

// WRAPPER FUNCTION
export async function importQuizFromPdf(input: ImportQuizFromPdfInput): Promise<ImportQuizFromPdfOutput> {
  return importQuizFromPdfFlow(input);
}

// PROMPT DEFINITION
// Changed from string template to function to handle 'media' object explicitly
const quizPrompt = ai.definePrompt(
  {
    name: 'importQuizFromPdfPrompt',
    input: { schema: ImportQuizFromPdfInputSchema },
    output: { schema: ImportQuizFromPdfOutputSchema },
    // Ensure your default model in genkit.ts is multimodal (e.g., gemini-1.5-flash)
    // or specify it here: model: 'googleai/gemini-1.5-flash'
  },
  async (input) => {
    return {
      messages: [
        {
          role: 'system',
          content: [
            { text: `You are an expert educator specializing in creating quizzes from teaching materials. 
            
            Your task is to act as a Retrieval-Augmented Generation (RAG) system. 
            1. Analyze the Document: Read the entire PDF document provided in the user message.
            2. Generate a Quiz: Create a quiz object based ONLY on the document's content.
            3. Title: The quiz title should be derived from the main topic.
            4. Questions: Generate at least 5 relevant questions.
            5. Options: Each question must have exactly four plausible options.
            6. Correct Answer: Must be one of the four options and directly verifiable from the text.` 
            }
          ]
        },
        {
          role: 'user',
          content: [
            // Explicitly passing the media object is more stable than Handlebars {{media}}
            { media: { url: input.pdfDataUri } }, 
            { text: "Generate the quiz JSON based on this document." }
          ]
        }
      ]
    };
  }
);

// FLOW DEFINITION
export const importQuizFromPdfFlow = ai.defineFlow(
  {
    name: 'importQuizFromPdfFlow',
    inputSchema: ImportQuizFromPdfInputSchema,
    outputSchema: ImportQuizFromPdfOutputSchema,
  },
  async (input) => {
    // Calling the prompt function defined above
    const { output } = await quizPrompt(input);
    
    if (!output) {
      throw new Error("Failed to generate quiz content.");
    }

    return output;
  }
);