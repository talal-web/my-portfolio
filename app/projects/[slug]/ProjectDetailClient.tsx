"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { Project } from "@/data/projects";

type Props = {
  project: Project;
};

export default function ProjectDetailClient({ project }: Props) {
  const [currentImage, setCurrentImage] = useState(0);
  const total = project.images.length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setCurrentImage((i) => (i + 1) % total);
      if (e.key === "ArrowLeft") setCurrentImage((i) => (i - 1 + total) % total);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [total]);

  const nextSlide = () => setCurrentImage((i) => (i + 1) % total);
  const prevSlide = () => setCurrentImage((i) => (i - 1 + total) % total);

  return (
    <div className="min-h-screen bg-background text-body p-10 max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold mb-4 text-heading">{project.name}</h1>

      <div className="relative w-full aspect-video sm:aspect-4/3 md:aspect-video mb-8 rounded-xl overflow-hidden border border-border">
        <Image
          src={project.images[currentImage]}
          alt={`${project.name} screenshot ${currentImage + 1} of ${total}`}
          fill
          className="object-contain transition-transform duration-500"
        />
        <button
          type="button"
          aria-label="Previous image"
          onClick={prevSlide}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-heading/60 text-white px-3 py-2 rounded-full hover:bg-heading/80"
        >
          ←
        </button>
        <button
          type="button"
          aria-label="Next image"
          onClick={nextSlide}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-heading/60 text-white px-3 py-2 rounded-full hover:bg-heading/80"
        >
          →
        </button>
      </div>

      <p className="text-body mb-6">{project.longDescription}</p>

      <h2 className="text-xl font-semibold mb-2 text-heading">
        Technologies Used
      </h2>
      <ul className="list-disc ml-6 text-muted mb-6">
        {project.tech.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap gap-3">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary-hover transition-all"
          >
            Live Demo
          </a>
        )}
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={
            project.liveUrl
              ? "inline-block px-6 py-3 border border-border bg-card text-body rounded-xl hover:border-primary hover:text-primary transition-all"
              : "inline-block px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary-hover transition-all"
          }
        >
          View on GitHub
        </a>
      </div>
    </div>
  );
}
