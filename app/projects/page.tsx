import type { Metadata } from "next";
import FeaturedProjects from "@/components/FeaturedProjects";

export const metadata: Metadata = {
  title: "Projects | Talal Malik",
  description:
    "Full-stack and frontend projects by Talal Malik: a security workforce management system, a college management system, an e-commerce frontend and a hotel website.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <FeaturedProjects
      title="All Projects"
      showViewAllLink={false}
      headingLevel="h1"
    />
  );
}
