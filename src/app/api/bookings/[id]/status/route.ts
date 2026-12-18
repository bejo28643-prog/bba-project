import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

/** Lender-only booking decision. The caller must own the booked listing. */
export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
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
    return NextResponse.json({ error: "Sign in to manage bookings." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const status = (body as Record<string, unknown>).status;
  if (status !== "accepted" && status !== "cancelled") {
    return NextResponse.json({ error: "Only accept or decline is allowed." }, { status: 400 });
  }

  const { data: booking, error: bookingError } = await admin
    .from("bookings")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (bookingError) {
    return NextResponse.json({ error: `Lookup failed: ${bookingError.message}` }, { status: 503 });
  }
  if (!booking) {
    return NextResponse.json({ error: "Booking not found." }, { status: 404 });
  }

  const { data: listing, error: listingError } = await admin
    .from("listings")
    .select("owner_id")
    .eq("id", booking.listing_id)
    .maybeSingle();

  if (listingError) {
    return NextResponse.json({ error: `Listing lookup failed: ${listingError.message}` }, { status: 503 });
  }
  if (!listing || listing.owner_id !== user.id) {
    return NextResponse.json({ error: "You do not own this listing." }, { status: 403 });
  }
  if (booking.status !== "pending") {
    return NextResponse.json({ error: "Only pending requests can be accepted or declined." }, { status: 409 });
  }

  const { error: updateError } = await admin
    .from("bookings")
    .update({ status })
    .eq("id", id);

  if (updateError) {
    return NextResponse.json({ error: updateError.message }, { status: 503 });
  }

  await admin.from("audit_logs").insert({
    user_id: user.id,
    action: status === "accepted" ? "booking_accepted" : "booking_declined",
    details: { booking_id: id },
  });

  return NextResponse.json({ ok: true, status });
}
