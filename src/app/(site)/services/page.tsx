import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/PageSchema";
import { ids, pageMetadata } from "@/config/seo";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Process } from "@/components/sections/Process";
import { ServicesList } from "@/components/sections/ServicesList";
import { PageHeader } from "@/components/ui/PageHeader";
import { services } from "@/data/services";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Architecture & Interior Design Services",
  description: "Architectural design, interior design, space planning, 3D visualization, renovation and consultation for homes and commercial spaces in Karachi.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageSchema type="CollectionPage" name="Architecture & interior design services" description="Services offered by The Fine Arch." path="/services" breadcrumb={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Service", name: s.title, description: s.short, provider: { "@id": ids.business }, areaServed: "Karachi" } })) }} />
      <PageHeader eyebrow="Services" title={"Design, from\nconcept to completion"} emphasis={["completion"]} intro="Eight complementary disciplines under one roof — so ideas move seamlessly from first sketch to finished space." />
      <section className="container-x pb-28"><h2 className="sr-only">Our services</h2><ServicesList services={services} defaultOpen={services[0].id} /></section>
      <Process />
      <ContactCTA />
    </>
  );
}
