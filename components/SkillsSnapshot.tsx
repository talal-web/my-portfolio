"use client";

import { useEffect, useRef, useState } from "react";
import {
  Atom,
  Triangle,
  FileCode2,
  FileCode,
  Paintbrush,
  Code2,
  Palette,
  Server,
  Route,
  Network,
  KeyRound,
  ShieldCheck,
  Blocks,
  Database,
  Component,
  Table2,
  Boxes,
  RefreshCw,
  ArrowLeftRight,
  ClipboardList,
  CheckCircle2,
  GitBranch,
  Github,
  Send,
  Rocket,
  Cloud,
  Image as ImageIcon,
  Package,
  Terminal,
  Brain,
  Cpu,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { coreStack, skillCategories } from "@/data/skills";

// Maps the string keys stored in data/skills.ts to actual Lucide components
const iconMap: Record<string, LucideIcon> = {
  Atom,
  Triangle,
  FileCode2,
  FileCode,
  Paintbrush,
  Code2,
  Palette,
  Server,
  Route,
  Network,
  KeyRound,
  ShieldCheck,
  Blocks,
  Database,
  Component,
  Table2,
  Boxes,
  RefreshCw,
  ArrowLeftRight,
  ClipboardList,
  CheckCircle2,
  GitBranch,
  Github,
  Send,
  Rocket,
  Cloud,
  Image: ImageIcon,
  Package,
  Terminal,
  Brain,
  Cpu,
  Sparkles,
  Wrench,
};

function proficiencyLabel(level: number) {
  if (level >= 85) return "Advanced";
  if (level >= 70) return "Proficient";
  return "Familiar";
}

export default function SkillsSnapshot({
  headingLevel = "h2",
}: {
  headingLevel?: "h1" | "h2";
}) {
  const Heading = headingLevel;
  const [activeCategory, setActiveCategory] = useState(skillCategories[0].key);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Animate proficiency bars once the section scrolls into view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const category = skillCategories.find((c) => c.key === activeCategory)!;

  return (
    <section ref={sectionRef} className="py-16 px-6 bg-background text-body">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <Heading className="text-3xl sm:text-4xl font-bold text-heading">
            Skills &amp; Expertise
          </Heading>
          <p className="mt-3 text-muted max-w-2xl mx-auto">
            A snapshot of the technologies and tools I use to design, build, and
            ship modern web applications.
          </p>
        </div>

        {/* Core stack highlight */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary mr-1">
            Core Stack
          </span>
          {coreStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-linear-to-r from-primary/10 to-secondary/10 border border-primary/20 text-heading text-xs font-medium px-3 py-1"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Category tabs — horizontally scrollable on mobile */}
        <div className="mb-10 -mx-6 px-6 overflow-x-auto no-scrollbar">
          <div className="flex gap-2 w-max mx-auto sm:w-full sm:flex-wrap sm:justify-center">
            {skillCategories.map((cat) => {
              const TabIcon = iconMap[cat.icon];
              const active = cat.key === activeCategory;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setActiveCategory(cat.key)}
                  className={`flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium border transition-all duration-200 ${
                    active
                      ? "bg-primary text-white border-primary shadow-sm"
                      : "bg-card text-body border-border hover:border-primary hover:text-primary"
                  }`}
                >
                  <TabIcon className="h-4 w-4" />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skill cards */}
        <div
          key={category.key}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 transition-opacity duration-300"
        >
          {category.skills.map((skill) => {
            const SkillIcon = iconMap[skill.icon];
            return (
              <div
                key={skill.name}
                className="group bg-card border border-border rounded-2xl p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary/30"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-primary/10 to-secondary/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:text-secondary">
                    <SkillIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-heading">{skill.name}</h3>
                    <p className="text-sm text-muted leading-snug">
                      {skill.description}
                    </p>
                  </div>
                </div>

                {/* Proficiency indicator */}
                <div className="mt-4">
                  <div className="flex items-center justify-between mb-1.5 text-xs">
                    <span className="font-medium text-body">
                      {proficiencyLabel(skill.level)}
                    </span>
                    <span className="text-muted">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-border overflow-hidden">
                    <div
                      className="h-full rounded-full bg-linear-to-r from-primary to-accent transition-[width] duration-1000 ease-out"
                      style={{ width: inView ? `${skill.level}%` : "0%" }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
