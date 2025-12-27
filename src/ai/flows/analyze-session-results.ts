'use server';

/**
 * @fileOverview An AI agent to analyze quiz session results and provide insights.
 *
 * - analyzeSessionResults - A function that analyzes quiz session results.
 * - AnalyzeSessionResultsInput - The input type for the analyzeSessionResults function.
 * - AnalyzeSessionResultsOutput - The return type for the analyzeSessionResults function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSessionResultsInputSchema = z.object({
  sessionId: z.string().describe('The ID of the quiz session to analyze.'),
  quizId: z.string().describe('The ID of the quiz.'),
  studentAnswers: z.record(z.string(), z.string()).describe('A map of student IDs to their answers for each question.'),
  correctAnswers: z.record(z.string(), z.string()).describe('A map of question IDs to the correct answer.'),
});

export type AnalyzeSessionResultsInput = z.infer<typeof AnalyzeSessionResultsInputSchema>;

const AnalyzeSessionResultsOutputSchema = z.object({
  overallPerformance: z.string().describe('An overall summary of student performance in the quiz.'),
  difficultyFeedback: z.string().describe('Feedback on whether the quiz was too easy, too hard, or just right.'),
  commonMistakes: z.string().describe('Analysis of common mistakes made by students.'),
  recommendations: z.string().describe('Recommendations for improving the quiz or teaching the material.'),
});

export type AnalyzeSessionResultsOutput = z.infer<typeof AnalyzeSessionResultsOutputSchema>;

export async function analyzeSessionResults(input: AnalyzeSessionResultsInput): Promise<AnalyzeSessionResultsOutput> {
  return analyzeSessionResultsFlow(input);
}

const analyzeSessionResultsPrompt = ai.definePrompt({
  name: 'analyzeSessionResultsPrompt',
  input: {schema: AnalyzeSessionResultsInputSchema},
  output: {schema: AnalyzeSessionResultsOutputSchema},
  prompt: `You are an AI assistant that analyzes the results of a quiz session and provide insights for the teacher.

  Analyze the quiz results, the performance for all students, and give feedback to the teacher about common mistakes, 
  whether the quiz was too easy or too hard, and recommendations for improving the quiz or teaching the material.
  
  Session ID: {{{sessionId}}}
  Quiz ID: {{{quizId}}}
  Student Answers: {{{studentAnswers}}}
  Correct Answers: {{{correctAnswers}}}
  `,
});

const analyzeSessionResultsFlow = ai.defineFlow(
  {
    name: 'analyzeSessionResultsFlow',
    inputSchema: AnalyzeSessionResultsInputSchema,
    outputSchema: AnalyzeSessionResultsOutputSchema,
  },
  async input => {
    const {output} = await analyzeSessionResultsPrompt(input);
    return output!;
  }
);
