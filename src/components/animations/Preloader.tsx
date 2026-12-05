"use client";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useReducedMotion } from "motion/react";
import { useScrollLock } from "./SmoothScroll";
import { BrandMark } from "@/components/ui/BrandMark";
import { EASE_IN_OUT } from "@/lib/utils";

const PreloaderContext = createContext<boolean>(false);
/** `true` once the intro loader has finished (or was skipped). Use it to start hero animations. */
export const useIntroDone = () => useContext(PreloaderContext);

export function PreloaderProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const [done, setDone] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const counter = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useScrollLock(!done);

  useEffect(() => {
    const seen = sessionStorage.getItem("archora-loaded");
    // The intro film is a home-page moment: deep links (e.g. a project page from search) go straight to the content.
    if (seen || reduced || process.env.NEXT_PUBLIC_DISABLE_PRELOADER === "true" || window.location.pathname !== "/") {
      // Reads sessionStorage (external, client-only) on mount — cannot be derived during render without a hydration mismatch.
      /* eslint-disable react-hooks/set-state-in-effect */
      setDone(true);
      setGone(true);
      /* eslint-enable react-hooks/set-state-in-effect */
      return;
    }
    const controls = animate(0, 100, {
      duration: 1,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => {
        if (counter.current) counter.current.textContent = String(Math.round(v)).padStart(3, "0");
        if (bar.current) bar.current.style.transform = `scaleX(${v / 100})`;
      },
      onComplete: () => {
        sessionStorage.setItem("archora-loaded", "1");
        window.setTimeout(() => { setLeaving(true); setDone(true); }, 250);
      },
    });
    return () => controls.stop();
  }, [reduced]);

  return (
    <PreloaderContext.Provider value={done}>
      {children}
      {!gone && (
        <motion.div
          data-preloader
          role="status"
          aria-label="Loading The Fine Arch"
          initial={false}
          animate={{ y: leaving ? "-100%" : "0%" }}
          transition={{ duration: 0.95, ease: EASE_IN_OUT }}
          onAnimationComplete={() => leaving && setGone(true)}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#161c2b] p-6 text-[#f5f2eb] sm:p-10"
        >
          <span className="t-eyebrow">Architecture &amp; Interiors</span>
          <div className="flex items-end justify-between gap-6">
            <BrandMark variant="full" plate className="h-20 sm:h-28" />
            <span ref={counter} className="t-h3 tabular-nums" aria-hidden>000</span>
          </div>
          <span className="absolute inset-x-0 bottom-0 h-px bg-white/15"><span ref={bar} className="block h-full origin-left scale-x-0 bg-[#b59b7b]" /></span>
        </motion.div>
      )}
    </PreloaderContext.Provider>
  );
}
