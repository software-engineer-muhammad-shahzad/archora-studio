import { AboutStudio } from "@/components/sections/AboutStudio";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { HomeServices } from "@/components/sections/HomeServices";
import { HorizontalShowcase } from "@/components/sections/HorizontalShowcase";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { PageSchema } from "@/components/seo/PageSchema";
import { seo } from "@/config/seo";
import { getCategories, getFeaturedProjects, getProjects, getTestimonials } from "@/services/content";

export default async function HomePage() {
  const [featured, all, categories, testimonials] = await Promise.all([getFeaturedProjects(), getProjects(), getCategories(), getTestimonials()]);
  const label = (slug: string) => categories.find((c) => c.slug === slug)?.label ?? slug;
  // One card per image across all projects (max 3 per project) for the horizontal reel
  const reel = all.flatMap((p) => p.gallery.slice(0, 3).map((src) => ({ src, title: p.title, href: `/projects/${p.slug}`, label: label(p.category), location: p.location })));

  return (
    <>
      <PageSchema name={seo.defaultTitle} description={seo.description} path="/" breadcrumb={[{ name: "Home", path: "/" }]} />
      <Hero />
      <FeaturedProjects projects={featured} categories={categories} />
      {reel.length >= 4 && <HorizontalShowcase items={reel} />}
      <AboutStudio />
      <HomeServices />
      <Process />
      <Testimonials testimonials={testimonials} />
      <ContactCTA />
    </>
  );
}
