/**
 * BorrowBazar pricing rules.
 *
 * The proposal's fee structure is provisional. It is modelled here with
 * integer rupee amounts and integer basis points so no floating-point
 * arithmetic is used for stored financial values. All screen copy referring
 * to these values must label them as proposed / illustrative.
 */

export const BASIS_POINTS_DENOMINATOR = 10_000;

/** Proposed platform commission: 25% of the rental fee. */
export const DEFAULT_COMMISSION_BPS = 2_500;

/** Proposed lender share: 75% of the rental fee. */
export const DEFAULT_LENDER_SHARE_BPS = 10_000 - DEFAULT_COMMISSION_BPS;

/** Provisional late-return fee from the proposal, subject to finalisation. */
export const DEFAULT_LATE_FEE_PER_HOUR_PKR = 500;

/** Provisional daily-rate guideline from the proposal: 10%–25% of retail value. */
export const DAILY_RATE_GUIDELINE_MIN_BPS = 1_000;
export const DAILY_RATE_GUIDELINE_MAX_BPS = 2_500;

export interface PricingSettings {
  commissionBps: number;
  lateFeePerHourPkr: number;
}

export const DEFAULT_PRICING_SETTINGS: PricingSettings = {
  commissionBps: DEFAULT_COMMISSION_BPS,
  lateFeePerHourPkr: DEFAULT_LATE_FEE_PER_HOUR_PKR,
};

export interface QuoteInput {
  dailyRatePkr: number;
  rentalDays: number;
  depositPkr: number;
  deliveryFeePkr: number;
  returnFeePkr: number;
  commissionBps?: number;
}

export interface RentalQuote {
  dailyRatePkr: number;
  rentalDays: number;
  rentalFeePkr: number;
  commissionBps: number;
  platformCommissionPkr: number;
  lenderSharePkr: number;
  depositPkr: number;
  deliveryFeePkr: number;
  returnFeePkr: number;
  /** rental fee + refundable deposit + delivery + return. Deposit is not revenue. */
  estimatedTotalPkr: number;
  /** Rental fee + delivery + return only (no deposit, no commission added on top). */
  estimatedNonDepositTotalPkr: number;
}

function assertWholeRupees(value: number, field: string, { allowZero = true } = {}) {
  if (!Number.isSafeInteger(value)) {
    throw new RangeError(`${field} must be a whole, safe integer number of rupees.`);
  }
  if (allowZero ? value < 0 : value <= 0) {
    throw new RangeError(`${field} must be ${allowZero ? "zero or more" : "greater than zero"}.`);
  }
}

/**
 * Calculate a transparent rental quote.
 *
 * - rental_fee = daily_rate × rental_days
 * - platform_commission = round(rental_fee × commission_bps ÷ 10000) to whole rupees
 * - lender_share = rental_fee − platform_commission (always sums back to the fee)
 * - estimated_total = rental_fee + deposit + delivery + return
 *
 * The refundable deposit is never commissionable and never counted as revenue.
 */
export function calculateRentalQuote(input: QuoteInput): RentalQuote {
  const commissionBps = input.commissionBps ?? DEFAULT_COMMISSION_BPS;

  assertWholeRupees(input.dailyRatePkr, "Daily rate", { allowZero: false });
  assertWholeRupees(input.depositPkr, "Deposit");
  assertWholeRupees(input.deliveryFeePkr, "Delivery fee");
  assertWholeRupees(input.returnFeePkr, "Return fee");

  if (!Number.isSafeInteger(input.rentalDays) || input.rentalDays <= 0) {
    throw new RangeError("Rental duration must be at least one whole day.");
  }
  if (!Number.isSafeInteger(commissionBps) || commissionBps < 0 || commissionBps > BASIS_POINTS_DENOMINATOR) {
    throw new RangeError("Commission must be between 0 and 10000 basis points.");
  }

  const rentalFeePkr = input.dailyRatePkr * input.rentalDays;
  assertWholeRupees(rentalFeePkr, "Rental fee", { allowZero: false });

  const rawCommission = rentalFeePkr * commissionBps;
  if (!Number.isSafeInteger(rawCommission)) {
    throw new RangeError("Rental amount is too large to calculate safely.");
  }

  // Round half up to the nearest rupee; lender share is the remainder so the
  // two always add back to the exact rental fee.
  const platformCommissionPkr = Math.round(rawCommission / BASIS_POINTS_DENOMINATOR);
  const lenderSharePkr = rentalFeePkr - platformCommissionPkr;

  const estimatedNonDepositTotalPkr = rentalFeePkr + input.deliveryFeePkr + input.returnFeePkr;
  const estimatedTotalPkr = estimatedNonDepositTotalPkr + input.depositPkr;

  return {
    dailyRatePkr: input.dailyRatePkr,
    rentalDays: input.rentalDays,
    rentalFeePkr,
    commissionBps,
    platformCommissionPkr,
    lenderSharePkr,
    depositPkr: input.depositPkr,
    deliveryFeePkr: input.deliveryFeePkr,
    returnFeePkr: input.returnFeePkr,
    estimatedTotalPkr,
    estimatedNonDepositTotalPkr,
  };
}

export interface DailyRateRange {
  minPkr: number;
  maxPkr: number;
}

/** Indicative daily range for a retail value: 10%–25%, rounded to whole rupees. */
export function indicativeDailyRateRange(retailValuePkr: number): DailyRateRange {
  assertWholeRupees(retailValuePkr, "Retail value", { allowZero: false });
  return {
    minPkr: Math.round((retailValuePkr * DAILY_RATE_GUIDELINE_MIN_BPS) / BASIS_POINTS_DENOMINATOR),
    maxPkr: Math.round((retailValuePkr * DAILY_RATE_GUIDELINE_MAX_BPS) / BASIS_POINTS_DENOMINATOR),
  };
}

export type GuidelinePosition = "below" | "within" | "above" | "unknown";

/** Compare a listed daily rate with the preliminary 10%–25% guideline. */
export function compareDailyRateToGuideline(
  dailyRatePkr: number,
  retailValuePkr?: number,
): { position: GuidelinePosition; range: DailyRateRange | null } {
  if (!retailValuePkr) return { position: "unknown", range: null };
  const range = indicativeDailyRateRange(retailValuePkr);
  if (dailyRatePkr < range.minPkr) return { position: "below", range };
  if (dailyRatePkr > range.maxPkr) return { position: "above", range };
  return { position: "within", range };
}

/**
 * Provisional late-return fee estimate. This is shown for transparency only;
 * a fee must not be applied to a real transaction until the policy is approved.
 */
export function estimateProvisionalLateFeePkr(
  lateHours: number,
  perHourPkr: number = DEFAULT_LATE_FEE_PER_HOUR_PKR,
): number {
  assertWholeRupees(perHourPkr, "Late fee per hour");
  if (!Number.isSafeInteger(lateHours) || lateHours < 0) {
    throw new RangeError("Late hours must be a whole number, zero or more.");
  }
  return lateHours * perHourPkr;
}
