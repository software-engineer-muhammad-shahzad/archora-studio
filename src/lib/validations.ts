import { z } from "zod";

export const projectTypes = ["Residential", "Commercial", "Interior Design", "Architecture", "Hospitality", "Renovation", "Other"] as const;
export const budgets = ["Under $50k", "$50k – $150k", "$150k – $500k", "$500k – $1.5M", "$1.5M+", "Not sure yet"] as const;
export const timelines = ["As soon as possible", "Within 3 months", "3 – 6 months", "6 – 12 months", "Just exploring"] as const;

export const contactSchema = z.object({
  inquiryType: z.enum(["contact", "consultation"]),
  fullName: z.string().trim().min(2, "Please enter your full name").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(200),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(30)
    .regex(/^[+()\d\s.-]+$/, "Use digits, spaces and + ( ) - only"),
  projectType: z.enum(projectTypes, { message: "Please select a project type" }),
  budget: z.enum(budgets, { message: "Please select a budget range" }),
  location: z.string().trim().min(2, "Please enter the project location").max(150),
  timeline: z.enum(timelines, { message: "Please select a timeline" }),
  message: z.string().trim().min(20, "Please tell us a little more (at least 20 characters)").max(4000),
  /** Honeypot — must stay empty. */
  website: z.string().max(0).optional().or(z.literal("")),
  /** Epoch ms when the form was rendered — used to reject instant bot submissions. */
  startedAt: z.number().int().positive(),
});

export type ContactInput = z.infer<typeof contactSchema>;
