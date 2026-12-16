import { createBrowserClient } from "@supabase/ssr";

/**
 * Create a Supabase client for use in browser components.
 * Safe to call before env vars are configured; returns null when Supabase
 * is not yet set up so the app remains runnable locally.
 */
export function createSupabaseBrowserClient() {
  if (typeof window === "undefined") return null;

  const supabaseUrl =
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || "";
  const supabaseAnonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() || "";

  if (!supabaseUrl || !supabaseAnonKey) return null;

  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}

/**
 * Helper to check whether Supabase is configured.
 */
export function isSupabaseConfigured(): boolean {
  if (typeof window !== "undefined") {
    return Boolean(
      process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim()
    );
  }
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim()
  );
}
