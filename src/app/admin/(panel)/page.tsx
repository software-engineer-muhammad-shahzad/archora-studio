import Link from "next/link";
import { collectionDefs, collectionKeys } from "@/config/admin-collections";
import { authMode } from "@/lib/auth";
import { backendMode } from "@/lib/env";
import { listInquiries, listStored } from "@/services/store";

export default async function AdminDashboard() {
  const [counts, inquiries] = await Promise.all([
    Promise.all(collectionKeys.map(async (k) => [k, await listStored(k)] as const)),
    listInquiries().catch(() => []),
  ]);
  const newCount = inquiries.filter((i) => i.status === "new").length;

  return (
    <div className="max-w-4xl">
      <h1 className="t-h2">Dashboard</h1>
      <div className="mt-6 border border-line bg-surface p-4 text-sm" role="note">
        <p><strong>Storage:</strong> {backendMode === "supabase" ? "Supabase" : backendMode === "local" ? "Local file store (.data/store.json) — for development only" : "None configured — editing is disabled"}</p>
        <p><strong>Auth:</strong> {authMode === "supabase" ? "Supabase Auth (ADMIN_EMAILS allowlist)" : "Shared password"}</p>
        {backendMode === "local" && <p className="mt-2 text-muted">Configure Supabase (see README) for production, multi-user content management and image storage.</p>}
      </div>
      <ul className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {counts.map(([k, r]) => (
          <li key={k} className="bg-bg p-6">
            <Link href={`/admin/${k}`} className="block">
              <p className="t-eyebrow text-muted">{collectionDefs[k].label}</p>
              <p className="mt-2 font-serif text-5xl">{r.items.length}</p>
              {r.isSeed && <p className="mt-1 text-xs text-muted">built-in content</p>}
            </Link>
          </li>
        ))}
        <li className="bg-bg p-6"><Link href="/admin/inquiries" className="block"><p className="t-eyebrow text-muted">Inquiries</p><p className="mt-2 font-serif text-5xl">{inquiries.length}</p><p className="mt-1 text-xs text-muted">{newCount} new</p></Link></li>
      </ul>
    </div>
  );
}
