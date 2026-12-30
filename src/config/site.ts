/** Centralised site configuration. Most contact details can be overridden via environment variables (see .env.example). */
export const siteConfig = {
  name: "The Fine Arch",
  tagline: "Designing Spaces. Defining Experiences.",
  description:
    "The Fine Arch is an architecture and interior design practice creating thoughtful spaces that balance beauty, functionality, and timeless design.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.thefinearch.com",
  locale: "en_US",
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "thefinearch@gmail.com",
    secondaryEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL_2 ?? "arch.mananansh@gmail.com",
    contactPerson: "Muhammad Manan — Principal Architect & CEO",
    // Official office number. Every phone link on the site opens WhatsApp (see whatsappLink below).
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+92 302 3339982",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "923023339982", // digits only, international format
    address: process.env.NEXT_PUBLIC_STUDIO_ADDRESS ?? "Plot# 220, 4th Floor, Midway Commercial B, Bahria Town, Karachi, Pakistan",
    /** The studio has two offices. */
    offices: [
      { id: "bahria", name: "Bahria Town Office", address: "Plot# 220, 4th Floor, Midway Commercial B, Bahria Town, Karachi, Pakistan", mapQuery: "Midway Commercial B, Bahria Town, Karachi, Pakistan" },
      { id: "defence", name: "Defence Office", address: "10C, 10th Commercial Lane, Bukhari Commercial, DHA Phase 6, Karachi", mapQuery: "10C, 10th Commercial Lane, Bukhari Commercial, DHA Phase 6, Karachi", directionsUrl: "https://maps.app.goo.gl/1ijyfPFDindZgdVy6" },
    ],
    hours: "Mon – Fri, 9:00 – 18:00",
  },
  areasServed: ["DHA", "Bahria Town", "Clifton", "All of Karachi"],
  social: {
    instagram: "https://www.instagram.com/thefinearchkhi/",
    facebook: "https://www.facebook.com/profile.php?id=61597513222398",
    linkedin: "https://www.linkedin.com/company/54339490/",
    googleMaps: "https://maps.app.goo.gl/1ijyfPFDindZgdVy6",
  },
  map: {
    // Configure the location shown in the Google Maps embed (free-form query, or "lat,lng").
    query: process.env.NEXT_PUBLIC_MAP_QUERY ?? "Midway Commercial B, Bahria Town, Karachi, Pakistan",
  },
  analyticsId: process.env.NEXT_PUBLIC_GA_ID,
} as const;

/** Principal of the studio — the only team profile shown on the site. */
export const principal = {
  name: "Muhammad Manan",
  title: "Principal Architect & CEO",
  credentials: ["Licensed Architect — Pakistan Council of Architects and Town Planners (PCATP)"],
  associations: ["Institute of Architects Pakistan (IAP)"],
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
] as const;

export const whatsappLink = (message = "Hello The Fine Arch, I'd like to discuss a project.") =>
  `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`;
