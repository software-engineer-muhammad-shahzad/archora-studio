"use client";
import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import { cn, EASE_OUT_EXPO } from "@/lib/utils";
import type { Service } from "@/types";

/** Editorial service index. Each row is a disclosure button; hover sweeps a fill, click expands details. */
export function ServicesList({ services, defaultOpen = null }: { services: Service[]; defaultOpen?: string | null }) {
  const [open, setOpen] = useState<string | null>(defaultOpen);
  const reduced = useReducedMotion();
  const uid = useId();

  return (
    <ul className="border-t border-line">
      {services.map((s, i) => {
        const isOpen = open === s.id;
        const panelId = `${uid}-${s.id}`;
        return (
          <li key={s.id} className="group/service relative border-b border-line">
            <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-inverse transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/service:scale-y-100 group-focus-within/service:scale-y-100" />
            <h3 className="relative">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : s.id)}
                className="relative grid w-full grid-cols-[2.5rem_1fr_auto] items-center gap-3 py-7 text-left transition-colors duration-500 group-hover/service:text-inverse-fg group-focus-within/service:text-inverse-fg sm:grid-cols-[4rem_1fr_1fr_auto] sm:gap-6 sm:py-9 sm:px-2 lg:px-6"
              >
                <span className="font-serif text-lg text-accent-ink transition-colors group-hover/service:text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="t-h3">{s.title}</span>
                <span className="hidden text-sm opacity-70 sm:block">{s.short}</span>
                <span className={cn("grid size-10 place-items-center rounded-full border border-current transition-transform duration-500", isOpen && "rotate-45")}>
                  <Plus className="size-4" aria-hidden />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-label={s.title}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.7, ease: EASE_OUT_EXPO }}
                  className="relative overflow-hidden"
                >
                  <div className="grid gap-8 pb-10 pl-[2.8rem] pr-2 sm:grid-cols-2 sm:pl-[4.8rem] lg:pl-[calc(4rem+1.5rem+1.5rem)] lg:pr-6">
                    <p className="max-w-xl text-muted transition-colors duration-500 group-hover/service:text-inverse-fg/80">{s.description}</p>
                    <ul className="grid gap-2 text-sm transition-colors duration-500 group-hover/service:text-inverse-fg">
                      {s.deliverables.map((d) => (
                        <li key={d} className="flex items-center gap-3 border-b border-line py-2"><span aria-hidden className="size-1.5 rounded-full bg-accent" />{d}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
