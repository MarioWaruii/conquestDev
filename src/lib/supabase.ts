import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const rawUrl = import.meta.env.VITE_SUPABASE_URL;
const rawAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const supabaseUrl = typeof rawUrl === "string" ? rawUrl.trim() : "";
const supabaseAnonKey = typeof rawAnonKey === "string" ? rawAnonKey.trim() : "";

const isValidHttpUrl = /^https?:\/\//i.test(supabaseUrl);

/** True when both `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set. */
export const isSupabaseConfigured = Boolean(isValidHttpUrl && supabaseAnonKey);

/**
 * Shared Supabase client (browser-safe anon key only; never use the service-role key here).
 * `null` when env vars are not configured yet so the app can still run with localStorage.
 */
export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;
