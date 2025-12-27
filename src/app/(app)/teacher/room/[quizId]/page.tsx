
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Copy, Users, Play, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type Player = { id: string; name: string; avatar: string };

const mockIncomingPlayers: Player[] = [
    { id: '1', name: 'Alice', avatar: '👩‍💻' },
    { id: '2', name: 'Bob', avatar: '🧑‍🚀' },
    { id: '3', name: 'Charlie', avatar: '🕵️‍♂️' },
    { id: '4', name: 'Diana', avatar: '🎨' },
    { id: '5', name: 'Eve', avatar: '🎸' },
];


export default function TeacherLobby({ params }: { params: { quizId: string } }) {
    const [players, setPlayers] = useState<Player[]>([]);
    const [starting, setStarting] = useState(false);
    const [roomCode, setRoomCode] = useState('');
    const { toast } = useToast();

    // Generate a random 6-digit room code when the component mounts.
    // In a real app, this would be generated server-side and stored in a Firestore session document.
    useEffect(() => {
        const generateCode = () => Math.floor(100000 + Math.random() * 900000).toString();
        setRoomCode(generateCode());
    }, []);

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
        if (!roomCode) return;
        navigator.clipboard.writeText(roomCode);
        toast({ title: "Room code copied to clipboard!" });
    };

    const handleStartQuiz = () => {
        setStarting(true);
        // In a real app, update session status to 'active'
        // This would trigger a listener on the student's side to navigate them to the play screen.
        setTimeout(() => {
            toast({ title: "Quiz started!", description: "Good luck to all participants." });
            window.location.href = `/room/${roomCode}/play`;
            setStarting(false);
        }, 2000);
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <Card className="text-center">
                <CardHeader>
                    <CardDescription>Share this room code with your students</CardDescription>
                    <CardTitle className="text-6xl font-bold tracking-widest bg-gradient-to-r from-primary to-brand-secondary text-transparent bg-clip-text">
                        {roomCode || <Loader2 className="h-12 w-12 mx-auto animate-spin" />}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <Button onClick={handleCopyCode} disabled={!roomCode}>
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
                                    <Avatar className="text-2xl">
                                        {player.avatar.startsWith('http') ? (
                                            <AvatarFallback>{player.name.charAt(0)}</AvatarFallback>
                                        ) : (
                                            <span>{player.avatar}</span>
                                        )}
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
                        disabled={players.length === 0 || starting || !roomCode} 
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
