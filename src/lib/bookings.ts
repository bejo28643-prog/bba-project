/**
 * BorrowBazar booking logic — Phase 5.
 *
 * Provisional rules. All amounts in whole rupees. Commission is 25% of the
 * rental fee; lender receives 75%. Deposit and delivery/return are separate
 * and never commissionable.
 */

import { calculateRentalQuote, type QuoteInput } from "@/lib/pricing";
import { formatShortDate, inclusiveRentalDays, todayIso } from "@/lib/format";
import type { BookingQuote, BookingStatus } from "@/types/booking";

export const DEFAULT_COMMISSION_BPS = 2_500;

/**
 * Build a transparent booking quote from a listing and chosen dates.
 */
export function buildBookingQuote({
  listing,
  startDate,
  endDate,
}: {
  listing: { dailyRatePkr: number; depositPkr: number; deliveryFeePkr: number; returnFeePkr: number };
  startDate: string;
  endDate: string;
}): BookingQuote | null {
  const rentalDays = inclusiveRentalDays(startDate, endDate);
  if (!rentalDays || rentalDays < 1) return null;

  const input: QuoteInput = {
    dailyRatePkr: listing.dailyRatePkr,
    rentalDays,
    depositPkr: listing.depositPkr,
    deliveryFeePkr: listing.deliveryFeePkr,
    returnFeePkr: listing.returnFeePkr,
    commissionBps: DEFAULT_COMMISSION_BPS,
  };

  const quote = calculateRentalQuote(input);

  return {
    rentalDays: quote.rentalDays,
    dailyRatePkr: quote.dailyRatePkr,
    rentalFeePkr: quote.rentalFeePkr,
    commissionBps: quote.commissionBps,
    platformCommissionPkr: quote.platformCommissionPkr,
    lenderSharePkr: quote.lenderSharePkr,
    depositPkr: quote.depositPkr,
    deliveryFeePkr: quote.deliveryFeePkr,
    returnFeePkr: quote.returnFeePkr,
    estimatedTotalPkr: quote.estimatedTotalPkr,
    estimatedNonDepositTotalPkr: quote.estimatedNonDepositTotalPkr,
  };
}

/** Format a date range for display. */
export function formatRentalRange(startDate: string, endDate: string): string {
  return `${formatShortDate(startDate)} – ${formatShortDate(endDate)}`;
}

/** Check if a date string is today or in the past. */
export function isDatePastOrToday(dateStr: string): boolean {
  return dateStr <= todayIso();
}

/** Booking status label and color config. */
export function bookingStatusConfig(status: BookingStatus) {
  const configs: Record<BookingStatus, { label: string; color: string; bg: string }> = {
    pending: { label: "Pending", color: "text-gold", bg: "bg-gold/10" },
    accepted: { label: "Accepted", color: "text-clay-soft", bg: "bg-clay-soft/[0.10]" },
    completed: { label: "Completed", color: "text-clay-soft/70", bg: "bg-clay-soft/[0.08]" },
    cancelled: { label: "Cancelled", color: "text-muted-soft", bg: "bg-muted-soft/[0.08]" },
  };
  return configs[status];
}
