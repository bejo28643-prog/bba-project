import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { registerSchema } from "@/lib/auth/validation";

/**
 * Server-side registration.
 *
 * Supabase projects with email confirmation enabled send a confirmation
 * email on signUp. Free-tier projects have a very low email send limit, so
 * signups start failing with "email rate limit exceeded". This route creates
 * the account with the service-role key and confirms it immediately, which
 * means no email is sent and the user can sign in right away.
 */
export async function POST(request: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !serviceKey) {
    return NextResponse.json(
      { error: "Supabase is not configured. Add your keys to .env.local and restart the dev server." },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Please check your details." },
      { status: 400 },
    );
  }

  const { fullName, email, password } = parsed.data;
  const normalisedEmail = email.trim().toLowerCase();
  const metadata = { full_name: fullName, display_name: fullName };

  const admin = createClient(url, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const { data, error } = await admin.auth.admin.createUser({
    email: normalisedEmail,
    password,
    email_confirm: true,
    user_metadata: metadata,
  });

  if (error) {
    const alreadyExists = /already registered|already exists|duplicate/i.test(error.message);

    if (alreadyExists) {
      // A previous attempt may have created an unconfirmed account. Reuse it
      // so the user can set their password and sign in without an email.
      const { data: listed } = await admin.auth.admin.listUsers({ page: 1, perPage: 1000 });
      const existing = listed?.users.find(
        (u) => u.email?.toLowerCase() === normalisedEmail,
      );

      if (existing) {
        const { error: updateError } = await admin.auth.admin.updateUserById(existing.id, {
          password,
          email_confirm: true,
          user_metadata: metadata,
        });
        if (updateError) {
          return NextResponse.json({ error: updateError.message }, { status: 400 });
        }
        return NextResponse.json({ ok: true, reused: true });
      }
    }

    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true, userId: data.user?.id });
}
