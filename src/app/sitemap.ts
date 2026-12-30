import type { MetadataRoute } from "next";
import { getPosts, getProjects } from "@/services/content";

/**
 * Date each static page's content last changed (YYYY-MM-DD). Update a date only when you change that page's
 * content (its page.tsx, or data it shows such as services, FAQs or contact details).
 */
const pageUpdated = {
  "/": "2026-12-30",
  "/about": "2026-12-30",
  "/services": "2026-12-30",
  "/projects": "2026-12-08",
  "/journal": "2026-12-30",
  "/contact": "2026-12-30",
};

/** Used only for a project saved in the store before `updatedAt` existed. */
const PROJECT_FALLBACK = "2026-12-30";

/** Latest of some ISO dates (they sort as text). */
const latest = (...dates: string[]) => dates.sort().at(-1)!;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.thefinearch.com";
  const [projects, posts] = await Promise.all([getProjects(), getPosts()]);
  const projectDate = (p: (typeof projects)[number]) => p.updatedAt ?? PROJECT_FALLBACK;
  const postDate = (p: (typeof posts)[number]) => p.updatedAt ?? p.date;
  const projectDates = projects.map(projectDate);
  const postDates = posts.map(postDate);
  // Listing pages also change when the items they show change.
  const listed: Record<string, string[]> = { "/": projectDates, "/projects": projectDates, "/journal": postDates };

  return [
    ...Object.entries(pageUpdated).map(([path, date]) => ({
      url: `${baseUrl}${path}`, lastModified: latest(date, ...(listed[path] ?? [])), changeFrequency: "monthly" as const, priority: path === "/" ? 1 : 0.8,
    })),
    ...projects.map((p) => ({ url: `${baseUrl}/projects/${p.slug}`, lastModified: projectDate(p), changeFrequency: "yearly" as const, priority: 0.7 })),
    ...posts.map((p) => ({ url: `${baseUrl}/journal/${p.slug}`, lastModified: postDate(p), changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
