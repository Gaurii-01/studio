'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/logo';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function JoinPage() {
    const router = useRouter();

    const handleJoin = (e: React.FormEvent) => {
        e.preventDefault();
        const form = e.target as HTMLFormElement;
        const pin = (form.elements.namedItem('room-code') as HTMLInputElement).value;
        if (pin) {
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
                <Label htmlFor="display-name">Display Name</Label>
                <Input id="display-name" name="display-name" placeholder="Your Name" required suppressHydrationWarning />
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
