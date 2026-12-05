import { TLink } from "@/components/animations/PageTransition";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <TLink href="/" aria-label="Archora Studio — home" className={cn("group inline-flex items-baseline gap-2", className)}>
      <span className="font-serif text-[1.65rem] leading-none tracking-[-0.03em]">Archora</span>
      <span className="t-eyebrow hidden translate-y-[-2px] opacity-70 transition-opacity group-hover:opacity-100 sm:inline lg:hidden xl:inline">Studio</span>
    </TLink>
  );
}
