import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/admin";

/** Admin listing publish/suspend action. */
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
  if (status !== "published" && status !== "suspended") {
    return NextResponse.json({ error: "Only publish or suspend is allowed." }, { status: 400 });
  }

  const { error } = await ctx.admin
    .from("listings")
    .update({ status })
    .eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 503 });
  }

  await ctx.admin.from("audit_logs").insert({
    user_id: ctx.user?.id ?? null,
    action: status === "suspended" ? "admin_listing_suspended" : "admin_listing_published",
    details: { listing_id: id },
  });

  return NextResponse.json({ ok: true, status });
}
