import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { buildBookingQuote, DEFAULT_COMMISSION_BPS } from "@/lib/bookings";
import { inclusiveRentalDays, todayIso } from "@/lib/format";

/**
 * Server-enforced booking creation.
 *
 * The client only supplies a listing slug and a date range. Every financial
 * value and every availability decision is recalculated here from the live
 * listing row, so a tampered request cannot change the price or bypass the
 * lender's blocked dates.
 */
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
    return NextResponse.json(
      { error: "Sign in before sending a booking request." },
      { status: 401 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const payload = body as Record<string, unknown>;
  const listingSlug = typeof payload.listingSlug === "string" ? payload.listingSlug.trim() : "";
  const startDate = typeof payload.startDate === "string" ? payload.startDate.trim() : "";
  const endDate = typeof payload.endDate === "string" ? payload.endDate.trim() : "";

  if (!listingSlug || !/^\d{4}-\d{2}-\d{2}$/.test(startDate) || !/^\d{4}-\d{2}-\d{2}$/.test(endDate)) {
    return NextResponse.json({ error: "A valid listing and date range are required." }, { status: 400 });
  }

  const rentalDays = inclusiveRentalDays(startDate, endDate);
  if (!rentalDays || rentalDays < 1) {
    return NextResponse.json({ error: "The end date must be on or after the start date." }, { status: 400 });
  }
  if (startDate < todayIso()) {
    return NextResponse.json({ error: "A booking cannot start in the past." }, { status: 400 });
  }

  const { data: listingRow, error: listingError } = await admin
    .from("listings")
    .select("*")
    .eq("slug", listingSlug)
    .eq("status", "published")
    .maybeSingle();

  if (listingError) {
    return NextResponse.json(
      { error: `Database lookup failed: ${listingError.message}` },
      { status: 503 },
    );
  }
  if (!listingRow) {
    return NextResponse.json(
      { error: "This sample listing is not stored in the database, so a live booking cannot be created." },
      { status: 409 },
    );
  }

  const row = listingRow as Record<string, unknown>;
  const minDays = Number(row.min_rental_days ?? 1);
  const maxDays = Number(row.max_rental_days ?? 14);
  if (rentalDays < minDays || rentalDays > maxDays) {
    return NextResponse.json(
      { error: `This item can only be rented for ${minDays}–${maxDays} days.` },
      { status: 400 },
    );
  }

  if (listingRow.owner_id === user.id) {
    return NextResponse.json({ error: "You cannot book your own listing." }, { status: 400 });
  }

  // A pending or accepted request reserves the dates. Cancelled requests do not.
  const { data: overlapping, error: overlapError } = await admin
    .from("bookings")
    .select("id")
    .eq("listing_id", listingRow.id)
    .in("status", ["pending", "accepted"])
    .lte("start_date", endDate)
    .gte("end_date", startDate)
    .limit(1);

  if (overlapError) {
    return NextResponse.json(
      { error: `Availability check failed: ${overlapError.message}` },
      { status: 503 },
    );
  }
  if (overlapping && overlapping.length > 0) {
    return NextResponse.json(
      { error: "These dates are no longer available. Choose a different range." },
      { status: 409 },
    );
  }

  const quote = buildBookingQuote({
    listing: {
      dailyRatePkr: Number(row.daily_rate_pkr),
      depositPkr: Number(row.deposit_pkr ?? 0),
      deliveryFeePkr: Number(row.delivery_fee_pkr ?? 0),
      returnFeePkr: Number(row.return_fee_pkr ?? 0),
    },
    startDate,
    endDate,
  });

  if (!quote) {
    return NextResponse.json({ error: "Could not calculate a valid quote." }, { status: 400 });
  }

  const { data: inserted, error: insertError } = await admin
    .from("bookings")
    .insert({
      listing_id: listingRow.id,
      borrower_id: user.id,
      start_date: startDate,
      end_date: endDate,
      rental_days: quote.rentalDays,
      daily_rate_pkr: quote.dailyRatePkr,
      rental_fee_pkr: quote.rentalFeePkr,
      commission_bps: quote.commissionBps || DEFAULT_COMMISSION_BPS,
      platform_commission_pkr: quote.platformCommissionPkr,
      lender_share_pkr: quote.lenderSharePkr,
      deposit_pkr: quote.depositPkr,
      delivery_fee_pkr: quote.deliveryFeePkr,
      return_fee_pkr: quote.returnFeePkr,
      estimated_total_pkr: quote.estimatedTotalPkr,
      status: "pending",
    })
    .select("id")
    .single();

  if (insertError || !inserted) {
    return NextResponse.json(
      { error: insertError?.message ?? "Could not create the booking." },
      { status: 503 },
    );
  }

  await admin.from("audit_logs").insert({
    user_id: user.id,
    action: "booking_request_created",
    details: {
      booking_id: inserted.id,
      listing_id: listingRow.id,
      start_date: startDate,
      end_date: endDate,
      estimated_total_pkr: quote.estimatedTotalPkr,
    },
  });

  return NextResponse.json({ ok: true, bookingId: inserted.id });
}
