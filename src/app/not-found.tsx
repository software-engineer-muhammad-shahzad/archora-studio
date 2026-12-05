import type { Metadata } from "next";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { NotFoundView } from "@/components/sections/NotFoundView";

/** Global 404 (unmatched URLs) — rendered outside the (site) group, so it brings its own chrome. */
export default function GlobalNotFound() {
  return (
    <SiteChrome>
      <NotFoundView />
    </SiteChrome>
  );
}

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };
