'use server';

/**
 * PeerQuiz AI - STRICT topic-based quiz generator
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

/* ---------- INPUT ---------- */

const GenerateQuizWithAIInputSchema = z.object({
  topic: z.string().min(3, 'Topic is required'),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  numberOfQuestions: z.number().int().min(1).max(15),
});

export type GenerateQuizWithAIInput = z.infer<
  typeof GenerateQuizWithAIInputSchema
>;

/* ---------- OUTPUT ---------- */

const GenerateQuizWithAIOutputSchema = z.object({
  quiz: z.object({
    title: z.string(),
    questions: z.array(
      z.object({
        question: z.string(),
        options: z.array(z.string()).min(4),
        correctAnswer: z.string(),
      })
    ),
  }),
});

export type GenerateQuizWithAIOutput = z.infer<
  typeof GenerateQuizWithAIOutputSchema
>;

/* ---------- PROMPT ---------- */

const generateQuizPrompt = ai.definePrompt({
  name: 'generateQuizPrompt',
  input: { schema: GenerateQuizWithAIInputSchema },
  output: { schema: GenerateQuizWithAIOutputSchema },

  prompt: `
SYSTEM RULE (MANDATORY):
You MUST generate questions ONLY from the given topic.
If the topic is "{{topic}}", then EVERY question MUST be about "{{topic}}".
Do NOT include any unrelated subject.

QUIZ CONFIG:
Topic = "{{topic}}"
Difficulty = "{{difficulty}}"
Number of questions = {{numberOfQuestions}}

VALIDATION RULE:
If a question does NOT relate to "{{topic}}", it is INVALID and must be replaced.

FORMAT RULES:
- Exactly 4 options per question
- Exactly 1 correct answer
- Use clear, topic-specific language

Return ONLY valid JSON in this structure:

{
  "quiz": {
    "title": "Quiz on {{topic}}",
    "questions": [
      {
        "question": "Topic-specific question",
        "options": ["A", "B", "C", "D"],
        "correctAnswer": "A"
      }
    ]
  }
}

NO markdown.
NO explanations.
NO extra
