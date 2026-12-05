import { AboutStudio } from "@/components/sections/AboutStudio";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { HomeServices } from "@/components/sections/HomeServices";
import { HorizontalShowcase } from "@/components/sections/HorizontalShowcase";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { JsonLd } from "@/components/ui/JsonLd";
import { siteConfig } from "@/config/site";
import { getCategories, getFeaturedProjects, getProjects, getTestimonials } from "@/services/content";
import { absoluteUrl } from "@/lib/utils";

export default async function HomePage() {
  const [featured, all, categories, testimonials] = await Promise.all([getFeaturedProjects(), getProjects(), getCategories(), getTestimonials()]);
  const featuredIds = new Set(featured.map((p) => p.id));
  const archive = all.filter((p) => !featuredIds.has(p.id));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Organization", "@id": absoluteUrl("/#org"), name: siteConfig.name, url: absoluteUrl("/"), email: siteConfig.contact.email, telephone: siteConfig.contact.phone, sameAs: Object.values(siteConfig.social) },
            { "@type": "WebSite", "@id": absoluteUrl("/#website"), url: absoluteUrl("/"), name: siteConfig.name, publisher: { "@id": absoluteUrl("/#org") } },
            { "@type": "ProfessionalService", name: siteConfig.name, description: siteConfig.description, url: absoluteUrl("/"), address: { "@type": "PostalAddress", streetAddress: siteConfig.contact.address } },
          ],
        }}
      />
      <Hero />
      <FeaturedProjects projects={featured} categories={categories} />
      {archive.length > 0 && <HorizontalShowcase projects={archive} categories={categories} />}
      <AboutStudio />
      <HomeServices />
      <Process />
      <Testimonials testimonials={testimonials} />
      <ContactCTA />
    </>
  );
}
