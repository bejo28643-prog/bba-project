"use client";

import { formatPKR, formatBpsPercent } from "@/lib/format";
import type { BookingQuote } from "@/types/booking";

/**
 * Transparent cost breakdown for a booking quote.
 * Shows rental fee, commission (25%), lender share (75%), deposit,
 * delivery, and return as separate lines.
 */
export function QuoteBreakdown({ quote }: { quote: BookingQuote }) {

  return (
    <div className="rounded-[16px] border border-border bg-surface shadow-card overflow-hidden">
      <div className="border-b border-border bg-forest-soft/[0.5] px-5 py-4">
        <h3 className="font-display text-[1.25rem] leading-tight font-medium text-cream">
          Indicative cost breakdown
        </h3>
        <p className="mt-1 text-[0.8rem] text-clay-soft/80">
          All figures are proposed / illustrative until a live backend is connected.
        </p>
      </div>

      <div className="divide-y divide-border p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4 py-3">
          <div>
            <p className="text-[0.84rem] font-medium text-sand/90">
              Rental fee
            </p>
            <p className="text-[0.76rem] text-clay-soft/70">
              {quote.dailyRatePkr} × {quote.rentalDays} day{quote.rentalDays === 1 ? "" : "s"}
            </p>
          </div>
          <dd className="font-semibold text-cream">{formatPKR(quote.rentalFeePkr)}</dd>
        </div>

        <div className="flex items-start justify-between gap-4 py-3 border-t border-border/20 pt-3">
          <div>
            <p className="text-[0.84rem] font-medium text-sand/90">
              Platform commission ({formatBpsPercent(quote.commissionBps)})
            </p>
            <p className="text-[0.76rem] text-clay-soft/70">
              Retained by BorrowBazar — proposed 25% of rental fee
            </p>
          </div>
          <dd className="font-semibold text-sand">− {formatPKR(quote.platformCommissionPkr)}</dd>
        </div>

        <div className="flex items-start justify-between gap-4 py-3 border-t border-border/20 pt-3">
          <div>
            <p className="text-[0.84rem] font-medium text-sand/90">
              Lender share ({formatBpsPercent(10000 - quote.commissionBps)})
            </p>
            <p className="text-[0.76rem] text-clay-soft/70">
              Paid to the item owner before processing deductions
            </p>
          </div>
          <dd className="font-semibold text-cream">{formatPKR(quote.lenderSharePkr)}</dd>
        </div>

        <div className="flex items-start justify-between gap-4 py-3 border-t border-border/20 pt-3">
          <div>
            <p className="text-[0.84rem] font-medium text-sand/90">
              Refundable deposit
            </p>
            <p className="text-[0.76rem] text-clay-soft/70">
              Separate from rental fee — returned after check-in
            </p>
          </div>
          <dd className="font-semibold text-sand">{formatPKR(quote.depositPkr)}</dd>
        </div>

        <div className="flex items-start justify-between gap-4 py-3 border-t border-border/20 pt-3">
          <div>
            <p className="text-[0.84rem] font-medium text-sand/90">
              Delivery &amp; return
            </p>
            <p className="text-[0.76rem] text-clay-soft/70">
              Illustrative — separate charge, no commission
            </p>
          </div>
          <dd className="font-semibold text-sand">
            {formatPKR(quote.deliveryFeePkr + quote.returnFeePkr)}
          </dd>
        </div>

        <div className="border-t border-border pt-4 mt-3 bg-clay/[0.04] rounded-[12px] p-4">
          <div className="flex items-start justify-between gap-4 py-2">
            <p className="font-bold text-cream">
              Estimated borrower total
            </p>
            <p className="text-[0.74rem] text-clay-soft/70">
              Rental fee + deposit + delivery + return
            </p>
          </div>
          <dd className="font-display text-[1.5rem] leading-none font-semibold text-cream">
            {formatPKR(quote.estimatedTotalPkr)}
          </dd>
          <p className="mt-3 text-[0.72rem] leading-relaxed text-clay-soft/70">
            The refundable deposit is not BorrowBazar revenue and is never
            commissionable. Delivery and return charges go to delivery providers,
            not the platform.
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Compact quote summary for display in booking cards.
 */
export function QuoteSummary({ quote }: { quote: BookingQuote }) {
  return (
    <dl className="grid grid-cols-2 gap-3 text-[0.8rem]">
      <div className="flex items-start justify-between gap-2">
        <dt className="text-clay-soft/70">Rental fee</dt>
        <dd className="font-medium text-cream text-right">{formatPKR(quote.rentalFeePkr)}</dd>
      </div>
      <div className="flex items-start justify-between gap-2">
        <dt className="text-clay-soft/70">Deposit (refundable)</dt>
        <dd className="font-medium text-sand text-right">{formatPKR(quote.depositPkr)}</dd>
      </div>
      <div className="flex items-start justify-between gap-2">
        <dt className="text-clay-soft/70">Delivery &amp; return</dt>
        <dd className="font-medium text-sand text-right">
          {formatPKR(quote.deliveryFeePkr + quote.returnFeePkr)}
        </dd>
      </div>
      <div className="flex items-start justify-between gap-2">
        <dt className="font-bold text-cream">Estimated total</dt>
        <dd className="font-display text-[1.1rem] leading-none font-semibold text-cream text-right">
          {formatPKR(quote.estimatedTotalPkr)}
        </dd>
      </div>
    </dl>
  );
}
