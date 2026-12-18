import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Create a Supabase server client using Next.js cookies.
 * Returns null when Supabase env vars are not configured so the app
 * remains runnable locally before credentials exist.
 *
 * Must be called inside an async Server Component or route handler because
 * Next.js 15's cookies() is async.
 */
export async function createSupabaseServerClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!supabaseUrl || !supabaseAnonKey) return null;

  const cookieStore = await cookies();

  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      get(name: string) {
        return cookieStore.get(name)?.value;
      },
      // Server Components cannot write cookies. Supabase may try to refresh
      // a session while reading; ignore that write and use the current token.
      set(name: string, value: string, options: CookieOptions) {
        try {
          cookieStore.set({ name, value, ...options });
        } catch {
          // Expected in Server Components — cookies are read-only there.
        }
      },
      remove(name: string, options: CookieOptions) {
        try {
          cookieStore.set({ name, value: "", ...options });
        } catch {
          // Expected in Server Components — cookies are read-only there.
        }
      },
    },
  });
}
