import type { Metadata } from "next";
import { principal, siteConfig } from "./site";

/**
 * Central SEO configuration — metadata, JSON-LD, canonical URLs, robots and sitemap all read from here.
 * Contact details come from `siteConfig` (env-overridable); structured address / service-area data lives below.
 * Items marked CONFIRM must be verified by the business before launch (see SEO_SETUP.md).
 */

const rawUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.thefinearch.com").trim().replace(/\/+$/, "");
export const siteUrl = rawUrl;

/**
 * Search engines may index the site ONLY when the production domain is configured over https
 * AND NEXT_PUBLIC_ALLOW_INDEXING=true. Anything else (local, staging, previews) is noindex + Disallow: /.
 */
export const isIndexable =
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" && /^https:\/\//.test(rawUrl) && !/localhost|127\.0\.0\.1|\.vercel\.app|\.netlify\.app|\.pages\.dev/.test(rawUrl);

export const abs = (path = "/") => `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;

const env = (k: string) => (process.env[k] ?? "").trim() || undefined;

export const seo = {
  name: siteConfig.name,
  defaultTitle: `${siteConfig.name} | Architecture & Interior Design in Karachi`,
  titleTemplate: `%s | ${siteConfig.name}`,
  description:
    "Architecture and interior design studio in Karachi, Pakistan — residential homes, bank branches, cafés and commercial interiors with thoughtful space planning.",
  locale: siteConfig.locale,
  /** Target keywords (documented in SEO_SETUP.md). Used for the meta keywords tag and as a writing guide. */
  keywords: [
    "architecture and interior design Karachi",
    "architectural design company Karachi",
    "interior design studio Karachi",
    "residential architecture Pakistan",
    "commercial interior design Pakistan",
    "modern house design Karachi",
    "bank branch interior design",
    "café interior design",
    "space planning",
    "design and build apartment DHA Karachi",
  ],
  ogImage: { url: "/og/the-fine-arch-og.jpg", width: 1200, height: 630, alt: "The Fine Arch — contemporary residence with stone cladding and timber soffits" },
  logo: "/brand/tfa-color-full.png",
  business: {
    legalName: siteConfig.name,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone,
    // CONFIRM: structured form of the address printed on the business card.
    address: {
      streetAddress: "Plot# 220, 4th Floor, Midway Commercial B",
      addressLocality: "Bahria Town, Karachi",
      addressRegion: "Sindh",
      addressCountry: "PK",
      postalCode: env("NEXT_PUBLIC_POSTAL_CODE"),
    },
    // Second office (Defence).
    secondAddress: {
      streetAddress: "10C, 10th Commercial Street, Bukhari Commercial",
      addressLocality: "DHA Phase 6, Karachi",
      addressRegion: "Sindh",
      addressCountry: "PK",
    },
    // CONFIRM service areas with the studio. Only Karachi is confirmed (office location).
    areaServed: (env("NEXT_PUBLIC_SERVICE_AREAS")?.split(",").map((s) => s.trim()).filter(Boolean)) ?? ["Karachi"],
    // Optional exact coordinates for LocalBusiness `geo` (right-click the office in Google Maps → copy lat,lng).
    geo: (() => {
      const m = env("NEXT_PUBLIC_GEO")?.match(/^\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/);
      return m ? { latitude: Number(m[1]), longitude: Number(m[2]) } : undefined;
    })(),
    // Opening hours are only published once confirmed, e.g. NEXT_PUBLIC_OPENING_HOURS="Mo-Fr 09:00-18:00".
    openingHours: env("NEXT_PUBLIC_OPENING_HOURS"),
    // Google Business Profile / Maps links, once the profile exists.
    googleBusinessUrl: env("NEXT_PUBLIC_GOOGLE_BUSINESS_URL"),
    // Only social profiles explicitly configured via env are published in schema (the defaults in siteConfig are placeholders).
    sameAs: [env("NEXT_PUBLIC_INSTAGRAM_URL"), env("NEXT_PUBLIC_LINKEDIN_URL"), env("NEXT_PUBLIC_PINTEREST_URL"), env("NEXT_PUBLIC_GOOGLE_BUSINESS_URL")].filter(Boolean) as string[],
  },
  verification: { google: env("NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION"), bing: env("NEXT_PUBLIC_BING_SITE_VERIFICATION") },
  gaId: env("NEXT_PUBLIC_GA_MEASUREMENT_ID") ?? env("NEXT_PUBLIC_GA_ID"),
} as const;

/** Robots directives for the whole site. */
export const robotsMeta: Metadata["robots"] = isIndexable
  ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } }
  : { index: false, follow: false };

type PageMetaInput = { title: string; description: string; path: string; image?: { url: string; alt: string; width?: number; height?: number }; type?: "website" | "article"; publishedTime?: string; noindex?: boolean };

/** Builds consistent per-page metadata: canonical, Open Graph and Twitter all derive from one source. */
export function pageMetadata({ title, description, path, image, type = "website", publishedTime, noindex }: PageMetaInput): Metadata {
  const img = image ?? seo.ogImage;
  const images = [{ url: img.url, width: img.width, height: img.height, alt: img.alt }];
  return {
    title,
    description,
    alternates: { canonical: path },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: { type, url: path, siteName: seo.name, locale: seo.locale, title: `${title} | ${seo.name}`, description, images, ...(publishedTime ? { publishedTime } : {}) },
    twitter: { card: "summary_large_image", title: `${title} | ${seo.name}`, description, images: [img.url] },
  };
}

/* ───────────── JSON-LD builders ───────────── */

export const ids = { business: abs("/#business"), website: abs("/#website") } as const;

export function businessNode(services: { title: string; short: string }[] = []) {
  const b = seo.business;
  return {
    "@type": ["ProfessionalService", "Organization"],
    "@id": ids.business,
    name: seo.name,
    legalName: b.legalName,
    url: abs("/"),
    description: seo.description,
    logo: { "@type": "ImageObject", url: abs(seo.logo), width: 718, height: 436 },
    image: abs(seo.ogImage.url),
    email: b.email,
    telephone: b.telephone,
    address: { "@type": "PostalAddress", ...b.address },
    location: [
      { "@type": "Place", name: "Bahria Town Office", address: { "@type": "PostalAddress", ...b.address } },
      { "@type": "Place", name: "Defence Office", address: { "@type": "PostalAddress", ...b.secondAddress } },
    ],
    founder: {
      "@type": "Person",
      name: principal.name,
      jobTitle: principal.title,
      worksFor: { "@id": ids.business },
      hasCredential: { "@type": "EducationalOccupationalCredential", name: "Licensed Architect", recognizedBy: { "@type": "Organization", name: "Pakistan Council of Architects and Town Planners" } },
      memberOf: [{ "@type": "Organization", name: "Institute of Architects Pakistan" }],
    },
    areaServed: b.areaServed.map((name) => ({ "@type": "City", name })),
    ...(b.geo ? { geo: { "@type": "GeoCoordinates", ...b.geo } } : {}),
    ...(b.openingHours ? { openingHours: b.openingHours } : {}),
    ...(b.sameAs.length ? { sameAs: b.sameAs } : {}),
    contactPoint: [{ "@type": "ContactPoint", contactType: "customer service", telephone: b.telephone, email: b.email, availableLanguage: ["English", "Urdu"] }],
    ...(services.length
      ? { hasOfferCatalog: { "@type": "OfferCatalog", name: "Architecture & interior design services", itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.short } })) } }
      : {}),
  };
}

export const websiteNode = () => ({ "@type": "WebSite", "@id": ids.website, url: abs("/"), name: seo.name, description: seo.description, inLanguage: "en", publisher: { "@id": ids.business } });

export const breadcrumbNode = (trail: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: abs(t.path) })),
});
