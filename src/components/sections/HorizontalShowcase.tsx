"use client";
import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { TLink } from "@/components/animations/PageTransition";
import { Eyebrow } from "@/components/ui/SectionHeading";
export interface ShowcaseItem { src: string; title: string; href: string; label: string; location?: string }

/**
 * Horizontal project showcase. On desktop (≥1024px, motion allowed) the section pins and the track
 * scrolls sideways with the page scroll (GSAP ScrollTrigger). Elsewhere it is a native swipeable,
 * snap-scrolling row — fully usable with touch, keyboard and reduced motion.
 */
export function HorizontalShowcase({ items }: { items: ShowcaseItem[] }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        gsap.set(el, { overflowX: "visible", scrollSnapType: "none" });
        const distance = () => el.scrollWidth - el.parentElement!.clientWidth + 1;
        gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => { if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`; },
          },
        });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [items.length] },
  );

  return (
    <section ref={root} aria-labelledby="showcase-title" className="overflow-hidden bg-dark text-[#f5f2eb] lg:flex lg:h-svh lg:flex-col lg:justify-center">
      <div className="container-x pt-20 lg:pt-0">
        <div className="mb-10 flex items-end justify-between gap-6 lg:mb-12">
          <div>
            <Eyebrow className="mb-4 !text-accent">In pictures</Eyebrow>
            <h2 id="showcase-title" className="t-h2">Inside the <span className="italic-serif">work</span></h2>
          </div>
          <p className="hidden max-w-xs text-sm opacity-70 sm:block">Scroll to travel through the work. <span className="lg:hidden">Swipe to browse.</span></p>
        </div>
      </div>

      <div className="overflow-hidden lg:pl-[clamp(1.25rem,0.6rem+3.2vw,4.5rem)]">
        <div ref={track} tabIndex={0} aria-label="Project images" className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-[clamp(1.25rem,0.6rem+3.2vw,4.5rem)] pb-4 lg:gap-8 lg:px-0 lg:pr-24">
          {items.map((p, i) => (
            <TLink key={p.src} href={p.href} data-cursor="drag" data-cursor-label="View" className="group block w-[80vw] shrink-0 snap-start sm:w-[56vw] lg:w-[36vw] xl:w-[30vw]">
              <div className="relative aspect-[4/3] overflow-hidden bg-white/10">
                <Image src={p.src} alt={p.title} fill sizes="(min-width:1280px) 30vw, (min-width:1024px) 36vw, 80vw" className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]" />
                <span className="absolute left-4 top-4 font-serif text-xl text-white mix-blend-difference">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-2xl leading-tight">{p.title}</h3>
                <p className="shrink-0 text-xs uppercase tracking-[0.16em] opacity-60">{p.label}</p>
              </div>
              {p.location && <p className="mt-1 text-sm opacity-60">{p.location}</p>}
            </TLink>
          ))}
        </div>
      </div>

      <div className="container-x hidden pt-10 lg:block" aria-hidden>
        <span className="block h-px w-full bg-white/15"><span ref={bar} className="block h-full origin-left scale-x-0 bg-accent" /></span>
      </div>
      <div className="pb-20 lg:hidden" />
    </section>
  );
}
