"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { TLink } from "@/components/animations/PageTransition";
import { navLinks } from "@/config/site";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname; // menu auto-closes on route change
  const setOpen = (v: boolean | ((o: boolean) => boolean)) => setOpenFor((cur) => ((typeof v === "function" ? v(cur === pathname) : v) ? pathname : null));
  const [hovered, setHovered] = useState<string | null>(null);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      const dy = y - lastY.current;
      if (y < 500) setHidden(false);
      else if (dy > 4) setHidden(true);
      else if (dy < -4) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Pages that open with a full-bleed dark image use light text until the bar gains a background.
  const overHero = !scrolled && !open && (pathname === "/" || pathname.startsWith("/projects/"));

  return (
    <>
      <motion.header
        animate={{ y: hidden && !open ? "-100%" : "0%" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-[60] border-b transition-[background-color,border-color,color,backdrop-filter] duration-500",
          scrolled && !open ? "border-line bg-bg/85 text-fg backdrop-blur-xl" : "border-transparent",
          overHero || open ? "text-white" : "text-fg",
        )}
      >
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-6 lg:h-24">
          <Logo plate={overHero || open ? true : "dark"} className={cn(open && "relative z-[60]")} />

          <nav aria-label="Primary" className="hidden lg:block" onMouseLeave={() => setHovered(null)}>
            <ul className="flex items-center gap-1">
              {navLinks.map((l) => {
                const active = isActive(pathname, l.href);
                return (
                  <li key={l.href} className="relative">
                    <TLink
                      href={l.href}
                      aria-current={active ? "page" : undefined}
                      onMouseEnter={() => setHovered(l.href)}
                      onFocus={() => setHovered(l.href)}
                      className="relative block px-3 py-3 text-[0.76rem] uppercase tracking-[0.14em] xl:px-4 xl:text-[0.78rem] xl:tracking-[0.16em]"
                    >
                      {l.label}
                      {(hovered ?? (active ? l.href : null)) === l.href && (
                        <motion.span layoutId="nav-indicator" aria-hidden transition={{ type: "spring", stiffness: 420, damping: 36 }} className="absolute inset-x-3 bottom-2 h-px bg-current xl:inset-x-4" />
                      )}
                    </TLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1 sm:gap-3">
            <ThemeToggle className={cn(open && "relative z-[60]")} />
            <TLink
              href="/contact#consultation"
              className="group hidden h-11 items-center gap-2 rounded-full border border-current px-5 text-[0.72rem] font-medium uppercase tracking-[0.14em] transition-colors hover:bg-accent hover:text-[#141414] md:inline-flex xl:px-6"
            >
              Book consultation
            </TLink>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative z-[60] grid size-11 place-items-center lg:hidden"
            >
              <span className="relative block h-3 w-7" aria-hidden>
                <span className={cn("absolute left-0 h-px w-full bg-current transition-all duration-500", open ? "top-1/2 rotate-45" : "top-0")} />
                <span className={cn("absolute left-0 top-1/2 h-px w-full bg-current transition-opacity duration-300", open && "opacity-0")} />
                <span className={cn("absolute left-0 h-px w-full bg-current transition-all duration-500", open ? "top-1/2 -rotate-45" : "bottom-0")} />
              </span>
            </button>
          </div>
        </div>
      </motion.header>
      <AnimatePresence>{open && <MobileMenu pathname={pathname} onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
}
