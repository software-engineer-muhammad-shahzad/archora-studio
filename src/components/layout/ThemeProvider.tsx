"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore, type ReactNode } from "react";

export type ThemeChoice = "light" | "dark" | "system";
const KEY = "archora-theme";

/** Inline script (runs before first paint) — prevents theme flash and hydration mismatch. */
export const themeScript = `(function(){try{var d=document.documentElement,t=localStorage.getItem('${KEY}')||'system',k=t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);d.classList.toggle('dark',k);d.style.colorScheme=k?'dark':'light';if(sessionStorage.getItem('archora-loaded'))d.setAttribute('data-preloaded','')}catch(e){}})();`;

interface Ctx { theme: ThemeChoice; resolved: "light" | "dark"; setTheme: (t: ThemeChoice) => void; toggle: () => void }
const ThemeContext = createContext<Ctx | null>(null);

const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", cb);
  return () => { listeners.delete(cb); window.removeEventListener("storage", cb); mq.removeEventListener("change", cb); };
};
const readChoice = (): ThemeChoice => { try { return (localStorage.getItem(KEY) as ThemeChoice) || "system"; } catch { return "system"; } };
const readResolved = (): "light" | "dark" => (document.documentElement.classList.contains("dark") ? "dark" : "light");

function apply(choice: ThemeChoice, animate: boolean) {
  const root = document.documentElement;
  const dark = choice === "dark" || (choice === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  if (animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.classList.add("theme-transition");
    window.setTimeout(() => root.classList.remove("theme-transition"), 600);
  }
  root.classList.toggle("dark", dark);
  root.style.colorScheme = dark ? "dark" : "light";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribe, readChoice, () => "system" as ThemeChoice);
  const resolved = useSyncExternalStore(subscribe, readResolved, () => "light" as "light" | "dark");

  useEffect(() => {
    // keep DOM in sync when the OS preference changes while on "system"
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => { if (readChoice() === "system") { apply("system", true); listeners.forEach((l) => l()); } };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const setTheme = useCallback((t: ThemeChoice) => {
    try { localStorage.setItem(KEY, t); } catch { /* storage unavailable */ }
    apply(t, true);
    listeners.forEach((l) => l());
  }, []);
  const toggle = useCallback(() => setTheme(readResolved() === "dark" ? "light" : "dark"), [setTheme]);

  const value = useMemo(() => ({ theme, resolved, setTheme, toggle }), [theme, resolved, setTheme, toggle]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}
