'use server';
/**
 * @fileOverview An AI flow to generate a quiz directly from a PDF document using Gemini.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImportQuizFromPdfInputSchema = z.object({
  pdfDataUri: z
    .string()
    .describe(
      "A PDF document as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  numQuestions: z.number().min(5).max(30).default(10).describe('Number of questions to generate'),
  difficulty: z.enum(['easy', 'medium', 'hard']).default('medium').describe('Difficulty level'),
});

export type ImportQuizFromPdfInput = z.infer<typeof ImportQuizFromPdfInputSchema>;

const ImportQuizFromPdfOutputSchema = z.object({
  quiz: z.object({
    title: z.string().describe('The title of the quiz, derived from the document content.'),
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


/**
 * Main export function
 */
export async function importQuizFromPdf(input: ImportQuizFromPdfInput): Promise<ImportQuizFromPdfOutput> {
  return importQuizFromPdfFlow(input);
}

/**
 * Gemini-powered quiz generation prompt
 */
const quizGenerationPrompt = ai.definePrompt({
  name: 'geminiPdfQuizGenerationPrompt',
  input: {
    schema: z.object({
      pdfDataUri: z.string(),
      numQuestions: z.number(),
      difficulty: z.string(),
    }),
  },
  output: {schema: ImportQuizFromPdfOutputSchema},
  prompt: `You are an expert educator creating a quiz based on the provided PDF document.

Document:
{{media url=pdfDataUri}}

*Instructions:*
1. Read the document and generate EXACTLY {{numQuestions}} questions based ONLY on the content provided.
2. The difficulty level should be {{difficulty}}.
3. Each question must be a multiple-choice question with exactly 4 plausible options.
4. The correct answer MUST be verifiable from the provided document content.
5. The quiz title should reflect the main topic of the document.

*Important:* Only use information from the provided document. Do not add any external knowledge.

Return a valid JSON object matching the required schema. Ensure the JSON is well-formed and can be parsed directly.`,
});

/**
 * Main flow for PDF quiz import using Gemini
 */
const importQuizFromPdfFlow = ai.defineFlow(
  {
    name: 'importQuizFromPdfFlow',
    inputSchema: ImportQuizFromPdfInputSchema,
    outputSchema: ImportQuizFromPdfOutputSchema,
  },
  async (input) => {
    try {
      console.log(`Step 1: Generating quiz from PDF with Gemini for ${input.numQuestions} questions at ${input.difficulty} difficulty...`);
      
      const {output} = await quizGenerationPrompt(input);
      
      if (!output || !output.quiz || !output.quiz.questions || output.quiz.questions.length === 0) {
        throw new Error('Failed to generate quiz questions from the PDF.');
      }
      
      console.log(`Successfully generated ${output.quiz.questions.length} questions.`);
      return output;
    } catch (error) {
      console.error('Error in importQuizFromPdfFlow:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      throw new Error(`Quiz generation failed: ${errorMessage}`);
    }
  }
);
