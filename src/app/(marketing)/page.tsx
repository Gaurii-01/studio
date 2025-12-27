import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background w-full">
      <header className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Logo />
        <nav className="flex items-center gap-4">
           <Button asChild variant="ghost" className="text-foreground/80 hover:text-foreground">
            <Link href="/login">
              Teacher Login
            </Link>
          </Button>
          <Button asChild className="bg-brand-secondary hover:bg-brand-secondary/90 text-secondary-foreground rounded-full px-6 shadow-lg transition-transform hover:scale-105">
            <Link href="/join">
              Join as Student
            </Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1 flex items-center justify-center">
        <div className="text-center px-4 relative">
            <div 
              className="absolute -top-20 -left-20 w-72 h-72 bg-primary/10 rounded-full filter blur-3xl opacity-50 animate-blob"
              style={{ animationDelay: '0s' }}
            ></div>
            <div 
              className="absolute -bottom-20 -right-20 w-72 h-72 bg-brand-accent/10 rounded-full filter blur-3xl opacity-50 animate-blob"
              style={{ animationDelay: '2s' }}
            ></div>
            <div 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-secondary/10 rounded-full filter blur-3xl opacity-50 animate-blob"
              style={{ animationDelay: '4s' }}
            ></div>

          <div className="relative z-10">
            <h1 className="text-5xl md:text-7xl font-bold font-headline bg-gradient-to-r from-primary via-brand-secondary to-brand-accent text-transparent bg-clip-text">
              PeerQuiz AI
            </h1>
            <p className="mt-4 text-lg md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Create. Play. Learn Together.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg py-7 px-8 bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 transition-all duration-300 transform hover:scale-105">
                <Link href="/login">Host a Quiz</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg py-7 px-8 border-2 border-input hover:bg-accent hover:border-primary/50 transition-all duration-300 transform hover:scale-105">
                <Link href="/join">Join a Quiz</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <footer className="text-center p-6 text-muted-foreground text-sm">
        © {new Date().getFullYear()} PeerQuiz AI. All rights reserved.
      </footer>
    </div>
  );
}
