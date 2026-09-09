"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Github, Linkedin, Mail, Sparkles } from "lucide-react";

const technologies = ["React", "Next.js", "TypeScript", "Node.js"];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-background text-body">
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div
          className="absolute inset-0 opacity-[0.3]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(148,163,184,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.1) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />

        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
      </div>

      {/* Main container */}
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-350 items-center px-6 py-16 sm:px-10 sm:py-20 lg:px-16 xl:px-20">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 xl:gap-24">
          {/* ================= TEXT ================= */}
          <div className="text-center lg:text-left">
            {/* Availability */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-200 bg-white/90 px-3.5 py-2 text-xs font-semibold text-green-700 shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-50 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
              </span>
              Available for freelance work
            </div>

            {/* Role */}
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Full-Stack Developer
            </p>

            {/* Heading */}
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-heading sm:text-5xl md:text-6xl xl:text-7xl">
              Hi, I&apos;m{" "}
              <span className="bg-linear-to-r from-primary via-secondary to-cyan-500 bg-clip-text text-transparent">
                Talal Malik
              </span>
              <span className="mt-3 block text-heading">
                I build things for the web.
              </span>
            </h1>

            {/* Description */}
            <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-muted sm:text-lg lg:mx-0">
              I build modern, scalable web applications and digital experiences
              using{" "}
              <span className="font-semibold text-heading">
                React, Next.js, Node.js, and TypeScript
              </span>
              .
            </p>

            {/* CTA */}
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Link
                href="/projects"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-xl hover:shadow-primary/25 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:ring-offset-2"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-semibold text-body shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
              >
                <Mail className="h-4 w-4" />
                Let&apos;s Talk
              </Link>
            </div>

            {/* Social links */}
            <div className="mt-8 flex items-center justify-center gap-4 lg:justify-start">
              <span className="text-xs font-medium uppercase tracking-wider text-muted">
                Find me on
              </span>

              <div className="h-px w-8 bg-border" />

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

            {/* Tech stack */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              {technologies.map((technology, index) => (
                <div
                  key={technology}
                  className="inline-flex items-center gap-2 rounded-lg border border-border/80 bg-card/80 px-3 py-2 text-xs font-medium text-muted shadow-sm backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-primary/20 hover:text-heading"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      index === 0
                        ? "bg-primary"
                        : index === 1
                          ? "bg-secondary"
                          : index === 2
                            ? "bg-cyan-500"
                            : "bg-emerald-500"
                    }`}
                  />

                  {technology}
                </div>
              ))}
            </div>
          </div>

          {/* ================= IMAGE ================= */}
          <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
            {/* Glow */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 -z-10 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-3xl"
            />

            {/* Outer border */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-4xl border border-primary/10"
            />

            {/* Image */}
            <div className="group relative aspect-4/5 overflow-hidden rounded-4xl border border-white bg-white p-2 shadow-2xl shadow-slate-900/10">
              <div className="relative h-full w-full overflow-hidden rounded-3xl bg-slate-100">
                <Image
                  src="/profile.jpg"
                  alt="Talal Malik - Full-Stack Web Developer"
                  fill
                  priority
                  sizes="(max-width: 1024px) 70vw, 400px"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />

                <div className="absolute inset-0 bg-linear-to-t from-slate-950/30 via-transparent to-transparent" />
              </div>

              {/* Floating card */}
              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl border border-white/60 bg-white/90 p-3 shadow-lg backdrop-blur-md">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Sparkles className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-xs font-medium text-muted">Focused on</p>

                  <p className="text-sm font-bold text-heading">
                    Modern Web Solutions
                  </p>
                </div>
              </div>
            </div>

            {/* Floating tech card */}
            <div className="absolute -left-4 top-8 hidden items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-lg sm:flex lg:-left-8">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-primary">
                <span className="text-sm font-bold">&lt;/&gt;</span>
              </div>

              <div>
                <p className="text-xs text-muted">Building with</p>

                <p className="text-sm font-bold text-heading">Modern Stack</p>
              </div>
            </div>

            {/* Accent dot */}
            <div
              aria-hidden="true"
              className="absolute -right-3 top-1/3 h-5 w-5 rounded-full border-4 border-background bg-primary shadow-lg sm:-right-5"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
