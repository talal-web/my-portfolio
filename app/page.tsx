import Hero from "@/components/Hero";
import SkillsSnapshot from "@/components/SkillsSnapshot";
import FeaturedProjects from "@/components/FeaturedProjects";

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
