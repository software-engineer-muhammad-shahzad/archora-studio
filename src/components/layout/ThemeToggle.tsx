"use client";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { cn } from "@/lib/utils";

/** Both icons are always rendered; CSS (`dark:`) picks one — so there is no hydration mismatch. */
export function ThemeToggle({ className }: { className?: string }) {
  const { toggle } = useTheme();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      className={cn("relative grid size-11 place-items-center rounded-full transition-colors hover:bg-current/10", className)}
    >
      <Sun className="size-[18px] scale-100 rotate-0 transition-transform duration-500 dark:scale-0 dark:-rotate-90" aria-hidden />
      <Moon className="absolute size-[18px] scale-0 rotate-90 transition-transform duration-500 dark:scale-100 dark:rotate-0" aria-hidden />
    </button>
  );
}
