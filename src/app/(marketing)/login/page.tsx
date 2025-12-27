'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from '@/components/logo';
import { useAuth } from '@/lib/auth';
import { Chrome, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function LoginPage() {
  const { login, loading } = useAuth();
  const [isTeacher, setIsTeacher] = useState(true);

  const handleLogin = async () => {
    await login(isTeacher ? 'teacher' : 'student');
  };

  const isButtonDisabled = loading;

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
            <div className="grid grid-cols-2 gap-2">
                <Button variant={isTeacher ? 'default' : 'outline'} onClick={() => setIsTeacher(true)} disabled={isButtonDisabled}>I'm a Teacher</Button>
                <Button variant={!isTeacher ? 'default' : 'outline'} onClick={() => setIsTeacher(false)} disabled={isButtonDisabled}>I'm a Student</Button>
            </div>

            <Button className="w-full bg-[#4285F4] hover:bg-[#4285F4]/90 text-white" onClick={handleLogin} disabled={isButtonDisabled}>
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Chrome className="mr-2 h-4 w-4" />
              )}
              {loading ? 'Signing in...' : `Sign in with Google`}
            </Button>
             <p className="text-xs text-muted-foreground text-center">
               By continuing, you agree to our Terms of Service.
            </p>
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
