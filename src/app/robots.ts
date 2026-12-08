import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.thefinearch.com";

  if (process.env.NEXT_PUBLIC_SITE_ENV === "production") {
    return {
      rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
      sitemap: `${baseUrl}/sitemap.xml`,
      host: baseUrl,
    };
  }

  // Local / preview: block everything.
  return { rules: [{ userAgent: "*", disallow: "/" }] };
}
