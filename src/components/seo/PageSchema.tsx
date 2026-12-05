import { JsonLd } from "@/components/ui/JsonLd";
import { abs, breadcrumbNode, ids } from "@/config/seo";

type Trail = { name: string; path: string }[];

/** Page-level JSON-LD: a typed WebPage plus its BreadcrumbList. */
export function PageSchema({ type = "WebPage", name, description, path, breadcrumb }: { type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage"; name: string; description: string; path: string; breadcrumb: Trail }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": type, "@id": abs(`${path}#webpage`), url: abs(path), name, description, inLanguage: "en", isPartOf: { "@id": ids.website }, about: { "@id": ids.business }, breadcrumb: { "@id": abs(`${path}#breadcrumb`) } },
          { ...breadcrumbNode(breadcrumb), "@id": abs(`${path}#breadcrumb`) },
        ],
      }}
    />
  );
}
