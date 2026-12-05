import type { Metadata } from "next";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Process } from "@/components/sections/Process";
import { ServicesList } from "@/components/sections/ServicesList";
import { PageHeader } from "@/components/ui/PageHeader";
import { services } from "@/data/services";
import { JsonLd } from "@/components/ui/JsonLd";
import { absoluteUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description: "Architectural design, interior design, residential and commercial design, space planning, 3D visualization, renovation and design consultation.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Service", name: s.title, description: s.short, provider: { "@type": "Organization", name: "Archora Studio", url: absoluteUrl("/") } } })) }} />
      <PageHeader eyebrow="Services" title={"Design, from\nconcept to completion"} emphasis={["completion"]} intro="Eight complementary disciplines under one roof — so ideas move seamlessly from first sketch to finished space." />
      <section className="container-x pb-28"><ServicesList services={services} defaultOpen={services[0].id} /></section>
      <Process />
      <ContactCTA />
    </>
  );
}
