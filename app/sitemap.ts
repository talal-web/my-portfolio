import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

const base = "https://talalmalik.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/skills", "/projects", "/contact"].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));
  const projectPages = projects.map((p) => ({
    url: `${base}/projects/${p.slug}`,
    lastModified: new Date(),
  }));
  return [...pages, ...projectPages];
}
