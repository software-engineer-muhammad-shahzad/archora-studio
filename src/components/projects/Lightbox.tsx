"use client";
import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useScrollLock } from "@/components/animations/SmoothScroll";
import { EASE_OUT_EXPO } from "@/lib/utils";

interface Props { images: string[]; index: number | null; title: string; onChange: (i: number | null) => void }

/** Full-screen image viewer: keyboard (←/→/Esc), swipe, focus trap + restore, scroll lock. */
export function Lightbox({ images, index, title, onChange }: Props) {
  const open = index !== null;
  const ref = useRef<HTMLDivElement>(null);
  useScrollLock(open);

  const step = useCallback((d: number) => onChange(index === null ? null : (index + d + images.length) % images.length), [index, images.length, onChange]);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Tab") {
        const f = Array.from(ref.current?.querySelectorAll<HTMLElement>("button") ?? []);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); previous?.focus(); };
  }, [open, step, onChange]);

  return (
    <AnimatePresence>
      {index !== null && (
        <motion.div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label={`${title} — image gallery`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[90] flex flex-col bg-[#0e1320]/95 text-white"
        >
          <div className="flex items-center justify-between p-4 sm:p-6">
            <p className="text-sm tabular-nums" aria-live="polite">{String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</p>
            <button type="button" onClick={() => onChange(null)} aria-label="Close gallery" className="grid size-12 place-items-center rounded-full border border-white/30 transition-colors hover:bg-white hover:text-black"><X className="size-5" aria-hidden /></button>
          </div>

          <div className="relative min-h-0 flex-1">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={(_, info) => { if (info.offset.x < -80) step(1); else if (info.offset.x > 80) step(-1); }}
                className="absolute inset-x-4 inset-y-0 sm:inset-x-20"
              >
                <Image src={images[index]} alt={`${title} — image ${index + 1} of ${images.length}`} fill sizes="100vw" className="pointer-events-none object-contain" priority />
              </motion.div>
            </AnimatePresence>
            {images.length > 1 && (
              <>
                <button type="button" onClick={() => step(-1)} aria-label="Previous image" className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/40 transition-colors hover:bg-white hover:text-black sm:left-5"><ArrowLeft className="size-5" aria-hidden /></button>
                <button type="button" onClick={() => step(1)} aria-label="Next image" className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/40 transition-colors hover:bg-white hover:text-black sm:right-5"><ArrowRight className="size-5" aria-hidden /></button>
              </>
            )}
          </div>
          <p className="p-4 text-center text-xs uppercase tracking-[0.2em] text-white/60 sm:p-6">{title}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
