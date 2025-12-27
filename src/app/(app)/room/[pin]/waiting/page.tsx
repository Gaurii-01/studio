'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Users, Loader2 } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type Player = { id: string; name: string; avatar: string };

const mockIncomingPlayers: Player[] = [
    { id: '1', name: 'Alice', avatar: PlaceHolderImages.find(p => p.id === 'avatar1')?.imageUrl || '' },
    { id: '2', name: 'Bob', avatar: PlaceHolderImages.find(p => p.id === 'avatar2')?.imageUrl || '' },
    { id: '3', name: 'You', avatar: PlaceHolderImages.find(p => p.id === 'avatar3')?.imageUrl || '' },
    { id: '4', name: 'Diana', avatar: PlaceHolderImages.find(p => p.id === 'avatar4')?.imageUrl || '' },
    { id: '5', name: 'Eve', avatar: PlaceHolderImages.find(p => p.id === 'avatar5')?.imageUrl || '' },
];

export default function StudentWaitingLobby({ params }: { params: { pin: string } }) {
    const [players, setPlayers] = useState<Player[]>([]);

    // REAL-TIME SIMULATION
    // This simulates players joining and the student's own entry.
    // In a real app, this would be a Firestore onSnapshot listener on the session document.
    // Another listener would wait for the session status to change to 'active' to navigate to the play screen.
    useEffect(() => {
        const interval = setInterval(() => {
            setPlayers(prev => {
                if (prev.length < mockIncomingPlayers.length) {
                    return [...prev, mockIncomingPlayers[prev.length]];
                }
                clearInterval(interval);
                return prev;
            });
        }, 1500);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <Card className="text-center">
                <CardHeader>
                    <CardTitle className="text-4xl font-bold">You're in!</CardTitle>
                    <CardDescription className="text-lg flex items-center justify-center gap-2">
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Waiting for the host to start the quiz...
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="font-bold text-primary text-xl">Quiz starting soon!</p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center">
                        <Users className="mr-2" />
                        Participants ({players.length})
                    </CardTitle>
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
                            <Loader2 className="h-8 w-8 mx-auto animate-spin" />
                            <p className="mt-2">Waiting for players...</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
