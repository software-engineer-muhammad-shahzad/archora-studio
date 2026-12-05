"use client";
import { createContext, forwardRef, useCallback, useContext, useEffect, useMemo, useRef, useState, type ComponentProps, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, useAnimationControls, useReducedMotion } from "motion/react";
import { useScroll } from "./SmoothScroll";
import { ScrollTrigger } from "@/lib/gsap";
import { EASE_IN_OUT } from "@/lib/utils";

interface TransitionCtx { navigate: (href: string) => void }
const TransitionContext = createContext<TransitionCtx | null>(null);

const labelFor = (href: string) => {
  const seg = href.split("#")[0].split("?")[0].split("/").filter(Boolean);
  if (seg.length === 0) return "Home";
  if (seg[0] === "projects" && seg.length > 1) return "Project";
  if (seg[0] === "journal" && seg.length > 1) return "Journal";
  return seg[0].charAt(0).toUpperCase() + seg[0].slice(1);
};

/** Cinematic curtain transition between routes. Falls back to instant navigation for reduced motion. */
export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const { scrollTo } = useScroll();
  const controls = useAnimationControls();
  const [label, setLabel] = useState("");
  const busy = useRef(false);
  const safety = useRef<number | undefined>(undefined);
  const prevPath = useRef(pathname);

  const reveal = useCallback(async () => {
    window.clearTimeout(safety.current);
    scrollTo(0, { immediate: true });
    await controls.start({ y: "-100%", transition: { duration: 0.8, ease: EASE_IN_OUT, delay: 0.12 } });
    controls.set({ y: "100%" });
    busy.current = false;
    ScrollTrigger.refresh();
  }, [controls, scrollTo]);

  useEffect(() => {
    controls.set({ y: "100%" });
  }, [controls]);

  useEffect(() => {
    if (prevPath.current !== pathname) {
      prevPath.current = pathname;
      if (busy.current) void reveal();
      else scrollTo(0, { immediate: true });
    }
  }, [pathname, reveal, scrollTo]);

  const navigate = useCallback(
    async (href: string) => {
      const [path, hash] = href.split("#");
      const samePage = (path === "" || path === pathname) && !href.startsWith("http");
      if (samePage) {
        if (hash) scrollTo(`#${hash}`, { offset: -90 });
        else scrollTo(0);
        return;
      }
      if (busy.current) return;
      if (reduced) {
        router.push(href);
        return;
      }
      busy.current = true;
      setLabel(labelFor(href));
      await controls.start({ y: "0%", transition: { duration: 0.7, ease: EASE_IN_OUT } });
      router.push(href);
      safety.current = window.setTimeout(() => void reveal(), 4000);
    },
    [controls, pathname, reduced, reveal, router, scrollTo],
  );

  const value = useMemo(() => ({ navigate }), [navigate]);

  return (
    <TransitionContext.Provider value={value}>
      {children}
      <motion.div
        aria-hidden
        initial={{ y: "100%" }}
        animate={controls}
        className="pointer-events-none fixed inset-0 z-[80] grid place-items-center bg-[#161c2b] text-[#f5f2eb] will-change-transform"
        style={{ visibility: reduced ? "hidden" : "visible" }}
      >
        <span className="t-h2 italic-serif">{label}</span>
      </motion.div>
    </TransitionContext.Provider>
  );
}

type TLinkProps = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/** Drop-in `next/link` replacement that plays the page transition for internal navigation. */
export const TLink = forwardRef<HTMLAnchorElement, TLinkProps>(function TLink({ href, onClick, target, ...rest }, ref) {
  const ctx = useContext(TransitionContext);
  const external = /^(https?:|mailto:|tel:)/.test(href);
  return (
    <Link
      ref={ref}
      href={href}
      target={target}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || !ctx || external || target === "_blank") return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        ctx.navigate(href);
      }}
    />
  );
});
