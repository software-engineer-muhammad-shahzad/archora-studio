import type { MetadataRoute } from "next";
import { abs, isIndexable } from "@/config/seo";

export default function robots(): MetadataRoute.Robots {
  // Staging / local / previews: block everything. Production: allow public pages, keep private routes out.
  if (!isIndexable) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] }], sitemap: abs("/sitemap.xml"), host: abs("/") };
}
