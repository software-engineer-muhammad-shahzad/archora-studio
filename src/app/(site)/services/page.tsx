import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/PageSchema";
import { ids, pageMetadata } from "@/config/seo";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Process } from "@/components/sections/Process";
import { ServicesList } from "@/components/sections/ServicesList";
import { PageHeader } from "@/components/ui/PageHeader";
import { services } from "@/data/services";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqs } from "@/data/faqs";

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
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <PageHeader eyebrow="Services" title={"Design, from\nconcept to completion"} emphasis={["completion"]} intro="Eight complementary disciplines under one roof — so ideas move seamlessly from first sketch to finished space." />
      <section className="container-x pb-28"><h2 className="sr-only">Our services</h2><ServicesList services={services} defaultOpen={services[0].id} /></section>
      <Process />
      <section aria-labelledby="faq-title" className="section-y container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4"><h2 id="faq-title" className="t-h2">Frequently asked <span className="italic-serif">questions</span></h2></div>
        <div className="border-t border-line lg:col-span-7 lg:col-start-6">
          {faqs.map((f) => (
            <div key={f.q} className="border-b border-line py-8">
              <h3 className="t-h3">{f.q}</h3>
              <p className="mt-3 max-w-xl text-muted">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
