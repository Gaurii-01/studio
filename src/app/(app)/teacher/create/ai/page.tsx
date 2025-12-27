
'use client';
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Sparkles, Loader2, Timer, Award } from "lucide-react";
import { generateQuizWithAI, GenerateQuizWithAIInput } from '@/ai/flows/generate-quiz-with-ai';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export default function GenerateWithAiPage() {
    const [topic, setTopic] = useState('');
    const [difficulty, setDifficulty] = useState('medium');
    const [numQuestions, setNumQuestions] = useState(5);
    const [timePerQuestion, setTimePerQuestion] = useState(30);
    const [pointsPerQuestion, setPointsPerQuestion] = useState(100);
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const input: GenerateQuizWithAIInput = {
                topic,
                difficulty: difficulty as 'easy' | 'medium' | 'hard',
                numberOfQuestions: numQuestions,
                timePerQuestion,
                pointsPerQuestion,
            };
            
            const result = await generateQuizWithAI(input);

            sessionStorage.setItem('newQuiz', JSON.stringify(result.quiz));

            console.log("AI Generated Quiz:", result);
            toast({
                title: "Quiz Generated Successfully!",
                description: `Your quiz on "${result.quiz.title}" is ready for review.`,
            });
            router.push(`/teacher/quiz/ai-generated-123/edit`);
        } catch (error) {
            console.error("AI Generation Error:", error);
            toast({
                variant: 'destructive',
                title: "Uh oh! Something went wrong.",
                description: "There was a problem generating your quiz with AI.",
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Sparkles className="text-brand-accent" />
                        Generate Quiz with AI
                    </CardTitle>
                    <CardDescription>
                        Let AI be your teaching assistant. Just provide a few details to get started.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="topic">Topic</Label>
                            <Input
                                id="topic"
                                placeholder="e.g., The Solar System, React Hooks, World War II"
                                value={topic}
                                onChange={(e) => setTopic(e.target.value)}
                                required
                            />
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="num-questions">Number of Questions: {numQuestions}</Label>
                                <Slider
                                    id="num-questions"
                                    min={3}
                                    max={50}
                                    step={1}
                                    value={[numQuestions]}
                                    onValueChange={(value) => setNumQuestions(value[0])}
                                />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="difficulty">Difficulty</Label>
                                    <Select value={difficulty} onValueChange={setDifficulty}>
                                        <SelectTrigger id="difficulty">
                                            <SelectValue placeholder="Select difficulty" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="easy">Easy</SelectItem>
                                            <SelectItem value="medium">Medium</SelectItem>
                                            <SelectItem value="hard">Hard</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="time-per-question" className="flex items-center gap-2"><Timer className="h-4 w-4" /> Time per Question (s)</Label>
                                    <Input
                                        id="time-per-question"
                                        type="number"
                                        value={timePerQuestion}
                                        onChange={(e) => setTimePerQuestion(Number(e.target.value))}
                                        min={10}
                                        max={120}
                                        step={5}
                                        required
                                    />
                                </div>
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="points-per-question" className="flex items-center gap-2"><Award className="h-4 w-4" /> Points per Question</Label>
                                <Input
                                    id="points-per-question"
                                    type="number"
                                    value={pointsPerQuestion}
                                    onChange={(e) => setPointsPerQuestion(Number(e.target.value))}
                                    min={10}
                                    max={1000}
                                    step={10}
                                    required
                                />
                            </div>
                        </div>

                        <Button type="submit" className="w-full" disabled={isLoading || !topic}>
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Generating...
                                </>
                            ) : (
                                <>
                                    <Sparkles className="mr-2 h-4 w-4" />
                                    Generate Quiz
                                </>
                            )}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
