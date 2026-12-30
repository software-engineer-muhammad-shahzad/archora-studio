import { LoginForm } from "./LoginForm";
import { authMode } from "@/lib/auth";
import { backendMode } from "@/lib/env";

export default function LoginPage() {
  return (
    <main className="grid min-h-svh place-items-center p-6">
      <div className="w-full max-w-md border border-line bg-surface p-8">
        <p className="t-eyebrow text-accent-ink">The Fine Arch</p>
        <h1 className="t-h3 mt-2">Admin sign in</h1>
        {authMode === "disabled" ? (
          <div className="mt-6 space-y-3 text-sm text-muted" role="alert">
            <p>Admin is not configured. Set <code>ADMIN_PASSWORD</code> for local password sign-in, or configure Supabase and <code>ADMIN_EMAILS</code> (see README).</p>
          </div>
        ) : (
          <LoginForm mode={authMode} />
        )}
        <p className="mt-6 text-xs text-muted">Auth: {authMode} · Storage: {backendMode}</p>
      </div>
    </main>
  );
}
