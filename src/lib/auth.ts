import "server-only";
import { createHmac, timingSafeEqual, createHash } from "node:crypto";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { env, isSupabaseConfigured } from "@/lib/env";
import { supabaseAnon } from "@/services/supabase";

/**
 * Admin authentication.
 *  - Supabase mode: email + password via Supabase Auth; the signed-in email must be listed in ADMIN_EMAILS.
 *  - Demo mode: single shared ADMIN_PASSWORD, session is an HMAC-signed, expiring cookie.
 */

const COOKIE = "archora_admin";
const SESSION_HOURS = 8;

export type AuthMode = "supabase" | "demo" | "disabled";
export const authMode: AuthMode = isSupabaseConfigured && env.adminEmails.length > 0 ? "supabase" : env.adminPassword ? "demo" : "disabled";

const secret = () => env.sessionSecret ?? createHash("sha256").update(`archora:${env.adminPassword ?? ""}`).digest("hex");
const sign = (payload: string) => createHmac("sha256", secret()).update(payload).digest("hex");

function safeEqual(a: string, b: string) {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

export async function signIn(email: string, password: string): Promise<{ ok: true } | { ok: false; error: string }> {
  const jar = await cookies();
  const secure = process.env.NODE_ENV === "production";
  const base = { httpOnly: true, sameSite: "lax" as const, secure, path: "/" };

  if (authMode === "supabase") {
    const { data, error } = await supabaseAnon().auth.signInWithPassword({ email, password });
    if (error || !data.session || !env.adminEmails.includes((data.user?.email ?? "").toLowerCase())) return { ok: false, error: "Invalid credentials." };
    jar.set(COOKIE, data.session.access_token, { ...base, maxAge: Math.min(data.session.expires_in ?? 3600, SESSION_HOURS * 3600) });
    return { ok: true };
  }
  if (authMode === "demo") {
    if (!safeEqual(password, env.adminPassword!)) return { ok: false, error: "Invalid credentials." };
    const exp = Date.now() + SESSION_HOURS * 3600_000;
    jar.set(COOKIE, `${exp}.${sign(String(exp))}`, { ...base, maxAge: SESSION_HOURS * 3600 });
    return { ok: true };
  }
  return { ok: false, error: "Admin is not configured. Set ADMIN_PASSWORD (demo) or Supabase + ADMIN_EMAILS." };
}

export async function signOut() {
  (await cookies()).delete(COOKIE);
}

/** Returns the admin identity, or null if there is no valid session. */
export async function getAdmin(): Promise<{ email: string } | null> {
  await connection(); // opt into request-time rendering (session expiry compares against the current time)
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  if (authMode === "demo") {
    const [exp, sig] = token.split(".");
    if (!exp || !sig || Number(exp) < Date.now() || !safeEqual(sig, sign(exp))) return null;
    return { email: "demo-admin" };
  }
  if (authMode === "supabase") {
    const { data, error } = await supabaseAnon().auth.getUser(token);
    const email = data.user?.email?.toLowerCase();
    if (error || !email || !env.adminEmails.includes(email)) return null;
    return { email };
  }
  return null;
}

/** Server-side authorization gate — call at the top of every admin page and Server Action. */
export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}
