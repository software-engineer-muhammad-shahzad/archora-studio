import Image from "next/image";
import { RevealImage } from "@/components/animations/RevealImage";
import { TLink } from "@/components/animations/PageTransition";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

interface Props {
  project: Project;
  categoryLabel: string;
  /** Frame aspect ratio utility, e.g. "aspect-[4/5]" */
  aspect?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  index?: number;
  curtain?: string;
}

export function ProjectCard({ project, categoryLabel, aspect = "aspect-[4/3]", sizes = "(min-width:1024px) 50vw, 100vw", priority, className, index, curtain }: Props) {
  return (
    <article className={cn("group", className)}>
      <TLink href={`/projects/${project.slug}`} data-cursor="view" className="block" aria-label={`${project.title} — ${categoryLabel}, ${project.location}, ${project.year}`}>
        <RevealImage curtain={curtain} className={cn("bg-line", aspect)}>
          <div className="relative size-full overflow-hidden">
            <Image src={project.cover} alt={`${project.title}, ${project.location}`} fill sizes={sizes} priority={priority} className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]" />
          </div>
        </RevealImage>
        <div className="mt-5 flex items-start justify-between gap-6">
          <div>
            <h3 className="t-h3">{project.title}</h3>
            <p className="t-eyebrow mt-2 text-muted">{categoryLabel}</p>
          </div>
          <div className="shrink-0 text-right text-sm text-muted">
            {index !== undefined && <p className="mb-1 font-serif text-lg text-accent-ink">{String(index + 1).padStart(2, "0")}</p>}
            <p>{project.location}</p>
            <p>{project.year}</p>
          </div>
        </div>
      </TLink>
    </article>
  );
}
