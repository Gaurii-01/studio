'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Copy, Users, Play, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type Player = { id: string; name: string; avatar: string };

const mockIncomingPlayers: Player[] = [
    { id: '1', name: 'Alice', avatar: PlaceHolderImages.find(p => p.id === 'avatar1')?.imageUrl || '' },
    { id: '2', name: 'Bob', avatar: PlaceHolderImages.find(p => p.id === 'avatar2')?.imageUrl || '' },
    { id: '3', name: 'Charlie', avatar: PlaceHolderImages.find(p => p.id === 'avatar3')?.imageUrl || '' },
    { id: '4', name: 'Diana', avatar: PlaceHolderImages.find(p => p.id === 'avatar4')?.imageUrl || '' },
    { id: '5', name: 'Eve', avatar: PlaceHolderImages.find(p => p.id === 'avatar5')?.imageUrl || '' },
];


export default function TeacherLobby({ params }: { params: { quizId: string } }) {
    const [players, setPlayers] = useState<Player[]>([]);
    const [starting, setStarting] = useState(false);
    const roomCode = '123456'; // This would be fetched from the session document
    const { toast } = useToast();

    // REAL-TIME SIMULATION
    // This useEffect simulates students joining the lobby in real-time.
    // In a production application, you would use a Firestore onSnapshot listener here
    // to listen for changes to the 'participants' array in the session document.
    useEffect(() => {
        const interval = setInterval(() => {
            setPlayers(prev => {
                if (prev.length < mockIncomingPlayers.length) {
                    return [...prev, mockIncomingPlayers[prev.length]];
                }
                clearInterval(interval);
                return prev;
            });
        }, 1500); // Add a new player every 1.5 seconds

        return () => clearInterval(interval);
    }, []);

    const handleCopyCode = () => {
        navigator.clipboard.writeText(roomCode);
        toast({ title: "Room code copied to clipboard!" });
    };

    const handleStartQuiz = () => {
        setStarting(true);
        // In a real app, update session status to 'active'
        setTimeout(() => {
            toast({ title: "Quiz started!", description: "Good luck to all participants." });
            // Redirect or update UI to show quiz in progress
            setStarting(false);
        }, 2000);
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <Card className="text-center">
                <CardHeader>
                    <CardDescription>Room Code</CardDescription>
                    <CardTitle className="text-6xl font-bold tracking-widest bg-gradient-to-r from-primary to-brand-secondary text-transparent bg-clip-text">
                        {roomCode}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <Button onClick={handleCopyCode}>
                        <Copy className="mr-2 h-4 w-4" />
                        Copy Code
                    </Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center">
                        <Users className="mr-2" />
                        Participants ({players.length})
                    </CardTitle>
                    <CardDescription>
                        Waiting for players to join...
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {players.length > 0 ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                            {players.map(player => (
                                <div key={player.id} className="flex flex-col items-center gap-2 animate-in fade-in zoom-in">
                                    <Avatar>
                                        <AvatarImage src={player.avatar} alt={player.name} data-ai-hint="person portrait" />
                                        <AvatarFallback>{player.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <span className="text-sm font-medium truncate">{player.name}</span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center text-muted-foreground py-8">
                            <p>No players have joined yet.</p>
                            <p className="text-xs">Share the room code to get started.</p>
                        </div>
                    )}
                </CardContent>
                <CardFooter className="justify-center">
                     <Button 
                        size="lg" 
                        disabled={players.length === 0 || starting} 
                        className="bg-green-500 hover:bg-green-600 text-white"
                        onClick={handleStartQuiz}
                    >
                        {starting ? (
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        ) : (
                            <Play className="mr-2 h-5 w-5" />
                        )}
                        {starting ? 'Starting Quiz...' : `Start Quiz (${players.length})`}
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
