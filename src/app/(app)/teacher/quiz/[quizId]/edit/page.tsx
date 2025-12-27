'use client'

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { BookUp, Trash2, PlusCircle, Loader2 } from "lucide-react";
import type { Quiz, Question } from '@/lib/types';


// Mock data, in a real app this would be fetched from Firestore
const mockQuizData = {
    id: 'ai-generated-123',
    title: 'The Solar System',
    questions: [
        { id: 'q1', question: 'Which planet is known as the Red Planet?', options: ['Earth', 'Mars', 'Jupiter', 'Venus'], correctAnswer: 'Mars' },
        { id: 'q2', question: 'What is the largest planet in our solar system?', options: ['Saturn', 'Neptune', 'Jupiter', 'Uranus'], correctAnswer: 'Jupiter' },
        { id: 'q3', question: 'How many planets are in our solar system?', options: ['7', '8', '9', '10'], correctAnswer: '8' },
    ]
};


export default function EditQuizPage({ params }: { params: { quizId: string } }) {
  const [quiz, setQuiz] = useState<Omit<Quiz, 'creatorId' | 'createdAt'> | null>(null);
  const [loading, setLoading] = useState(true);
  // In a real app, you'd fetch the quiz data using params.quizId
  
  useEffect(() => {
    // This component can be rendered on the server, but sessionStorage is only available on the client.
    // We need to wait for the component to mount on the client before accessing sessionStorage.
    setLoading(true);
    const newQuizData = sessionStorage.getItem('newQuiz');
    if (newQuizData) {
        try {
            const parsedQuiz = JSON.parse(newQuizData);
            // Add temporary IDs to questions if they don't have them
            const quizWithIds = {
                id: params.quizId || 'ai-generated-quiz',
                ...parsedQuiz,
                questions: parsedQuiz.questions.map((q: Question, i: number) => ({...q, id: q.id || `temp-${i}`}))
            };
            setQuiz(quizWithIds);
            sessionStorage.removeItem('newQuiz'); // Clean up
        } catch(e) {
            console.error("Failed to parse quiz data from session storage", e);
            setQuiz(mockQuizData); // fallback to mock
        }
    } else {
        // Fallback to mock data if nothing is in session storage
        setQuiz(mockQuizData);
    }
    setLoading(false);
  }, [params.quizId]);

  if (loading) {
    return (
        <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
    )
  }

  if (!quiz) {
      return <div>Quiz not found.</div>
  }

  return (
    <div className="space-y-8">
       <div className="flex justify-between items-start">
        <div>
            <h1 className="text-3xl font-bold font-headline">Review & Edit Quiz</h1>
            <p className="text-muted-foreground">Modify questions and answers before publishing.</p>
        </div>
        <Button className="bg-brand-accent hover:bg-brand-accent/90 text-accent-foreground">
            <BookUp className="mr-2 h-4 w-4" />
            Publish Quiz
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quiz Title</CardTitle>
        </CardHeader>
        <CardContent>
          <Input defaultValue={quiz.title} className="text-lg" />
        </CardContent>
      </Card>

      {quiz.questions.map((q, index) => (
        <Card key={q.id}>
          <CardHeader>
            <CardTitle className="flex justify-between items-center">
                <span>Question {index + 1}</span>
                <Button variant="ghost" size="icon" className="text-destructive">
                    <Trash2 className="h-4 w-4" />
                </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor={`question-${q.id}`}>Question Text</Label>
              <Textarea id={`question-${q.id}`} defaultValue={q.question} />
            </div>
            <div className="space-y-2">
                <Label>Options</Label>
                <RadioGroup defaultValue={q.correctAnswer}>
                    {q.options.map((option, i) => (
                        <div key={i} className="flex items-center space-x-2 p-2 rounded-md hover:bg-accent">
                            <RadioGroupItem value={option} id={`q${index}-o${i}`} />
                            <Input className="flex-1" defaultValue={option} />
                        </div>
                    ))}
                </RadioGroup>
            </div>
          </CardContent>
        </Card>
      ))}

      <div className="flex justify-center">
        <Button variant="outline">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Question
        </Button>
      </div>

    </div>
  );
}
