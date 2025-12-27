import { BrainCircuit } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 text-xl font-bold font-headline text-foreground transition-opacity hover:opacity-80", className)}>
      <div className="p-2 bg-primary rounded-lg">
        <BrainCircuit className="h-6 w-6 text-primary-foreground" />
      </div>
      <span>PeerQuiz AI</span>
    </Link>
  );
}
