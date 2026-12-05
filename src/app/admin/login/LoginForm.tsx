"use client";
import { useActionState } from "react";
import { loginAction, type FormState } from "../actions";

const input = "w-full border border-line bg-bg px-3 py-3 text-sm outline-none focus:border-fg";

export function LoginForm({ mode }: { mode: "supabase" | "demo" }) {
  const [state, action, pending] = useActionState<FormState, FormData>(loginAction, {});
  return (
    <form action={action} className="mt-6 space-y-5">
      {mode === "supabase" && (
        <div><label htmlFor="email" className="t-eyebrow mb-2 block text-muted">Email</label><input id="email" name="email" type="email" autoComplete="username" required className={input} /></div>
      )}
      <div><label htmlFor="password" className="t-eyebrow mb-2 block text-muted">Password</label><input id="password" name="password" type="password" autoComplete="current-password" required className={input} /></div>
      {state.error && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{state.error}</p>}
      <button type="submit" disabled={pending} className="w-full bg-fg py-3 text-sm text-bg disabled:opacity-50">{pending ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}
