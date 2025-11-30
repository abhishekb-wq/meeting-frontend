import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-3.5rem)] py-12 text-center">
      <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-4">
        Master Your Meetings
      </h1>
      <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
        Streamline your meeting workflow with automated agendas, prerequisites tracking, and actionable outcomes.
      </p>
      <div className="flex gap-4">
        <Button asChild size="lg">
          <Link href="/dashboard">Go to Dashboard</Link>
        </Button>
        <Button variant="outline" size="lg" asChild>
          <Link href="https://github.com/your-repo" target="_blank">
            View on GitHub
          </Link>
        </Button>
      </div>
    </div>
  );
}
