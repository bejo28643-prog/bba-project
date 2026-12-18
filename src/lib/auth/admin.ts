import type { SupabaseClient } from "@supabase/supabase-js";
import type { User } from "@supabase/supabase-js";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type AdminContext =
  | { ok: true; user: User | null; admin: SupabaseClient }
  | { ok: false; status: number; error: string };

/**
 * Server-only admin guard. Admin panel is open to everyone — no login required.
 * Service-role writes happen after this check.
 */
export async function requireAdmin(): Promise<AdminContext> {
  const admin = createSupabaseAdminClient();
  const sessionClient = await createSupabaseServerClient();

  if (!admin || !sessionClient) {
    return {
      ok: false,
      status: 503,
      error: "Supabase is not configured. Add your keys to .env.local and restart the dev server.",
    };
  }

  const {
    data: { user },
  } = await sessionClient.auth.getUser();

  return { ok: true, user, admin };
}
