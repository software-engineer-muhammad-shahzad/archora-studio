import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { TLink } from "@/components/animations/PageTransition";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Category, Project } from "@/types";

const layout = [
  { col: "lg:col-span-7", aspect: "aspect-[4/3]", offset: "" },
  { col: "lg:col-span-5", aspect: "aspect-[4/5]", offset: "lg:mt-40" },
  { col: "lg:col-span-5", aspect: "aspect-[4/5]", offset: "lg:-mt-24" },
  { col: "lg:col-span-7", aspect: "aspect-[4/3]", offset: "lg:mt-16" },
];

export function FeaturedProjects({ projects, categories }: { projects: Project[]; categories: Category[] }) {
  const label = (slug: string) => categories.find((c) => c.slug === slug)?.label ?? slug;
  return (
    <section aria-labelledby="featured-title" className="section-y">
      <div className="container-x">
        <div className="mb-16 flex flex-col justify-between gap-8 sm:mb-24 md:flex-row md:items-end">
          <div id="featured-title"><SectionHeading eyebrow="Selected work" title={"Featured\nProjects"} emphasis={["Projects"]} /></div>
          <TLink href="/projects" className="link-underline inline-flex w-fit items-center gap-3 pb-1 text-[0.78rem] uppercase tracking-[0.16em]">
            View all projects <ArrowRight className="size-4" aria-hidden />
          </TLink>
        </div>
        <div className="grid gap-x-8 gap-y-16 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-24">
          {projects.map((p, i) => {
            const l = layout[i % layout.length];
            return (
              <ProjectCard
                key={p.id}
                project={p}
                index={i}
                categoryLabel={label(p.category)}
                aspect={l.aspect}
                sizes={l.col.includes("7") ? "(min-width:1024px) 58vw, 100vw" : "(min-width:1024px) 42vw, 100vw"}
                className={`${l.col} ${l.offset}`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
