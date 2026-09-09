import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";

export default function ContactHero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-card">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-secondary/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 py-6">
        {/* Back */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-heading"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        {/* Hero */}
        <div className="mx-auto max-w-3xl py-16 text-center sm:py-20">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-semibold text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Let&apos;s connect
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-heading sm:text-5xl lg:text-6xl">
            Let&apos;s build something{" "}
            <span className="text-primary">great together.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            Have a project, business idea, or opportunity in mind? Choose the
            platform that works best for you and let&apos;s start a
            conversation.
          </p>
        </div>
      </div>
    </section>
  );
}
