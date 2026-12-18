import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { todayIso } from "@/lib/format";

/** Persist a borrower's "can't find it" request. */
export async function POST(request: Request) {
  const admin = createSupabaseAdminClient();
  const sessionClient = await createSupabaseServerClient();

  if (!admin || !sessionClient) {
    return NextResponse.json(
      { error: "Supabase is not configured. Add your keys to .env.local and restart the dev server." },
      { status: 503 },
    );
  }

  const {
    data: { user },
  } = await sessionClient.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Sign in before posting a request." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const payload = body as Record<string, unknown>;
  const itemName = typeof payload.itemName === "string" ? payload.itemName.trim().slice(0, 200) : "";
  const neededFrom = typeof payload.neededFrom === "string" ? payload.neededFrom.trim() : "";
  const neededTo = typeof payload.neededTo === "string" ? payload.neededTo.trim() : "";
  const city = typeof payload.city === "string" ? payload.city.trim() : "";

  if (!itemName) {
    return NextResponse.json({ error: "Tell us what you need." }, { status: 400 });
  }

  const datePattern = /^\d{4}-\d{2}-\d{2}$/;
  if (neededFrom && (!datePattern.test(neededFrom) || neededFrom < todayIso())) {
    return NextResponse.json({ error: "Choose a valid start date." }, { status: 400 });
  }
  if (neededTo && (!datePattern.test(neededTo) || (neededFrom && neededTo < neededFrom))) {
    return NextResponse.json({ error: "Choose a valid end date." }, { status: 400 });
  }
  if (city && !["Islamabad", "Rawalpindi"].includes(city)) {
    return NextResponse.json({ error: "Choose a supported city." }, { status: 400 });
  }

  const { data: inserted, error } = await admin
    .from("product_requests")
    .insert({
      requester_id: user.id,
      item_name: itemName,
      needed_from: neededFrom || null,
      needed_to: neededTo || null,
      city: city || null,
      status: "open",
    })
    .select("id")
    .single();

  if (error || !inserted) {
    return NextResponse.json(
      { error: error?.message ?? "Could not save your request." },
      { status: 503 },
    );
  }

  await admin.from("audit_logs").insert({
    user_id: user.id,
    action: "product_request_created",
    details: { request_id: inserted.id, item_name: itemName },
  });

  return NextResponse.json({ ok: true, requestId: inserted.id });
}
