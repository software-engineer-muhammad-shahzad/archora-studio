import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { RevealText } from "@/components/animations/RevealText";
import { TLink } from "@/components/animations/PageTransition";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { JsonLd } from "@/components/ui/JsonLd";
import { siteConfig } from "@/config/site";
import { absoluteUrl, paragraphs } from "@/lib/utils";
import { getCategories, getProject, getProjects } from "@/services/content";

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const data = await getProject(slug);
  if (!data) return { title: "Project not found" };
  const { project } = data;
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { type: "article", title: `${project.title} — ${siteConfig.name}`, description: project.summary, url: `/projects/${project.slug}`, images: [{ url: project.cover, alt: project.title }] },
    twitter: { card: "summary_large_image", title: project.title, description: project.summary, images: [project.cover] },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const [data, categories] = await Promise.all([getProject(slug), getCategories()]);
  if (!data) notFound();
  const { project, prev, next, related } = data;
  const label = (s: string) => categories.find((c) => c.slug === s)?.label ?? s;

  const meta = [
    ["Location", project.location],
    ["Year", String(project.year)],
    ["Category", label(project.category)],
    ...(project.area ? [["Area", project.area]] : []),
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "CreativeWork", name: project.title, description: project.summary, image: absoluteUrl(project.cover), dateCreated: String(project.year), locationCreated: { "@type": "Place", name: project.location }, creator: { "@type": "Organization", name: siteConfig.name, url: absoluteUrl("/") }, url: absoluteUrl(`/projects/${project.slug}`) },
            { "@type": "BreadcrumbList", itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Projects", item: absoluteUrl("/projects") },
              { "@type": "ListItem", position: 3, name: project.title, item: absoluteUrl(`/projects/${project.slug}`) },
            ] },
          ],
        }}
      />

      <section aria-label={`${project.title} introduction`} className="relative isolate flex min-h-[88svh] flex-col justify-end bg-[#141414] text-white">
        <ParallaxImage src={project.cover} alt={`${project.title}, ${project.location}`} priority sizes="100vw" quality={80} wrapperClassName="absolute inset-0 -z-10" amount={8} />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/15 to-black/45" />
        <div className="container-x pb-14 pt-40 sm:pb-20">
          <p className="t-eyebrow mb-6 text-white/80">{label(project.category)}</p>
          <h1 className="t-h1"><RevealText inView={false} text={project.title} stagger={0.1} delay={0.1} /></h1>
          <p className="t-lead mt-6 max-w-xl text-white/85">{project.summary}</p>
        </div>
      </section>

      <section className="section-y container-x grid gap-16 lg:grid-cols-12">
        <dl className="grid grid-cols-2 gap-x-8 gap-y-8 self-start border-t border-line pt-8 lg:col-span-4">
          {meta.map(([k, v]) => (
            <div key={k}><dt className="t-eyebrow text-muted">{k}</dt><dd className="mt-2 font-serif text-2xl">{v}</dd></div>
          ))}
          <div className="col-span-2">
            <dt className="t-eyebrow text-muted">Scope</dt>
            <dd className="mt-3 flex flex-wrap gap-2">{project.scope.map((s) => <span key={s} className="rounded-full border border-line px-4 py-1.5 text-sm">{s}</span>)}</dd>
          </div>
        </dl>
        <div className="space-y-6 lg:col-span-7 lg:col-start-6">
          {paragraphs(project.description).map((para, i) => (
            <p key={i} className={i === 0 ? "t-lead" : "text-muted"}>{para}</p>
          ))}
          <p className="pt-4 text-xs italic text-muted">Demonstration project — fictional content with placeholder imagery.</p>
        </div>
      </section>

      <section aria-label="Project gallery" className="container-x pb-28 sm:pb-40">
        <ProjectGallery images={project.gallery} title={project.title} />
      </section>

      <nav aria-label="More projects" className="grid border-y border-line md:grid-cols-2">
        {prev ? (
          <TLink href={`/projects/${prev.slug}`} className="group relative flex min-h-[18rem] items-end overflow-hidden p-8 md:border-r md:border-line">
            <Image src={prev.cover} alt="" fill sizes="50vw" className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
            <div aria-hidden className="absolute inset-0 bg-black/55 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
            <span className="relative transition-colors duration-500 group-hover:text-white">
              <span className="t-eyebrow flex items-center gap-2"><ArrowLeft className="size-4" aria-hidden /> Previous project</span>
              <span className="t-h2 mt-4 block">{prev.title}</span>
            </span>
          </TLink>
        ) : <div />}
        {next && (
          <TLink href={`/projects/${next.slug}`} className="group relative flex min-h-[18rem] items-end justify-end overflow-hidden p-8 text-right">
            <Image src={next.cover} alt="" fill sizes="50vw" className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
            <div aria-hidden className="absolute inset-0 bg-black/55 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
            <span className="relative transition-colors duration-500 group-hover:text-white">
              <span className="t-eyebrow flex items-center justify-end gap-2">Next project <ArrowRight className="size-4" aria-hidden /></span>
              <span className="t-h2 mt-4 block">{next.title}</span>
            </span>
          </TLink>
        )}
      </nav>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="section-y container-x">
          <h2 id="related-title" className="t-h2 mb-16">Related <span className="italic-serif">projects</span></h2>
          <div className="grid gap-10 md:grid-cols-3">
            {related.map((p) => <ProjectCard key={p.id} project={p} categoryLabel={label(p.category)} aspect="aspect-[4/5]" sizes="(min-width:768px) 33vw, 100vw" />)}
          </div>
        </section>
      )}
      <ContactCTA />
    </>
  );
}
