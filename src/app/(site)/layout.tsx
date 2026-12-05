import { SiteChrome } from "@/components/layout/SiteChrome";
import { JsonLd } from "@/components/ui/JsonLd";
import { businessNode, websiteNode } from "@/config/seo";
import { services } from "@/data/services";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      {/* Business + website entities, referenced by id from every page-level schema. */}
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [businessNode(services), websiteNode()] }} />
      <SiteChrome>{children}</SiteChrome>
    </>
  );
}
