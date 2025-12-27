'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const mockQuiz = {
  title: 'The Solar System',
  questions: [
    { id: 'q1', question: 'Which planet is known as the Red Planet?', options: ['Earth', 'Mars', 'Jupiter', 'Venus'], correctAnswer: 'Mars' },
    { id: 'q2', question: 'What is the largest planet in our solar system?', options: ['Saturn', 'Neptune', 'Jupiter', 'Uranus'], correctAnswer: 'Jupiter' },
  ],
};

const mockLeaderboard = [
    { name: 'Alice', score: 100, avatar: PlaceHolderImages.find(p => p.id === 'avatar1')?.imageUrl },
    { name: 'You', score: 0, avatar: PlaceHolderImages.find(p => p.id === 'avatar3')?.imageUrl },
    { name: 'Bob', score: 0, avatar: PlaceHolderImages.find(p => p.id === 'avatar2')?.imageUrl },
];

const TIME_PER_QUESTION = 15; // seconds

export default function PlayQuizPage() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [leaderboard, setLeaderboard] = useState(mockLeaderboard);
  const [isAnswered, setIsAnswered] = useState(false);

  const currentQuestion = mockQuiz.questions[currentQuestionIndex];

  useEffect(() => {
    if (isAnswered) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleAnswer(null); // Timeout
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [currentQuestionIndex, isAnswered]);

  const handleAnswer = (answer: string | null) => {
    if (isAnswered) return;
    setIsAnswered(true);
    setSelectedAnswer(answer);
    
    // Simulate score update
    if (answer === currentQuestion.correctAnswer) {
        setLeaderboard(prev => prev.map(p => p.name === 'You' ? {...p, score: p.score + 100} : p));
    }

    // Go to next question after a delay
    setTimeout(() => {
      if (currentQuestionIndex < mockQuiz.questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setIsAnswered(false);
        setSelectedAnswer(null);
        setTimeLeft(TIME_PER_QUESTION);
      } else {
        // End of quiz, redirect to results
        window.location.href = `/room/123456/results`;
      }
    }, 3000); // 3-second feedback delay
  };

  const getButtonClass = (option: string) => {
    if (!isAnswered) return "bg-secondary hover:bg-accent text-secondary-foreground";
    if (option === currentQuestion.correctAnswer) return "bg-green-500 hover:bg-green-500 text-white animate-in zoom-in-105";
    if (option === selectedAnswer) return "bg-destructive hover:bg-destructive text-white";
    return "bg-muted hover:bg-muted text-muted-foreground opacity-70";
  };

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Question {currentQuestionIndex + 1}/{mockQuiz.questions.length}</CardTitle>
              <div className="text-lg font-bold w-24 text-center">
                 Time Left: {timeLeft}s
              </div>
            </div>
            <Progress value={(timeLeft / TIME_PER_QUESTION) * 100} className="w-full" />
          </CardHeader>
          <CardContent>
            <p className="text-xl md:text-2xl font-semibold text-center h-24 flex items-center justify-center">{currentQuestion.question}</p>
          </CardContent>
        </Card>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentQuestion.options.map((option, index) => (
            <Button
              key={index}
              className={`h-24 text-lg justify-start p-6 whitespace-normal ${getButtonClass(option)}`}
              onClick={() => handleAnswer(option)}
              disabled={isAnswered}
            >
                <div className="flex items-center w-full">
                    <span className="font-bold mr-4">{String.fromCharCode(65 + index)}</span>
                    <span className="flex-1 text-left">{option}</span>
                    {isAnswered && option === selectedAnswer && option !== currentQuestion.correctAnswer && <XCircle className="h-6 w-6 ml-auto" />}
                    {isAnswered && option === currentQuestion.correctAnswer && <CheckCircle className="h-6 w-6 ml-auto" />}
                </div>
            </Button>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Live Leaderboard</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {leaderboard.sort((a,b) => b.score - a.score).map((player, index) => (
                <li key={player.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-lg w-6">{index + 1}</span>
                    <p className={`font-semibold ${player.name === 'You' ? 'text-primary' : ''}`}>{player.name}</p>
                  </div>
                  <span className="font-bold">{player.score} pts</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
