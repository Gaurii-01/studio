'use server';

/**
 * @fileOverview AI-powered quiz generator flow.
 *
 * - generateQuizWithAI - A function that generates a quiz based on the provided topic, difficulty, and number of questions.
 * - GenerateQuizWithAIInput - The input type for the generateQuizWithAI function.
 * - GenerateQuizWithAIOutput - The return type for the generateQuizWithAI function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateQuizWithAIInputSchema = z.object({
  topic: z.string().describe('The topic of the quiz.'),
  difficulty: z.enum(['easy', 'medium', 'hard']).describe('The difficulty level of the quiz.'),
  numberOfQuestions: z.number().int().positive().describe('The number of questions to generate.'),
  timePerQuestion: z.number().int().positive().describe('The time limit in seconds for each question.'),
  pointsPerQuestion: z.number().int().positive().describe('The points awarded for each correct answer.'),
});
export type GenerateQuizWithAIInput = z.infer<typeof GenerateQuizWithAIInputSchema>;

const GenerateQuizWithAIOutputSchema = z.object({
  quiz: z.object({
    title: z.string().describe('The title of the quiz.'),
    timePerQuestion: z.number().int().positive().describe('The time limit in seconds for each question.'),
    questions: z.array(
      z.object({
        question: z.string().describe('The text of the question.'),
        options: z.array(z.string()).describe('The possible answers to the question.'),
        correctAnswer: z.string().describe('The correct answer to the question.'),
        points: z.number().int().positive().describe('The points for this question.'),
      })
    ).describe('The questions in the quiz.'),
  }).describe('The generated quiz.'),
});
export type GenerateQuizWithAIOutput = z.infer<typeof GenerateQuizWithAIOutputSchema>;

export async function generateQuizWithAI(input: GenerateQuizWithAIInput): Promise<GenerateQuizWithAIOutput> {
  return generateQuizWithAIFlow(input);
}

const generateQuizPrompt = ai.definePrompt({
  name: 'generateQuizPrompt',
  input: {schema: GenerateQuizWithAIInputSchema},
  output: {schema: GenerateQuizWithAIOutputSchema},
  prompt: `You are an expert teacher creating a quiz. Your task is to generate a quiz on the topic of {{{topic}}}. The quiz should be of {{{difficulty}}} difficulty and contain {{{numberOfQuestions}}} questions.

Each question will be worth {{{pointsPerQuestion}}} points. The time limit for each question is {{{timePerQuestion}}} seconds.

Use your knowledge and reasoning to create relevant questions. Each question must have 4 possible answers, and exactly one of them must be correct. Ensure the options are plausible and the correct answer is accurate.

Return the quiz in a valid JSON format. The final JSON object should not have any surrounding text or markdown.

Here's an example of the output format:
{
  "quiz": {
    "title": "Quiz Title",
    "timePerQuestion": 30,
    "questions": [
      {
        "question": "Question 1",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "correctAnswer": "Option A",
        "points": 100
      }
    ]
  }
}

Now, generate the quiz based on the provided topic:
`,
});

const generateQuizWithAIFlow = ai.defineFlow(
  {
    name: 'generateQuizWithAIFlow',
    inputSchema: GenerateQuizWithAIInputSchema,
    outputSchema: GenerateQuizWithAIOutputSchema,
  },
  async input => {
    const {output} = await generateQuizPrompt(input);
    return output!;
  }
);
