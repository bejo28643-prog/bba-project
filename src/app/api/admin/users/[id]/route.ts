import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/admin";

/** Admin user suspend/activate action. */
export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const ctx = await requireAdmin();
  if (!ctx.ok) return NextResponse.json({ error: ctx.error }, { status: ctx.status });

  const { id } = await context.params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const action = (body as Record<string, unknown>).action;
  if (action !== "suspend" && action !== "activate") {
    return NextResponse.json({ error: "Only suspend or activate is allowed." }, { status: 400 });
  }

  const status = action === "suspend" ? "suspended" : "active";
  const { error } = await ctx.admin
    .from("profiles")
    .update({ status })
    .eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 503 });
  }

  const { error: authError } = await ctx.admin.auth.admin.updateUserById(id, {
    ban_duration: action === "suspend" ? "876000h" : "none",
  });

  if (authError) {
    // Keep the profile change but tell the caller that auth was not updated.
    await ctx.admin.from("audit_logs").insert({
      user_id: ctx.user?.id ?? null,
      action: "admin_user_status_partial",
      details: { user_id: id, status, auth_error: authError.message },
    });
    return NextResponse.json(
      { error: `Profile updated, but sign-in control failed: ${authError.message}` },
      { status: 502 },
    );
  }

  await ctx.admin.from("audit_logs").insert({
    user_id: ctx.user?.id ?? null,
    action: action === "suspend" ? "admin_user_suspended" : "admin_user_activated",
    details: { user_id: id },
  });

  return NextResponse.json({ ok: true, status });
}
