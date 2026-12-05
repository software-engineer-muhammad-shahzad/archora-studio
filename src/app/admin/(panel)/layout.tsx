import Link from "next/link";
import type { ReactNode } from "react";
import { BrandMark } from "@/components/ui/BrandMark";
import { logoutAction } from "../actions";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { collectionDefs, collectionKeys } from "@/config/admin-collections";
import { requireAdmin } from "@/lib/auth";

export default async function PanelLayout({ children }: { children: ReactNode }) {
  const admin = await requireAdmin();
  const link = "block px-3 py-2 text-sm hover:bg-line";
  return (
    <div className="grid min-h-svh md:grid-cols-[14rem_1fr]">
      <aside className="border-b border-line p-4 md:border-b-0 md:border-r">
        <BrandMark variant="mark" plate="dark" className="h-8" />
        <p className="t-eyebrow mb-6 text-muted">Admin</p>
        <nav aria-label="Admin" className="flex flex-wrap gap-1 md:block">
          <Link href="/admin" className={link}>Dashboard</Link>
          {collectionKeys.map((k) => <Link key={k} href={`/admin/${k}`} className={link}>{collectionDefs[k].label}</Link>)}
          <Link href="/admin/inquiries" className={link}>Inquiries</Link>
          <Link href="/" target="_blank" className={link}>View site ↗</Link>
        </nav>
        <div className="mt-6 flex items-center justify-between gap-2 border-t border-line pt-4 text-xs text-muted">
          <span className="truncate">{admin.email}</span>
          <ThemeToggle className="size-9" />
        </div>
        <form action={logoutAction} className="mt-2"><button type="submit" className="px-3 py-2 text-sm underline">Sign out</button></form>
      </aside>
      <div className="min-w-0 p-6 md:p-10">{children}</div>
    </div>
  );
}
