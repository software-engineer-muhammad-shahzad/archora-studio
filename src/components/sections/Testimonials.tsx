"use client";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { cn, EASE_OUT_EXPO } from "@/lib/utils";
import type { Testimonial } from "@/types";

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  const reduced = useReducedMotion();
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const count = testimonials.length;

  const go = useCallback((delta: number) => setState(([i]) => [(i + delta + count) % count, delta]), [count]);
  const jump = (to: number) => setState(([i]) => [to, to >= i ? 1 : -1]);

  useEffect(() => {
    if (paused || reduced || count < 2) return;
    const t = window.setInterval(() => go(1), 8000);
    return () => window.clearInterval(t);
  }, [paused, reduced, count, go]);

  if (count === 0) return null;
  const t = testimonials[index];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      className="section-y overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
    >
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Eyebrow>Kind words</Eyebrow>
          <p className="mt-6 text-xs italic text-muted">Placeholder testimonials — replace with authentic client feedback.</p>
        </div>

        <div className="lg:col-span-9">
          <span aria-hidden className="font-serif text-[8rem] leading-[0.5] text-accent">“</span>
          <div className="relative min-h-[17rem] sm:min-h-[15rem]" aria-live={paused ? "polite" : "off"} aria-atomic="true">
            <AnimatePresence mode="wait" initial={false} custom={dir}>
              <motion.figure
                key={t.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${count}`}
                custom={dir}
                initial={{ opacity: 0, x: reduced ? 0 : dir * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: reduced ? 0 : dir * -60 }}
                transition={{ duration: reduced ? 0.01 : 0.7, ease: EASE_OUT_EXPO }}
              >
                <blockquote className="font-serif text-[clamp(1.6rem,1rem+2.6vw,3.4rem)] leading-[1.15] tracking-[-0.01em]">{t.quote}</blockquote>
                <figcaption className="mt-8 text-sm">
                  <span className="font-medium">{t.name}</span> <span className="text-muted">— {t.role}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-12 flex items-center justify-between gap-6 border-t border-line pt-6">
            <div role="tablist" aria-label="Choose testimonial" className="flex gap-1">
              {testimonials.map((x, i) => (
                <button key={x.id} role="tab" aria-selected={i === index} aria-label={`Show testimonial ${i + 1}`} onClick={() => jump(i)} className="group grid h-11 w-8 place-items-center">
                  <span className={cn("block h-px transition-all duration-500", i === index ? "w-8 bg-fg" : "w-4 bg-muted group-hover:w-6")} />
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="grid size-12 place-items-center rounded-full border border-line transition-colors hover:bg-fg hover:text-bg"><ArrowLeft className="size-4" aria-hidden /></button>
              <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="grid size-12 place-items-center rounded-full border border-line transition-colors hover:bg-fg hover:text-bg"><ArrowRight className="size-4" aria-hidden /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
