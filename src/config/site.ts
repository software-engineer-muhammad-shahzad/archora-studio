/**
 * Centralised site configuration. Business details below are DEMONSTRATION values —
 * override via environment variables (see .env.example) before launch.
 */
export const siteConfig = {
  name: "Archora Studio",
  tagline: "Designing Spaces. Defining Experiences.",
  description:
    "Archora Studio is an architecture and interior design practice creating thoughtful spaces that balance beauty, functionality, and timeless design.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_US",
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "studio@archora.example",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+1 (555) 010-2030",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "15550102030", // digits only, international format
    address: process.env.NEXT_PUBLIC_STUDIO_ADDRESS ?? "24 Meridian Row, Studio 3, New York, NY 10013",
    hours: "Mon – Fri, 9:00 – 18:00",
  },
  social: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://instagram.com/archora.studio",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "https://linkedin.com/company/archora-studio",
    pinterest: process.env.NEXT_PUBLIC_PINTEREST_URL ?? "https://pinterest.com/archorastudio",
  },
  map: {
    // Configure the location shown in the Google Maps embed (free-form query, or "lat,lng").
    query: process.env.NEXT_PUBLIC_MAP_QUERY ?? "24 Meridian Row, New York, NY",
  },
  analyticsId: process.env.NEXT_PUBLIC_GA_ID,
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
] as const;

export const whatsappLink = (message = "Hello Archora Studio, I'd like to discuss a project.") =>
  `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`;
