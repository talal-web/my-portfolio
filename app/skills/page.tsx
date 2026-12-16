import type { Metadata } from "next";
import SkillsSnapshot from "@/components/SkillsSnapshot";

export const metadata: Metadata = {
  title: "Skills & Tech Stack | Talal Malik",
  description:
    "The technologies Talal Malik uses to build full-stack web apps: React, Next.js, TypeScript, Node.js, Express and MongoDB, plus tooling and deployment.",
  alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
  return <SkillsSnapshot headingLevel="h1" />;
}
