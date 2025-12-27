'use server';

/**
 * @fileOverview AI-powered quiz generator flow for PeerQuiz AI
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

/* ---------------- INPUT SCHEMA ---------------- */

const GenerateQuizWithAIInputSchema = z.object({
  topic: z.string().min(2).describe('The topic of the quiz'),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  numberOfQuestions: z.number().int().min(1).max(20),
});

export type GenerateQuizWithAIInput = z.infer<
  typeof GenerateQuizWithAIInputSchema
>;

/* ---------------- OUTPUT SCHEMA ---------------- */

const GenerateQuizWithAIOutputSchema = z.object({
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

export type GenerateQuizWithAIOutput = z.infer<
  typeof GenerateQuizWithAIOutputSchema
>;

/* ---------------- PROMPT ---------------- */

const generateQuizPrompt = ai.definePrompt({
  name: 'generateQuizPrompt',

  // ✅ IMPORTANT: Explicit Gemini model
  model: 'googleai/gemini-1.5-flash',

  input: { schema: GenerateQuizWithAIInputSchema },
  output: { schema: GenerateQuizWithAIOutputSchema },

  // ✅ Add randomness
  config: {
    temperature: 0.9,
  },

  prompt: `
You are an expert teacher creating UNIQUE quizzes.

STRICT RULES:
- Generate a NEW quiz every time
- DO NOT reuse examples
- Use the topic provided by the user ONLY
- Questions must strictly match the topic

QUIZ DETAILS:
- Topic: "{{topic}}"
- Difficulty: "{{difficulty}}"
- Number of Questions: {{numberOfQuestions}}
- Each question must have EXACTLY 4 options
- ONLY ONE correct answer per question

Return ONLY valid JSON matching this structure:

{
  "quiz": {
    "title": "Quiz Title related to the topic",
    "questions": [
      {
        "question": "Question text",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "correctAnswer": "One of the above options exactly"
      }
    ]
  }
}

DO NOT add explanations.
DO NOT add markdown.
DO NOT add extra text.
`,
});

/* ---------------- FLOW ---------------- */

const generateQuizWithAIFlow = ai.defineFlow(
  {
    name: 'generateQuizWithAIFlow',
    inputSchema: GenerateQuizWithAIInputSchema,
    outputSchema: GenerateQuizWithAIOutputSchema,
  },
  async (input) => {
    const response = await generateQuizPrompt(input);

    if (!response.output) {
      throw new Error('Quiz generation failed');
    }

    return response.output;
  }
);

/* ---------------- EXPORT FUNCTION ---------------- */

export async function generateQuizWithAI(
  input: GenerateQuizWithAIInput
): Promise<GenerateQuizWithAIOutput> {
  return generateQuizWithAIFlow(input);
}
