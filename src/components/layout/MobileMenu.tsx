"use client";
import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { TLink } from "@/components/animations/PageTransition";
import { useScrollLock } from "@/components/animations/SmoothScroll";
import { navLinks, siteConfig, whatsappLink } from "@/config/site";
import { EASE_IN_OUT, EASE_OUT_EXPO } from "@/lib/utils";

/** Full-screen mobile navigation: clip-path curtain + staggered links, focus-trapped, Esc to close. */
export function MobileMenu({ pathname, onClose }: { pathname: string; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollLock(true);

  useEffect(() => {
    const el = ref.current!;
    const previous = document.activeElement as HTMLElement | null;
    const focusables = () => Array.from(el.querySelectorAll<HTMLElement>("a[href],button:not([disabled])"));
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab") return;
      const f = focusables();
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); previous?.focus(); };
  }, [onClose]);

  return (
    <motion.div
      ref={ref}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.8, ease: EASE_IN_OUT }}
      className="fixed inset-0 z-[55] flex flex-col overflow-y-auto bg-[#161c2b] px-6 pb-8 pt-28 text-[#f5f2eb] lg:hidden"
    >
      <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center">
        <ul className="flex flex-col">
          {navLinks.map((l, i) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <li key={l.href} className="overflow-hidden border-b border-white/10">
                <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay: 0.25 + i * 0.07 }}>
                  <TLink href={l.href} onClick={onClose} aria-current={active ? "page" : undefined} className="flex items-baseline justify-between py-3 font-serif text-[clamp(2.4rem,11vw,4rem)] leading-tight tracking-tight">
                    <span className={active ? "italic" : ""}>{l.label}</span>
                    <span className="text-xs tracking-widest text-white/50">0{i + 1}</span>
                  </TLink>
                </motion.div>
              </li>
            );
          })}
        </ul>
      </nav>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 0.7 }} className="mt-8 flex flex-col gap-2 text-sm text-white/70">
        <a href={`mailto:${siteConfig.contact.email}`} className="link-underline w-fit">{siteConfig.contact.email}</a>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${siteConfig.contact.phone}`} className="link-underline w-fit">{siteConfig.contact.phone}</a>
        <div className="mt-3 flex gap-6">
          <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="link-underline">Instagram</a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-underline">WhatsApp</a>
        </div>
      </motion.div>
    </motion.div>
  );
}
