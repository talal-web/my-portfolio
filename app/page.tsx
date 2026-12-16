import type { Metadata } from "next";
import Hero from "@/components/Hero";
import SkillsSnapshot from "@/components/SkillsSnapshot";
import FeaturedProjects from "@/components/FeaturedProjects";

export const metadata: Metadata = {
  title: "Talal Malik | Full Stack Developer (Next.js, React, Node.js)",
  description:
    "Talal Malik is a full-stack developer building management systems and web apps with Next.js, React, TypeScript, Node.js and MongoDB. View projects and get in touch.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="overflow-hidden bg-background">
      <Hero />

      <section id="skills">
        <SkillsSnapshot />
      </section>

      <section id="projects">
        <FeaturedProjects />
      </section>
    </main>
  );
}
