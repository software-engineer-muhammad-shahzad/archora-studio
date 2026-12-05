import { cacheLife, cacheTag } from "next/cache";
import { listStored } from "@/services/store";
import type { Category, Post, Project, Testimonial } from "@/types";

/** Public, cached content readers. Admin mutations expire these via `updateTag(collection)`. */

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("categories");
  return (await listStored("categories", { publishedOnly: true })).items;
}

export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("projects");
  const { items } = await listStored("projects", { publishedOnly: true });
  return items.sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
}

export async function getPosts(): Promise<Post[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  const { items } = await listStored("posts", { publishedOnly: true });
  return items.sort((a, b) => b.date.localeCompare(a.date));
}

export async function getTestimonials(): Promise<Testimonial[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("testimonials");
  return (await listStored("testimonials", { publishedOnly: true })).items;
}

export async function getProject(slug: string) {
  const projects = await getProjects();
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) return null;
  const project = projects[i];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const related = [
    ...projects.filter((p) => p.slug !== slug && p.category === project.category),
    ...projects.filter((p) => p.slug !== slug && p.category !== project.category),
  ].slice(0, 3);
  return { project, prev: prev.slug === slug ? null : prev, next: next.slug === slug ? null : next, related };
}

export async function getPost(slug: string) {
  const posts = await getPosts();
  const i = posts.findIndex((p) => p.slug === slug);
  if (i === -1) return null;
  return { post: posts[i], related: posts.filter((p) => p.slug !== slug).slice(0, 2) };
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const projects = await getProjects();
  const featured = projects.filter((p) => p.featured);
  return (featured.length ? featured : projects).slice(0, 4);
}
