import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, BarChart, History, ArrowRight } from "lucide-react";
import Link from "next/link";

const actionCards = [
    {
        title: "Create New Quiz",
        description: "Design a quiz from scratch, use AI, or upload a PDF.",
        href: "/teacher/create",
        icon: PlusCircle,
        color: "text-primary"
    },
    {
        title: "Recent Quizzes",
        description: "View and manage your previously created quizzes.",
        href: "/teacher/quizzes",
        icon: History,
        color: "text-brand-secondary"
    },
    {
        title: "Analytics",
        description: "Review student performance and session results.",
        href: "/teacher/analytics",
        icon: BarChart,
        color: "text-brand-accent"
    }
];

export default function TeacherDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Teacher Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! What would you like to do today?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {actionCards.map((card) => (
          <Card key={card.title} className="flex flex-col hover:shadow-lg transition-shadow">
            <CardHeader className="flex-row items-center gap-4">
              <card.icon className={`w-10 h-10 ${card.color}`} />
              <div>
                <CardTitle>{card.title}</CardTitle>
                <CardDescription>{card.description}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex-grow flex items-end justify-end">
              <Button asChild variant="ghost" className="text-primary hover:text-primary">
                <Link href={card.href}>
                  Go <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

       <div>
        <h2 className="text-2xl font-bold font-headline mb-4">Active Sessions</h2>
        <Card>
            <CardContent className="pt-6">
                <p className="text-muted-foreground text-center">No active quiz sessions at the moment.</p>
                {/* When sessions are active, they will be listed here */}
            </CardContent>
        </Card>
       </div>
    </div>
  );
}