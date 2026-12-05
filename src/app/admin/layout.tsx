import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";

export const metadata: Metadata = { title: { default: "Admin", template: "%s | Archora Admin" }, robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <Suspense fallback={<p className="p-10 text-sm text-muted">Loading…</p>}>{children}</Suspense>;
}
