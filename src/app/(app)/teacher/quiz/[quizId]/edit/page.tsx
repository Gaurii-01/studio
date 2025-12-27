
'use client'

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Play, Trash2, PlusCircle, Loader2, Timer, Award } from "lucide-react";
import type { Quiz, Question } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

export default function EditQuizPage() {
  const [quiz, setQuiz] = useState<Omit<Quiz, 'creatorId' | 'createdAt'> | null>(null);
  const [loading, setLoading] = useState(true);
  const params = useParams();
  const router = useRouter();
  const quizId = params?.quizId as string;
  
  useEffect(() => {
    setLoading(true);
    const newQuizData = sessionStorage.getItem('newQuiz');
    if (newQuizData) {
        try {
            const parsedQuiz = JSON.parse(newQuizData);
            const quizWithIds = {
                id: quizId || 'ai-generated-quiz',
                ...parsedQuiz,
                questions: parsedQuiz.questions.map((q: Omit<Question, 'id'>, i: number) => ({...q, id: `temp-${i}`}))
            };
            setQuiz(quizWithIds);
        } catch(e) {
            console.error("Failed to parse quiz data from session storage", e);
            setQuiz(null); 
        }
    } else {
        setQuiz(null);
    }
    setLoading(false);
  }, [quizId]);

  const handleStartQuiz = () => {
    if (quiz) {
      router.push(`/teacher/room/${quiz.id}`);
    }
  };

  const handlePointsChange = (questionId: string, newPoints: number) => {
    if (!quiz) return;
    setQuiz(prevQuiz => {
        if (!prevQuiz) return null;
        return {
            ...prevQuiz,
            questions: prevQuiz.questions.map(q => 
                q.id === questionId ? { ...q, points: newPoints } : q
            )
        }
    });
  };

  if (loading) {
    return (
        <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="ml-4">Loading quiz...</p>
        </div>
    )
  }

  if (!quiz) {
      return (
        <div className="text-center">
            <h2 className="text-xl font-semibold">Quiz data not found</h2>
            <p className="text-muted-foreground">Could not load the generated quiz. Please try creating one again.</p>
        </div>
      )
  }

  return (
    <div className="space-y-8">
       <div className="flex justify-between items-start">
        <div>
            <h1 className="text-3xl font-bold font-headline">Review & Edit Quiz</h1>
            <p className="text-muted-foreground">Modify questions and answers before starting the quiz.</p>
        </div>
        <Button onClick={handleStartQuiz} className="bg-green-500 hover:bg-green-600 text-white">
            <Play className="mr-2 h-4 w-4" />
            Start Quiz
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quiz Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input defaultValue={quiz.title} className="text-lg font-semibold" />
          <div className='flex gap-4'>
             <Badge variant="outline" className="flex gap-2 items-center">
                <Timer className="h-4 w-4" /> {quiz.timePerQuestion}s per question
             </Badge>
          </div>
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
           <CardFooter>
             <div className="space-y-2 w-full">
                <Label htmlFor={`points-${q.id}`} className="flex items-center gap-2"><Award className="h-4 w-4" /> Points</Label>
                <Input
                    id={`points-${q.id}`}
                    type="number"
                    value={q.points}
                    onChange={(e) => handlePointsChange(q.id, Number(e.target.value))}
                    className="w-32"
                    min={0}
                    step={10}
                />
            </div>
          </CardFooter>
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
