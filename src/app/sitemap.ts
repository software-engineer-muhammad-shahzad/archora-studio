import type { MetadataRoute } from "next";
import { getPosts, getProjects } from "@/services/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.thefinearch.com";
  const [projects, posts] = await Promise.all([getProjects(), getPosts()]);
  const staticRoutes = ["/", "/about", "/services", "/projects", "/journal", "/contact"].map((p) => ({
    url: `${baseUrl}${p}`, changeFrequency: "monthly" as const, priority: p === "/" ? 1 : 0.8,
  }));
  return [
    ...staticRoutes,
    ...projects.map((p) => ({ url: `${baseUrl}/projects/${p.slug}`, changeFrequency: "yearly" as const, priority: 0.7 })),
    ...posts.map((p) => ({ url: `${baseUrl}/journal/${p.slug}`, lastModified: new Date(p.date), changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
