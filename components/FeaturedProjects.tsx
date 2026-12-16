"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github, Sparkles } from "lucide-react";
import { projects } from "@/data/projects";

const FILTERS = ["All", "Full Stack", "Frontend", "AI", "Tools"] as const;
type Filter = (typeof FILTERS)[number];

type Project = (typeof projects)[number];

type Props = {
  title?: string;
  showViewAllLink?: boolean;
  headingLevel?: "h1" | "h2";
};

export default function FeaturedProjects({
  title = "Featured Projects",
  showViewAllLink = true,
  headingLevel = "h2",
}: Props) {
  const Heading = headingLevel;
  const [activeFilter, setActiveFilter] = useState<Filter>("All");

  const filtered = useMemo(
    () =>
      activeFilter === "All"
        ? projects
        : projects.filter((p) => p.category === activeFilter),
    [activeFilter],
  );

  const [featured, ...rest] = filtered;

  return (
    <section className="relative py-20 px-6 bg-background text-body overflow-hidden">
      {/* Layered background accents */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 right-0 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute top-1/2 -left-24 h-72 w-72 rounded-full bg-secondary/5 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Portfolio
            </div>
            <Heading className="text-3xl sm:text-4xl font-bold text-heading">
              {title}
            </Heading>
            <p className="mt-3 max-w-xl text-muted">
              A selection of projects showcasing full-stack systems, frontend
              craft, and real-world product thinking.
            </p>
          </div>

          {showViewAllLink && (
            <Link
              href="/projects"
              className="group inline-flex w-fit items-center gap-2 rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold text-body transition-colors hover:border-primary hover:text-primary motion-reduce:transition-none"
            >
              View All Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
            </Link>
          )}
        </div>

        {/* Filter tabs */}
        <div className="mb-10 -mx-6 px-6 overflow-x-auto no-scrollbar">
          <div className="flex w-max gap-2 sm:w-full sm:flex-wrap">
            {FILTERS.map((filter) => {
              const active = filter === activeFilter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 motion-reduce:transition-none ${
                    active
                      ? "border-primary bg-primary text-white shadow-sm"
                      : "border-border bg-card text-body hover:border-primary hover:text-primary"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-card py-16 text-center text-muted">
            No projects in this category yet.
          </div>
        ) : (
          <div key={activeFilter} className="animate-fade-in-up space-y-8">
            {/* Large asymmetric featured project */}
            <FeaturedCard project={featured} />

            {/* Remaining projects */}
            {rest.length > 0 && (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

function FeaturedCard({ project }: { project: Project }) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {/* Subtle gradient glow on hover */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-primary/0 via-transparent to-secondary/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:from-primary/5 group-hover:to-secondary/5 motion-reduce:transition-none" />

      <div className="grid lg:grid-cols-2">
        {/* Image */}
        <div className="relative h-64 sm:h-80 lg:h-full overflow-hidden bg-slate-100">
          <Image
            src={project.thumbnail}
            alt={project.name}
            fill
            priority
            className="object-contain p-2 transition-transform duration-700 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />

          <span className="absolute left-4 top-4 rounded-full bg-heading/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            Featured
          </span>
        </div>

        {/* Content */}
        <div className="relative flex flex-col justify-center p-6 sm:p-8 lg:p-10">
          <span className="mb-3 inline-flex w-fit items-center rounded-full bg-secondary/10 px-3 py-1 text-xs font-semibold text-secondary">
            {project.category}
          </span>

          <h3 className="text-2xl sm:text-3xl font-bold text-heading">
            {project.name}
          </h3>

          <p className="mt-3 text-body">{project.description}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted"
              >
                {tech.trim()}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={`/projects/${project.slug}`}
              aria-label={`View case study of ${project.name}`}
              className="group/btn inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover motion-reduce:transition-none"
            >
              Case Study
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 motion-reduce:transition-none" />
            </Link>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub repository of ${project.name}`}
              className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-2.5 text-sm font-semibold text-body transition-colors hover:border-primary hover:text-primary motion-reduce:transition-none"
            >
              GitHub <Github className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {/* Image */}
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={project.thumbnail}
          alt={project.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <span className="absolute left-3 top-3 rounded-full bg-heading/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
          {project.category}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-heading">{project.name}</h3>

        <p className="mt-2 flex-1 text-sm text-body">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-muted"
            >
              {tech.trim()}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-4">
          <Link
            href={`/projects/${project.slug}`}
            aria-label={`View case study of ${project.name}`}
            className="group/btn inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-hover motion-reduce:transition-none"
          >
            Case Study
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1 motion-reduce:transition-none" />
          </Link>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`GitHub repository of ${project.name}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-primary motion-reduce:transition-none"
          >
            GitHub <Github className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
