import Link from "next/link";
import { Shield, Mic, MessageSquare, Scale, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="px-4 lg:px-6 h-14 flex items-center border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <Link className="flex items-center justify-center gap-2" href="#">
          <Shield className="h-6 w-6 text-primary" />
          <span className="font-bold text-xl tracking-tight">JusticeLine</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="#">
            Worker Rights
          </Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="#">
            For Unions
          </Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="#">
            About
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background z-[-1]" />
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70">
                  Your Voice. Your Rights. <br />
                  <span className="text-primary">Justice Delivered.</span>
                </h1>
                <p className="mx-auto max-w-[700px] text-gray-400 md:text-xl">
                  An AI-powered platform turning worker stories into actionable legal complaints.
                  No lawyers. No fees. Just speak.
                </p>
              </div>
              <div className="space-x-4 pt-4">
                <Link
                  className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-transform hover:scale-105 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                  href="/intake"
                >
                  Start Case
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  className="inline-flex h-12 items-center justify-center rounded-md border border-input bg-background/50 backdrop-blur-sm px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                  href="#"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              <div className="flex flex-col items-start space-y-4 p-6 bg-card rounded-lg border border-border/50 shadow-sm">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Mic className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold">Voice-First Intake</h3>
                <p className="text-muted-foreground">
                  Don't like forms? Just speak. Our AI listens to your story in your language and extracts the facts.
                </p>
              </div>
              <div className="flex flex-col items-start space-y-4 p-6 bg-card rounded-lg border border-border/50 shadow-sm">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Scale className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold">Automatic Legal Translation</h3>
                <p className="text-muted-foreground">
                  We translate "my boss didn't pay me" into legal statutes like FLSA Section 207 violations automatically.
                </p>
              </div>
              <div className="flex flex-col items-start space-y-4 p-6 bg-card rounded-lg border border-border/50 shadow-sm">
                <div className="p-3 bg-primary/10 rounded-full">
                  <MessageSquare className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold">Collective Action</h3>
                <p className="text-muted-foreground">
                  We spot patterns. If 5 workers from the same site complain, we alert unions and worker centers immediately.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full py-6 border-t border-border/40">
        <div className="container px-4 md:px-6 mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">© 2026 JusticeLine. Working for Workers.</p>
          <nav className="flex gap-4 sm:gap-6">
            <Link className="text-xs hover:underline underline-offset-4 text-muted-foreground" href="#">
              Privacy
            </Link>
            <Link className="text-xs hover:underline underline-offset-4 text-muted-foreground" href="#">
              Terms
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
