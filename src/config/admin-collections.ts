import type { Collection } from "@/types";

export type FieldType = "text" | "textarea" | "number" | "date" | "select" | "checkbox" | "image" | "images" | "lines";

export interface FieldDef {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  help?: string;
  rows?: number;
  options?: string[];
  optionsFrom?: "categories";
  wide?: boolean;
}

export interface CollectionDef {
  label: string;
  singular: string;
  titleField: string;
  subtitleField?: string;
  idPrefix: string;
  hasPublished: boolean;
  hasFeatured?: boolean;
  fields: FieldDef[];
}

export const collectionDefs: Record<Collection, CollectionDef> = {
  projects: {
    label: "Projects", singular: "Project", titleField: "title", subtitleField: "location", idPrefix: "p", hasPublished: true, hasFeatured: true,
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "slug", label: "URL slug", type: "text", help: "Leave blank to generate from the title." },
      { name: "category", label: "Category", type: "select", optionsFrom: "categories", required: true },
      { name: "location", label: "Location", type: "text" },
      { name: "year", label: "Completion year", type: "number" },
      { name: "area", label: "Area", type: "text", help: "e.g. 620 m²" },
      { name: "scope", label: "Scope of work", type: "lines", help: "One item per line.", wide: true },
      { name: "summary", label: "Summary", type: "textarea", rows: 3, required: true, wide: true },
      { name: "description", label: "Description", type: "textarea", rows: 10, required: true, help: "Separate paragraphs with a blank line.", wide: true },
      { name: "cover", label: "Cover image", type: "image", required: true, wide: true },
      { name: "gallery", label: "Gallery images", type: "images", wide: true, help: "One image URL per line. Uploads are appended." },
      { name: "videos", label: "Videos", type: "lines", wide: true, help: "One per line: /videos/name.mp4 (file in public/videos), an https .mp4 link, or a YouTube / Vimeo link." },
      { name: "featured", label: "Featured on homepage", type: "checkbox" },
      { name: "published", label: "Published", type: "checkbox" },
    ],
  },
  posts: {
    label: "Journal", singular: "Article", titleField: "title", subtitleField: "category", idPrefix: "j", hasPublished: true,
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "slug", label: "URL slug", type: "text", help: "Leave blank to generate from the title." },
      { name: "category", label: "Category", type: "text", required: true },
      { name: "author", label: "Author", type: "text", required: true },
      { name: "date", label: "Publish date", type: "date", required: true },
      { name: "readTime", label: "Read time (minutes)", type: "number", required: true },
      { name: "excerpt", label: "Excerpt", type: "textarea", rows: 3, required: true, wide: true },
      { name: "content", label: "Content", type: "textarea", rows: 16, required: true, wide: true, help: "Blank line between paragraphs. Start a line with “## ” for a subheading." },
      { name: "cover", label: "Cover image", type: "image", required: true, wide: true },
      { name: "published", label: "Published", type: "checkbox" },
    ],
  },
  testimonials: {
    label: "Testimonials", singular: "Testimonial", titleField: "name", subtitleField: "role", idPrefix: "t", hasPublished: true,
    fields: [
      { name: "quote", label: "Quote", type: "textarea", rows: 5, required: true, wide: true },
      { name: "name", label: "Client name", type: "text", required: true },
      { name: "role", label: "Role / project", type: "text", required: true },
      { name: "published", label: "Published", type: "checkbox" },
    ],
  },
  categories: {
    label: "Categories", singular: "Category", titleField: "label", subtitleField: "slug", idPrefix: "cat", hasPublished: false,
    fields: [
      { name: "label", label: "Label", type: "text", required: true },
      { name: "slug", label: "Slug", type: "text", help: "Leave blank to generate from the label." },
    ],
  },
};

export const collectionKeys = Object.keys(collectionDefs) as Collection[];
export const isCollection = (v: string): v is Collection => (collectionKeys as string[]).includes(v);
