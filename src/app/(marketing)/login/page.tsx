'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from '@/components/logo';
import { useAuth } from '@/lib/auth';
import { Chrome } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const { login } = useAuth();

  return (
    <div className="flex-grow flex items-center justify-center bg-grid-pattern">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background"></div>
      <Card className="w-full max-w-sm z-10 shadow-2xl">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Logo />
          </div>
          <CardTitle>Welcome to PeerQuiz AI</CardTitle>
          <CardDescription>Sign in to create or join a quiz</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Button className="w-full bg-[#4285F4] hover:bg-[#4285F4]/90 text-white" onClick={() => login('teacher')}>
              <Chrome className="mr-2 h-4 w-4" />
              Sign in with Google
            </Button>
             <p className="text-xs text-muted-foreground text-center">
               By continuing, you agree to our Terms of Service.
            </p>
            <div className="text-center mt-4">
                 <p className="text-sm text-muted-foreground">This is a mock login for demonstration.</p>
                 <div className="flex gap-2 justify-center mt-2">
                    <Button variant="link" size="sm" onClick={() => login('teacher')}>Login as Teacher</Button>
                    <Button variant="link" size="sm" onClick={() => login('student')}>Login as Student</Button>
                 </div>
            </div>
            <div className="text-center mt-4">
                <Button variant="link" asChild>
                    <Link href="/">Back to Home</Link>
                </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
