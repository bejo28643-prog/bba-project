import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/admin";

/** Admin issue resolution action. Deposit deductions are never automatic. */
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

  const status = (body as Record<string, unknown>).status;
  if (!["under-review", "resolved", "rejected"].includes(String(status))) {
    return NextResponse.json({ error: "Invalid review status." }, { status: 400 });
  }

  const { error } = await ctx.admin
    .from("issues")
    .update({
      status,
      reviewed_by: ctx.user?.id ?? null,
      reviewed_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 503 });
  }

  await ctx.admin.from("audit_logs").insert({
    user_id: ctx.user?.id ?? null,
    action: "admin_issue_reviewed",
    details: { issue_id: id, status },
  });

  return NextResponse.json({ ok: true, status });
}
