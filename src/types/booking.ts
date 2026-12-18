/**
 * BorrowBazar booking types — Phase 5.
 *
 * All data here is demo-labelled sample data until a Supabase backend is
 * connected. No real bookings exist yet.
 */

export type BookingStatus = "pending" | "accepted" | "completed" | "cancelled";

export interface BookingRequest {
  listingId: string;
  listingSlug: string;
  listingTitle: string;
  startDate: string;
  endDate: number; // inclusive rental days
  rentalDays: number;
  dailyRatePkr: number;
  rentalFeePkr: number;
  commissionBps: number;
  platformCommissionPkr: number;
  lenderSharePkr: number;
  depositPkr: number;
  deliveryFeePkr: number;
  returnFeePkr: number;
  estimatedTotalPkr: number;
  status: BookingStatus;
  createdAt: string;
}

export interface BookingQuote {
  rentalDays: number;
  dailyRatePkr: number;
  rentalFeePkr: number;
  commissionBps: number;
  platformCommissionPkr: number;
  lenderSharePkr: number;
  depositPkr: number;
  deliveryFeePkr: number;
  returnFeePkr: number;
  estimatedTotalPkr: number;
  estimatedNonDepositTotalPkr: number;
}

export interface CalendarDay {
  date: string;
  label: string;
  available: boolean;
  reason?: string;
  today: boolean;
  selected: boolean;
  rangeStart: boolean;
  rangeEnd: boolean;
}
