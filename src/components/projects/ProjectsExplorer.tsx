"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { ProjectCard } from "./ProjectCard";
import { cn, EASE_OUT_EXPO } from "@/lib/utils";
import type { Category, Project } from "@/types";

const pattern = [
  { col: "md:col-span-7", aspect: "aspect-[4/3]", offset: "" },
  { col: "md:col-span-5", aspect: "aspect-[4/5]", offset: "md:mt-24" },
  { col: "md:col-span-5", aspect: "aspect-[4/5]", offset: "" },
  { col: "md:col-span-7", aspect: "aspect-[4/3]", offset: "md:mt-24" },
  { col: "md:col-span-6", aspect: "aspect-[1/1]", offset: "" },
  { col: "md:col-span-6", aspect: "aspect-[1/1]", offset: "md:mt-20" },
];

/** Filterable, searchable editorial grid. Items animate between layouts with Motion's `layout`. */
export function ProjectsExplorer({ projects, categories }: { projects: Project[]; categories: Category[] }) {
  const [active, setActive] = useState("all");
  const [query, setQuery] = useState("");

  const label = (slug: string) => categories.find((c) => c.slug === slug)?.label ?? slug;
  const counts = useMemo(() => Object.fromEntries(categories.map((c) => [c.slug, projects.filter((p) => p.category === c.slug).length])), [categories, projects]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (active !== "all" && p.category !== active) return false;
      if (!q) return true;
      return [p.title, p.location ?? "", p.summary, label(p.category), String(p.year ?? ""), ...p.scope].join(" ").toLowerCase().includes(q);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projects, active, query, categories]);

  const tabs = [{ slug: "all", label: "All Projects" }, ...categories.map((c) => ({ slug: c.slug, label: c.label }))];

  return (
    <div className="container-x pb-28">
      <div className="mb-14 flex flex-col gap-8 border-y border-line py-6 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter projects by category" className="-mx-1 flex flex-wrap gap-x-1 gap-y-2">
          {tabs.map((t) => (
            <button
              key={t.slug}
              type="button"
              aria-pressed={active === t.slug}
              onClick={() => setActive(t.slug)}
              className={cn("relative min-h-11 rounded-full px-4 text-[0.74rem] uppercase tracking-[0.15em] transition-colors", active === t.slug ? "text-bg" : "text-fg hover:text-accent-ink")}
            >
              {active === t.slug && <motion.span layoutId="filter-pill" transition={{ type: "spring", stiffness: 380, damping: 34 }} className="absolute inset-0 rounded-full bg-fg" aria-hidden />}
              <span className="relative">{t.label}{t.slug !== "all" && <sup className="ml-1 text-[0.6rem] opacity-60">{counts[t.slug] ?? 0}</sup>}</span>
            </button>
          ))}
        </div>

        <div className="relative w-full lg:max-w-xs">
          <label htmlFor="project-search" className="sr-only">Search projects</label>
          <Search aria-hidden className="pointer-events-none absolute left-0 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, place, year…"
            autoComplete="off"
            className="h-12 w-full border-b border-line bg-transparent pl-8 pr-8 text-sm outline-none transition-colors placeholder:text-muted focus:border-fg [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-0 top-1/2 grid size-8 -translate-y-1/2 place-items-center"><X className="size-4" aria-hidden /></button>
          )}
        </div>
      </div>

      <h2 className="sr-only">All architecture and interior design projects</h2>
      <p role="status" aria-live="polite" className="mb-10 text-sm text-muted">
        {results.length} {results.length === 1 ? "project" : "projects"}{active !== "all" && <> in {label(active)}</>}{query && <> matching “{query}”</>}
      </p>

      <LayoutGroup>
        <motion.ul layout className="grid gap-x-8 gap-y-16 md:grid-cols-12 md:gap-x-12 md:gap-y-24" data-testid="project-grid">
          <AnimatePresence mode="popLayout">
            {results.map((p, i) => {
              const l = pattern[i % pattern.length];
              return (
                <motion.li
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
                  className={cn("list-none", l.col, l.offset)}
                >
                  <ProjectCard project={p} index={i} categoryLabel={label(p.category)} aspect={l.aspect} priority={i < 2} sizes={l.col.includes("7") ? "(min-width:768px) 58vw, 100vw" : "(min-width:768px) 42vw, 100vw"} />
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>

      {results.length === 0 && (
        <div className="py-24 text-center">
          <p className="t-h3">No projects found.</p>
          <p className="mt-3 text-muted">Try a different category or search term.</p>
          <button type="button" onClick={() => { setActive("all"); setQuery(""); }} className="link-underline mt-6 text-sm uppercase tracking-[0.16em]">Reset filters</button>
        </div>
      )}
    </div>
  );
}
