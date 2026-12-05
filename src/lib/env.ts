import "server-only";

/** Server-side environment flags. Never import this file from a Client Component. */
export const env = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  supabaseServiceKey: process.env.SUPABASE_SERVICE_ROLE_KEY, // server only — never prefix with NEXT_PUBLIC_
  adminEmails: (process.env.ADMIN_EMAILS ?? "").split(",").map((e) => e.trim().toLowerCase()).filter(Boolean),
  adminPassword: process.env.ADMIN_PASSWORD,
  sessionSecret: process.env.ADMIN_SESSION_SECRET,
  resendKey: process.env.RESEND_API_KEY,
  contactTo: process.env.CONTACT_TO_EMAIL,
  contactFrom: process.env.CONTACT_FROM_EMAIL ?? "Archora Studio <onboarding@resend.dev>",
} as const;

export const isSupabaseConfigured = Boolean(env.supabaseUrl && env.supabaseAnonKey && env.supabaseServiceKey);

/** Local JSON store (`.data/store.json`) is only allowed for development/demo unless explicitly enabled. */
export const isLocalStoreAllowed = process.env.NODE_ENV !== "production" || process.env.ENABLE_LOCAL_STORE === "true";

export type BackendMode = "supabase" | "local" | "none";
export const backendMode: BackendMode = isSupabaseConfigured ? "supabase" : isLocalStoreAllowed ? "local" : "none";
