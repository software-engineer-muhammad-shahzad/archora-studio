"use client";
import { useRef } from "react";
import { motion } from "motion/react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/data/services";
import { EASE_OUT_EXPO } from "@/lib/utils";

/** Vertical timeline — a progress line is scrubbed by scroll (GSAP) while steps reveal (Motion). */
export function Process() {
  const root = useRef<HTMLElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const line = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(line.current, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: list.current, start: "top 70%", end: "bottom 60%", scrub: 0.4 } });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => { gsap.set(line.current, { scaleY: 1 }); });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="process-title" className="section-y bg-surface/60">
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32" id="process-title">
            <SectionHeading eyebrow="How we work" title={"A considered\nprocess"} emphasis={["process"]} />
            <p className="mt-8 max-w-sm text-muted">Five clear stages, each with defined deliverables, so you always know where your project stands and what comes next.</p>
          </div>
        </div>

        <ol ref={list} className="relative lg:col-span-7 lg:col-start-6">
          <span aria-hidden className="absolute bottom-0 left-[1.1rem] top-2 w-px bg-line sm:left-[1.4rem]" />
          <span ref={line} aria-hidden className="absolute bottom-0 left-[1.1rem] top-2 w-px origin-top bg-accent sm:left-[1.4rem]" />
          {processSteps.map((s) => (
            <motion.li
              key={s.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 1, ease: EASE_OUT_EXPO }}
              data-reveal
              className="relative grid grid-cols-[2.3rem_1fr] gap-6 pb-16 last:pb-0 sm:grid-cols-[2.8rem_1fr] sm:gap-10"
            >
              <span className="relative z-10 grid size-[2.3rem] place-items-center rounded-full border border-accent bg-bg text-[0.7rem] tracking-widest text-accent-ink sm:size-[2.8rem]">{s.number}</span>
              <div>
                <h3 className="t-h3">{s.title}</h3>
                <p className="mt-4 max-w-xl text-muted">{s.description}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
