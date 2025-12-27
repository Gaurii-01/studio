'use client';
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Sparkles, Loader2 } from "lucide-react";
import { generateQuizWithAI } from '@/ai/flows/generate-quiz-with-ai';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export default function GenerateWithAiPage() {
    const [topic, setTopic] = useState('');
    const [difficulty, setDifficulty] = useState('medium');
    const [numQuestions, setNumQuestions] = useState(5);
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            // In a real application, the result would be saved to Firestore,
            // and we would redirect to the edit page with the new quiz ID.
            const result = await generateQuizWithAI({
                topic,
                difficulty: difficulty as 'easy' | 'medium' | 'hard',
                numberOfQuestions: numQuestions,
            });

            // For now, let's store it in sessionStorage to pass to the edit page
            sessionStorage.setItem('newQuiz', JSON.stringify(result.quiz));

            console.log("AI Generated Quiz:", result);
            toast({
                title: "Quiz Generated Successfully!",
                description: `Your quiz on "${result.quiz.title}" is ready for review.`,
            });
            // Mock redirection to an edit page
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
                                suppressHydrationWarning
                            />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="difficulty">Difficulty</Label>
                                <Select value={difficulty} onValueChange={setDifficulty}>
                                    <SelectTrigger id="difficulty" suppressHydrationWarning>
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
                                <Label htmlFor="num-questions">Number of Questions: {numQuestions}</Label>
                                <Slider
                                    id="num-questions"
                                    min={3}
                                    max={20}
                                    step={1}
                                    value={[numQuestions]}
                                    onValueChange={(value) => setNumQuestions(value[0])}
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
