import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Award, Repeat, Home } from 'lucide-react';
import Link from 'next/link';
import { Confetti } from '@/components/confetti';
import { Badge } from '@/components/ui/badge';

// Mock data, in a real app this would come from session results
const results = {
    score: 100,
    totalQuestions: 2,
    correctAnswers: 1,
    rank: 1,
    totalPlayers: 5,
};

export default function ResultsPage() {
    const isTopPerformer = results.rank <= 3;
    const accuracy = (results.correctAnswers / results.totalQuestions) * 100;

    return (
        <div className="relative flex items-center justify-center min-h-[calc(100vh-10rem)]">
            {isTopPerformer && <Confetti />}
            <Card className="w-full max-w-2xl text-center z-10 shadow-2xl">
                <CardHeader>
                    <div className="flex justify-center">
                        <Award className={`w-24 h-24 ${isTopPerformer ? 'text-brand-accent' : 'text-muted-foreground'}`} />
                    </div>
                    <CardTitle className="text-4xl font-bold">
                        {isTopPerformer ? 'Congratulations!' : 'Good Effort!'}
                    </CardTitle>
                    <CardDescription className="text-lg">
                        You finished the quiz! Here's how you did.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
                        <div>
                            <p className="text-4xl font-bold text-primary">{results.score}</p>
                            <p className="text-sm text-muted-foreground">Total Score</p>
                        </div>
                        <div>
                            <p className="text-4xl font-bold">{results.rank}<span className="text-lg text-muted-foreground">/{results.totalPlayers}</span></p>
                            <p className="text-sm text-muted-foreground">Your Rank</p>
                        </div>
                        <div>
                            <p className="text-4xl font-bold">{accuracy.toFixed(0)}%</p>
                            <p className="text-sm text-muted-foreground">Accuracy</p>
                        </div>
                    </div>
                    {isTopPerformer && (
                         <Badge className="bg-brand-accent text-accent-foreground">Top {results.rank === 1 ? 'Performer' : '3'}</Badge>
                    )}
                </CardContent>
                <CardFooter className="flex-col sm:flex-row gap-4 justify-center">
                    <Button asChild size="lg" variant="outline">
                        <Link href="/join">
                            <Repeat className="mr-2 h-4 w-4" />
                            Play Again
                        </Link>
                    </Button>
                    <Button asChild size="lg">
                        <Link href="/teacher/dashboard">
                            <Home className="mr-2 h-4 w-4" />
                            Back to Home
                        </Link>
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
