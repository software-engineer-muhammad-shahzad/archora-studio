"use client";
import { useRef } from "react";
import Image, { type ImageProps } from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface Props extends Omit<ImageProps, "fill" | "width" | "height"> {
  /** Parallax travel in % of the frame (max ~9). */
  amount?: number;
  wrapperClassName?: string;
}

/** Scroll-scrubbed parallax (GSAP ScrollTrigger). Image is oversized so edges never show. */
export function ParallaxImage({ amount = 7, wrapperClassName, className, alt, ...img }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(inner.current, { yPercent: -amount }, { yPercent: amount, ease: "none", scrollTrigger: { trigger: frame.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
      return () => mm.revert();
    },
    { scope: frame, dependencies: [amount] },
  );

  return (
    <div ref={frame} className={cn("relative overflow-hidden", wrapperClassName)}>
      <div ref={inner} className="absolute inset-x-0 -top-[10%] h-[120%] will-change-transform">
        <Image {...img} alt={alt} fill className={cn("object-cover", className)} />
      </div>
    </div>
  );
}

