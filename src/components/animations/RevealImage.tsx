"use client";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn, EASE_IN_OUT, EASE_OUT_EXPO } from "@/lib/utils";

interface Props {
  children: ReactNode;
  className?: string;
  /** Tailwind bg class for the curtain — match the surface behind the image. */
  curtain?: string;
  delay?: number;
  origin?: "top" | "bottom" | "left" | "right";
}

/** Masked reveal: a curtain scales away (transform only) while the content settles from 1.2× to 1×. */
export function RevealImage({ children, className, curtain = "bg-bg", delay = 0, origin = "bottom" }: Props) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={cn("relative overflow-hidden", className)}>{children}</div>;
  const horizontal = origin === "left" || origin === "right";
  const originClass = { top: "origin-top", bottom: "origin-bottom", left: "origin-left", right: "origin-right" }[origin];
  const hidden = horizontal ? { scaleX: 1 } : { scaleY: 1 };
  const shown = horizontal ? { scaleX: 0 } : { scaleY: 0 };
  return (
    <motion.div data-reveal className={cn("relative overflow-hidden", className)} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "0px 0px -10% 0px" }}>
      <motion.div
        variants={{ hidden, visible: { ...shown, transition: { duration: 1.1, ease: EASE_IN_OUT, delay } } }}
        className={cn("absolute inset-0 z-10", curtain, originClass)}
        aria-hidden
      />
      <motion.div
        className="size-full"
        variants={{ hidden: { scale: 1.2 }, visible: { scale: 1, transition: { duration: 1.6, ease: EASE_OUT_EXPO, delay } } }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
