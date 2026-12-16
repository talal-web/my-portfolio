import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { projects } from "@/data/projects";

const technologies = [
  { name: "React", dot: "bg-primary" },
  { name: "Next.js", dot: "bg-heading" },
  { name: "TypeScript", dot: "bg-secondary" },
  { name: "Node.js", dot: "bg-emerald-500" },
  { name: "MongoDB", dot: "bg-cyan-500" },
];

export default function Hero() {
  const featured = projects[0];

  return (
    <section className="relative isolate overflow-hidden bg-background text-body">
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 -top-40 h-120 w-180 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.12) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage:
              "radial-gradient(ellipse at 50% 30%, #000 20%, transparent 70%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 50% 30%, #000 20%, transparent 70%)",
          }}
        />
      </div>

      <div className="mx-auto max-w-5xl px-6 pb-20 pt-12 text-center sm:pt-16">
        {/* Avatar */}
        <div className="relative mx-auto mb-6 h-32 w-32 overflow-hidden rounded-full border-4 border-white shadow-xl shadow-primary/25 ring-2 ring-primary">
          <Image
            src="/profile.jpg"
            alt="Talal Malik - Full-Stack Web Developer"
            fill
            priority
            sizes="128px"
            className="object-cover object-center"
          />
        </div>

        {/* Availability */}
        <div className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-white/90 px-3.5 py-2 text-xs font-semibold text-green-700 shadow-sm">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-50 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
          </span>
          Available for new projects
        </div>

        {/* Heading */}
        <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-heading sm:text-5xl md:text-6xl lg:text-7xl">
          <span className="sr-only">Talal Malik, Full-Stack Developer: </span>
          I build full-stack web apps that{" "}
          <span className="bg-linear-to-r from-primary via-secondary to-cyan-500 bg-clip-text text-transparent">
            run real businesses.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg">
          <span className="font-semibold text-heading">Talal Malik</span> —
          Full-Stack Developer. Next.js, Node.js, TypeScript and MongoDB,
          delivered end to end.
        </p>

        {/* CTA */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/projects"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-xl hover:shadow-primary/25 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:ring-offset-2"
          >
            See my work
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-semibold text-body shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
          >
            <Mail className="h-4 w-4" />
            Contact me
          </Link>

          <a
            href="/Talal-Malik-CV.pdf"
            download="Talal-Malik-CV.pdf"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-semibold text-body shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
          >
            <Download className="h-4 w-4" />
            Download CV
          </a>
        </div>

        {/* Tech chips + socials */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {technologies.map((t) => (
            <span
              key={t.name}
              className="inline-flex items-center gap-2 rounded-lg border border-border/80 bg-card/80 px-3 py-2 text-xs font-semibold text-body shadow-sm"
            >
              <span className={`h-1.5 w-1.5 rounded-full ${t.dot}`} />
              {t.name}
            </span>
          ))}

          <span aria-hidden="true" className="mx-2 hidden h-6 w-px bg-border sm:block" />

          <a
            href="https://github.com/talal-web"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-lg border border-border bg-card p-2.5 text-muted transition-all hover:border-heading hover:text-heading hover:shadow-sm"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/talal-malik-522406373"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-lg border border-border bg-card p-2.5 text-muted transition-all hover:border-primary/30 hover:text-primary hover:shadow-sm"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>

        {/* Featured project */}
        <Link
          href={`/projects/${featured.slug}`}
          className="group mx-auto mt-14 grid max-w-4xl overflow-hidden rounded-3xl border border-border bg-card text-left shadow-xl shadow-slate-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10 md:grid-cols-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
        >
          <div className="relative h-56 bg-slate-100 sm:h-64 md:h-full md:min-h-72">
            <Image
              src={featured.thumbnail}
              alt={`${featured.name} preview`}
              fill
              sizes="(max-width: 768px) 100vw, 448px"
              className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
            />
          </div>

          <div className="flex flex-col justify-center gap-3 p-6 sm:p-8">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
              Featured project
            </span>
            <h2 className="text-2xl font-bold text-heading">{featured.name}</h2>
            <p className="text-sm leading-6 text-muted">
              {featured.description}
            </p>
            <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
              Read more
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
