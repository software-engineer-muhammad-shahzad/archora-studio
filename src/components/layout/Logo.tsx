import { TLink } from "@/components/animations/PageTransition";
import { BrandMark } from "@/components/ui/BrandMark";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Brand lock-up in the logo's original colours. Over dark surfaces (hero photo, open menu, dark theme)
 * it sits on a single light tile so the navy stays visible.
 */
export function Logo({ className, plate }: { className?: string; plate?: boolean | "dark" }) {
  return (
    <TLink href="/" aria-label={`${siteConfig.name} — home`} className={cn("group inline-flex shrink-0 items-center", className)}>
      <span className={cn("inline-flex shrink-0 items-center gap-3 rounded-md", plate === true && "bg-[#f7f7f7] px-2.5 py-1.5", plate === "dark" && "dark:bg-[#f7f7f7] dark:px-2.5 dark:py-1.5")}>
        <BrandMark variant="mark" className="h-7 transition-transform duration-500 group-hover:scale-105 lg:h-8" />
        <span className="hidden shrink-0 sm:block lg:hidden xl:block"><BrandMark variant="wordmark" className="h-[0.8rem]" /></span>
      </span>
    </TLink>
  );
}
