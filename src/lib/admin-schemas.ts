import { z } from "zod";
import type { Collection } from "@/types";

const imageRef = z.string().trim().min(1, "Required").refine((v) => v.startsWith("/") || /^https:\/\//.test(v), "Must be a /path or https:// URL");
const slug = z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Lowercase letters, numbers and hyphens only");
const base = { id: z.string().min(1) };

export const schemas = {
  projects: z.object({
    ...base, slug, title: z.string().trim().min(2).max(120), category: z.string().min(1, "Choose a category"), location: z.string().trim().max(120).optional(),
    year: z.number().int().min(1900).max(2100).optional(), area: z.string().trim().max(40).optional(), scope: z.array(z.string()).max(12),
    summary: z.string().trim().min(10).max(300), description: z.string().trim().min(20).max(8000), cover: imageRef, gallery: z.array(imageRef).max(30), videos: z.array(imageRef).max(6).optional(),
    featured: z.boolean(), published: z.boolean(),
  }),
  posts: z.object({
    ...base, slug, title: z.string().trim().min(2).max(160), excerpt: z.string().trim().min(10).max(400), content: z.string().trim().min(20).max(30000),
    cover: imageRef, author: z.string().trim().min(2).max(80), category: z.string().trim().min(2).max(60), date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use a valid date"),
    readTime: z.number().int().min(1).max(120), published: z.boolean(),
  }),
  testimonials: z.object({ ...base, quote: z.string().trim().min(10).max(600), name: z.string().trim().min(2).max(80), role: z.string().trim().min(2).max(120), published: z.boolean() }),
  categories: z.object({ ...base, slug, label: z.string().trim().min(2).max(60) }),
} satisfies Record<Collection, z.ZodType>;
