"use client";
import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

interface Props { value: number; suffix?: string; prefix?: string; duration?: number; className?: string }

/** Animated number counter, triggered on first view. Shows the final value for reduced motion / no JS. */
export function Counter({ value, suffix = "", prefix = "", duration = 2, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!inView || reduced || !ref.current) return;
    const el = ref.current;
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => { el.textContent = `${prefix}${Math.round(v)}${suffix}`; },
    });
    return () => controls.stop();
  }, [inView, reduced, value, suffix, prefix, duration]);

  return <span ref={ref} className={className} aria-label={`${prefix}${value}${suffix}`}>{`${prefix}${value}${suffix}`}</span>;
}
