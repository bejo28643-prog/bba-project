import { describe, it, expect } from "vitest";
import {
  calculateRentalQuote,
  DEFAULT_COMMISSION_BPS,
  DEFAULT_LATE_FEE_PER_HOUR_PKR,
  estimateProvisionalLateFeePkr,
  compareDailyRateToGuideline,
  indicativeDailyRateRange,
} from "@/lib/pricing";

describe("calculateRentalQuote", () => {
  it("calculates the spec example correctly", () => {
    const quote = calculateRentalQuote({
      dailyRatePkr: 1000,
      rentalDays: 2,
      depositPkr: 2000,
      deliveryFeePkr: 300,
      returnFeePkr: 0,
      commissionBps: DEFAULT_COMMISSION_BPS,
    });

    expect(quote.rentalFeePkr).toBe(2000);
    expect(quote.platformCommissionPkr).toBe(500);
    expect(quote.lenderSharePkr).toBe(1500);
    expect(quote.depositPkr).toBe(2000);
    expect(quote.deliveryFeePkr).toBe(300);
    expect(quote.returnFeePkr).toBe(0);
    expect(quote.estimatedTotalPkr).toBe(4300); // 2000 + 2000 + 300 + 0
    expect(quote.estimatedNonDepositTotalPkr).toBe(2300); // 2000 + 300 + 0
  });

  it("commission + lender share always sum to the rental fee", () => {
    const quote = calculateRentalQuote({
      dailyRatePkr: 999,
      rentalDays: 3,
      depositPkr: 0,
      deliveryFeePkr: 0,
      returnFeePkr: 0,
    });

    expect(quote.platformCommissionPkr + quote.lenderSharePkr).toBe(
      quote.rentalFeePkr,
    );
  });

  it("rounds commission half up", () => {
    const quote = calculateRentalQuote({
      dailyRatePkr: 1,
      rentalDays: 1,
      depositPkr: 0,
      deliveryFeePkr: 0,
      returnFeePkr: 0,
      commissionBps: 2_500, // 25% of 1 = 0.25, rounds to 0
    });

    expect(quote.platformCommissionPkr).toBe(0);
    expect(quote.lenderSharePkr).toBe(1);
  });

  it("throws on negative daily rate", () => {
    expect(() =>
      calculateRentalQuote({
        dailyRatePkr: -100,
        rentalDays: 1,
        depositPkr: 0,
        deliveryFeePkr: 0,
        returnFeePkr: 0,
      }),
    ).toThrow(RangeError);
  });

  it("throws on zero rental days", () => {
    expect(() =>
      calculateRentalQuote({
        dailyRatePkr: 100,
        rentalDays: 0,
        depositPkr: 0,
        deliveryFeePkr: 0,
        returnFeePkr: 0,
      }),
    ).toThrow(RangeError);
  });
});

describe("indicativeDailyRateRange", () => {
  it("calculates 10%–25% of retail value", () => {
    expect(indicativeDailyRateRange(10_000)).toEqual({ minPkr: 1000, maxPkr: 2500 });
    expect(indicativeDailyRateRange(5_000)).toEqual({ minPkr: 500, maxPkr: 1250 });
    // 1 * 2500 / 10000 = 0.25, rounds to 0
    expect(indicativeDailyRateRange(1)).toEqual({ minPkr: 0, maxPkr: 0 });
  });

  it("throws on non-positive retail value", () => {
    expect(() => indicativeDailyRateRange(0)).toThrow(RangeError);
    expect(() => indicativeDailyRateRange(-100)).toThrow(RangeError);
  });
});

describe("compareDailyRateToGuideline", () => {
  it("returns unknown when no retail value", () => {
    expect(compareDailyRateToGuideline(900)).toEqual({
      position: "unknown",
      range: null,
    });
  });

  it("returns below when rate is under min", () => {
    expect(compareDailyRateToGuideline(500, 10_000)).toEqual({
      position: "below",
      range: { minPkr: 1000, maxPkr: 2500 },
    });
  });

  it("returns within when rate is in range", () => {
    expect(compareDailyRateToGuideline(1500, 10_000)).toEqual({
      position: "within",
      range: { minPkr: 1000, maxPkr: 2500 },
    });
  });

  it("returns above when rate is over max", () => {
    expect(compareDailyRateToGuideline(3000, 10_000)).toEqual({
      position: "above",
      range: { minPkr: 1000, maxPkr: 2500 },
    });
  });
});

describe("estimateProvisionalLateFeePkr", () => {
  it("calculates late fee per hour", () => {
    expect(estimateProvisionalLateFeePkr(1)).toBe(DEFAULT_LATE_FEE_PER_HOUR_PKR);
    expect(estimateProvisionalLateFeePkr(3)).toBe(1500);
    expect(estimateProvisionalLateFeePkr(0)).toBe(0);
  });

  it("throws on negative hours", () => {
    expect(() => estimateProvisionalLateFeePkr(-1)).toThrow(RangeError);
  });
});
