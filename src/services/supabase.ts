import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { env } from "@/lib/env";

const opts = { auth: { persistSession: false, autoRefreshToken: false } } as const;

/** Anon client — subject to Row Level Security (published content only). */
export function supabaseAnon(): SupabaseClient {
  return createClient(env.supabaseUrl!, env.supabaseAnonKey!, opts);
}

/** Service-role client — bypasses RLS. Server-side only, always behind an authorization check. */
export function supabaseAdmin(): SupabaseClient {
  return createClient(env.supabaseUrl!, env.supabaseServiceKey!, opts);
}
