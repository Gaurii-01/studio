'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/lib/auth';
import { setUserRoleAction } from '@/lib/actions';
import { GraduationCap, Briefcase } from 'lucide-react';
import { useTransition } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function RoleSelectPage() {
  const { setUserRole } = useAuth();
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleRoleSelect = async (role: 'teacher' | 'student') => {
    startTransition(async () => {
      try {
        await setUserRole(role);
        await setUserRoleAction(role);
      } catch (error) {
        toast({
            variant: "destructive",
            title: "Could not set role",
            description: "Please try again.",
        })
      }
    });
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-10rem)]">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
          <CardTitle>One last step!</CardTitle>
          <CardDescription>To personalize your experience, please tell us who you are.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button
              variant="outline"
              className="h-32 flex-col gap-2 text-lg"
              onClick={() => handleRoleSelect('teacher')}
              disabled={isPending}
            >
              <Briefcase className="h-8 w-8" />
              I'm a Teacher
            </Button>
            <Button
              variant="outline"
              className="h-32 flex-col gap-2 text-lg"
              onClick={() => handleRoleSelect('student')}
              disabled={isPending}
            >
              <GraduationCap className="h-8 w-8" />
              I'm a Student
            </Button>
          </div>
          {isPending && <p className="text-center text-muted-foreground mt-4">Setting up your account...</p>}
        </CardContent>
      </Card>
    </div>
  );
}
