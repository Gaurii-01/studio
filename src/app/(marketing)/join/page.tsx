'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/logo';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Smile } from 'lucide-react';

const EMOJIS = ['🧑‍💻', '🧑‍🚀', '🕵️‍♂️', '🎨', '🎸', '🤔', '👩‍🏫', '🧑‍🎓', '🦸‍♀️', '🦸‍♂️', '🧑‍🔬', '🧑‍🎨', '🧑‍🚒', '🧑‍✈️', '🧑‍⚖️'];

export default function JoinPage() {
    const router = useRouter();
    const [selectedEmoji, setSelectedEmoji] = useState('🤔');
    const [popoverOpen, setPopoverOpen] = useState(false);

    const handleJoin = (e: React.FormEvent) => {
        e.preventDefault();
        const form = e.target as HTMLFormElement;
        const pin = (form.elements.namedItem('room-code') as HTMLInputElement).value;
        const displayName = (form.elements.namedItem('display-name') as HTMLInputElement).value;
        
        if (pin && displayName) {
            // In a real app, this would be passed to the session
            console.log(`Joining with name: ${displayName} and emoji: ${selectedEmoji}`);
            router.push(`/room/${pin}/waiting`);
        }
    }

  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 h-16 flex items-center">
        <Logo />
      </header>
      <main className="flex-1 flex items-center justify-center">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Join a Quiz!</CardTitle>
            <CardDescription>Enter the room code and your name to get started.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleJoin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="room-code">Room Code</Label>
                <Input id="room-code" name="room-code" placeholder="e.g., 123456" className="text-center text-lg tracking-widest" maxLength={6} required suppressHydrationWarning />
              </div>
              <div className="space-y-2">
                <Label htmlFor="display-name">Display Name & Avatar</Label>
                <div className="flex items-center gap-2">
                    <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
                        <PopoverTrigger asChild>
                            <Button variant="outline" size="icon" className="text-2xl w-12 h-12" suppressHydrationWarning>
                                {selectedEmoji}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-2">
                            <div className="grid grid-cols-5 gap-2">
                                {EMOJIS.map(emoji => (
                                    <Button
                                        key={emoji}
                                        variant="ghost"
                                        size="icon"
                                        className="text-2xl"
                                        onClick={() => {
                                            setSelectedEmoji(emoji);
                                            setPopoverOpen(false);
                                        }}
                                    >
                                        {emoji}
                                    </Button>
                                ))}
                            </div>
                        </PopoverContent>
                    </Popover>
                    <Input id="display-name" name="display-name" placeholder="Your Name" required suppressHydrationWarning />
                </div>
              </div>
              <Button type="submit" className="w-full bg-brand-accent hover:bg-brand-accent/90 text-accent-foreground text-lg py-6" suppressHydrationWarning>
                Join Quiz
              </Button>
              <div className="text-center">
                 <Button variant="link" asChild>
                    <Link href="/">Back to Home</Link>
                </Button>
            </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
