"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface ScrollCtx {
  scrollTo: (target: number | string | HTMLElement, opts?: { immediate?: boolean; offset?: number }) => void;
  lock: () => void;
  unlock: () => void;
}
const ScrollContext = createContext<ScrollCtx | null>(null);

/**
 * Lenis smooth scrolling, driven by GSAP's ticker so Lenis, ScrollTrigger and GSAP share a single
 * requestAnimationFrame loop (no conflict between libraries). Disabled for prefers-reduced-motion.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const locks = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    if (locks.current > 0) lenis.stop();
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback<ScrollCtx["scrollTo"]>((target, opts) => {
    const lenis = lenisRef.current;
    if (lenis) lenis.scrollTo(target, { immediate: opts?.immediate, offset: opts?.offset ?? 0 });
    else if (typeof target === "number") window.scrollTo({ top: target, behavior: opts?.immediate ? "instant" : "smooth" });
    else {
      const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
      el?.scrollIntoView({ behavior: opts?.immediate ? "instant" : "smooth" });
    }
  }, []);

  const lock = useCallback(() => {
    locks.current += 1;
    lenisRef.current?.stop();
    document.documentElement.style.overflow = "hidden";
  }, []);
  const unlock = useCallback(() => {
    locks.current = Math.max(0, locks.current - 1);
    if (locks.current === 0) {
      lenisRef.current?.start();
      document.documentElement.style.overflow = "";
    }
  }, []);

  const value = useMemo(() => ({ scrollTo, lock, unlock }), [scrollTo, lock, unlock]);
  return <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>;
}

export function useScroll() {
  const ctx = useContext(ScrollContext);
  if (!ctx) throw new Error("useScroll must be used inside <SmoothScroll>");
  return ctx;
}

/** Locks page scroll while `active` (menus, modals, preloader). Cleans up on unmount. */
export function useScrollLock(active: boolean) {
  const { lock, unlock } = useScroll();
  useEffect(() => {
    if (!active) return;
    lock();
    return unlock;
  }, [active, lock, unlock]);
}
