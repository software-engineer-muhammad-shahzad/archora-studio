"use client";
import { useSyncExternalStore } from "react";

/** Current year without breaking static prerendering (server snapshot is a fixed value). */
export function Year() {
  const year = useSyncExternalStore(() => () => {}, () => new Date().getFullYear(), () => 2026);
  return <>{year}</>;
}
