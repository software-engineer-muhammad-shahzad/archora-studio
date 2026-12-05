"use client";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { cn, EASE_OUT_EXPO } from "@/lib/utils";

type Tag = "h1" | "h2" | "h3" | "p" | "span" | "div";

interface Props {
  text: string; // use "\n" for forced line breaks
  as?: Tag;
  className?: string;
  delay?: number;
  stagger?: number;
  /** Animate when scrolled into view (default). Set false to drive with `start`. */
  inView?: boolean;
  /** When `inView` is false: play the animation once this becomes true. */
  start?: boolean;
  /** Words (case-insensitive) to render in italic serif for editorial contrast. */
  emphasis?: string[];
}

const word: Variants = {
  hidden: { y: "112%" },
  visible: { y: "0%", transition: { duration: 1, ease: EASE_OUT_EXPO } },
};

/** Staggered, masked word-by-word reveal. Transform-only; plain text for reduced motion. */
export function RevealText({ text, as = "div", className, delay = 0, stagger = 0.06, inView = true, start = true, emphasis = [] }: Props) {
  const reduced = useReducedMotion();
  const Tag = motion[as];
  const lines = text.split("\n");
  const norm = (s: string) => s.toLowerCase().replace(/[.,!?]/g, "");
  const em = new Set(emphasis.map(norm));

  if (reduced) {
    const Plain = as;
    return <Plain className={className}>{lines.map((l, i) => <span key={i} className="block">{l}</span>)}</Plain>;
  }

  const parent: Variants = { hidden: {}, visible: { transition: { staggerChildren: stagger, delayChildren: delay } } };
  const trigger = inView ? { initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "0px 0px -12% 0px" } } : { initial: "hidden", animate: start ? "visible" : "hidden" };

  return (
    <Tag data-reveal className={className} variants={parent} {...trigger}>
      {lines.map((line, li) => (
        <span key={li} className="block">
          {line.split(" ").map((w, wi, arr) => (
            <span key={wi} className="inline-block overflow-hidden py-[0.08em] -my-[0.08em] align-top">
              <motion.span variants={word} className={cn("inline-block will-change-transform", em.has(norm(w)) && "italic-serif")}>
                {w}
                {wi < arr.length - 1 ? " " : ""}
              </motion.span>
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
