import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Edit, Sparkles, FileUp, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const creationOptions = [
  {
    title: "Create Manually",
    description: "Build a quiz question by question for full control.",
    href: "/teacher/create/manual",
    icon: Edit,
    color: "text-primary"
  },
  {
    title: "Generate with AI",
    description: "Provide a topic and let our AI create a quiz for you.",
    href: "/teacher/create/ai",
    icon: Sparkles,
    color: "text-brand-accent"
  },
  {
    title: "Upload PDF",
    description: "Extract questions automatically from a PDF document.",
    href: "/teacher/create/pdf",
    icon: FileUp,
    color: "text-brand-secondary"
  }
];

export default function CreateQuizPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold font-headline">How would you like to create your quiz?</h1>
        <p className="text-muted-foreground mt-2">Choose one of the options below to get started.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {creationOptions.map((option) => (
          <Link href={option.href} key={option.title} className="block hover:no-underline">
            <Card className="h-full flex flex-col justify-between text-center group hover:border-primary hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <CardHeader className="items-center">
                <div className={`p-4 bg-accent rounded-full ${option.color} transition-colors group-hover:bg-primary group-hover:text-primary-foreground`}>
                   <option.icon className="h-8 w-8" />
                </div>
                <CardTitle className="mt-4">{option.title}</CardTitle>
                <CardDescription>{option.description}</CardDescription>
              </CardHeader>
              <CardDescription className="p-4 flex justify-center items-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                Select <ArrowRight className="ml-2 h-4 w-4" />
              </CardDescription>
            </Card>
          </Link>
        ))}
      </div>
       <div className="text-center">
         <Button variant="link" asChild>
           <Link href="/teacher/dashboard">Back to Dashboard</Link>
         </Button>
       </div>
    </div>
  );
}