import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4">
        <div className="text-lg font-semibold tracking-tight">
          MyBrand
        </div>

        {/* Right corner toggle */}
        <ModeToggle />
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 pt-32">
        <h1 className="text-5xl font-bold tracking-tight max-w-3xl">
          Build stunning websites with modern UI & motion
        </h1>

        <p className="mt-6 text-lg text-muted-foreground max-w-xl">
          A clean Next.js + Tailwind + shadcn starter focused on
          performance, design systems, and beautiful animations.
        </p>

        <div className="mt-10 flex gap-4">
          <Button size="lg">Get Started</Button>
          <Button size="lg" variant="outline">
            View Docs
          </Button>
        </div>
      </section>
    </main>
  );
}
