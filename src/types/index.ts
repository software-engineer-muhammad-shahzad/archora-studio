export interface Category {
  id: string;
  slug: string;
  label: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string; // category slug
  location?: string;
  year?: number;
  area?: string;
  scope: string[];
  summary: string;
  description: string; // paragraphs separated by a blank line
  cover: string;
  gallery: string[];
  /** Optional videos: /videos/file.mp4, an https .mp4/.webm URL, or a YouTube / Vimeo link. */
  videos?: string[];
  featured: boolean;
  published: boolean;
  /** ISO date (YYYY-MM-DD) the content last changed. Drives the sitemap's lastModified. */
  updatedAt?: string;
}

export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string; // paragraphs separated by a blank line; lines starting with "## " are subheadings
  cover: string;
  author: string;
  category: string;
  date: string; // ISO date
  readTime: number;
  published: boolean;
  /** ISO date (YYYY-MM-DD) the content last changed. Drives the sitemap's lastModified. */
  updatedAt?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  published: boolean;
}

export interface Service {
  id: string;
  title: string;
  short: string;
  description: string;
  deliverables: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export type Collection = "projects" | "posts" | "testimonials" | "categories";

export interface CollectionMap {
  projects: Project;
  posts: Post;
  testimonials: Testimonial;
  categories: Category;
}

export type InquiryStatus = "new" | "contacted" | "archived";

export interface Inquiry {
  id: string;
  createdAt: string;
  status: InquiryStatus;
  fullName: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  location: string;
  timeline: string;
  message: string;
}
