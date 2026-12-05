import type { MetadataRoute } from "next";
import { abs as absoluteUrl } from "@/config/seo";
import { getPosts, getProjects } from "@/services/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, posts] = await Promise.all([getProjects(), getPosts()]);
  const staticRoutes = ["/", "/about", "/services", "/projects", "/journal", "/contact"].map((p) => ({
    url: absoluteUrl(p), changeFrequency: "monthly" as const, priority: p === "/" ? 1 : 0.8,
  }));
  return [
    ...staticRoutes,
    ...projects.map((p) => ({ url: absoluteUrl(`/projects/${p.slug}`), changeFrequency: "yearly" as const, priority: 0.7 })),
    ...posts.map((p) => ({ url: absoluteUrl(`/journal/${p.slug}`), lastModified: new Date(p.date), changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
