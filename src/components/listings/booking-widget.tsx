"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowRight, CalendarDays, Info } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  addDaysIso,
  formatBpsPercent,
  formatPKR,
  formatShortDate,
  parseIsoDate,
  pluralize,
} from "@/lib/format";
import { buildQueryString } from "@/lib/listings";
import { calculateRentalQuote } from "@/lib/pricing";
import { cn } from "@/lib/utils";

export interface BookingWidgetProps {
  slug: string;
  dailyRatePkr: number;
  depositPkr: number;
  deliveryAvailable: boolean;
  deliveryFeePkr: number;
  returnFeePkr: number;
  minRentalDays: number;
  maxRentalDays: number;
  commissionBps: number;
  /** Server-provided "today" so availability does not shift between server and client. */
  today: string;
  blockedRanges: { from: string; to: string; reason: string }[];
  initialStart?: string;
  initialDays?: number;
}

function isAvailable(
  start: string,
  rentalDays: number,
  today: string,
  blockedRanges: { from: string; to: string }[],
): boolean {
  if (!parseIsoDate(start) || start < today) return false;
  const end = addDaysIso(start, rentalDays - 1);
  return !blockedRanges.some((range) => start <= range.to && end >= range.from);
}

function findNextAvailable(
  rentalDays: number,
  today: string,
  blockedRanges: { from: string; to: string }[],
): string | null {
  for (let offset = 0; offset <= 120; offset += 1) {
    const candidate = addDaysIso(today, offset);
    if (isAvailable(candidate, rentalDays, today, blockedRanges)) return candidate;
  }
  return null;
}

export function BookingWidget({
  slug,
  dailyRatePkr,
  depositPkr,
  deliveryAvailable,
  deliveryFeePkr,
  returnFeePkr,
  minRentalDays,
  maxRentalDays,
  commissionBps,
  today,
  blockedRanges,
  initialStart,
  initialDays,
}: BookingWidgetProps) {
  const safeInitialDays = Math.min(
    Math.max(Math.trunc(initialDays || 2), minRentalDays),
    maxRentalDays,
  );
  const initialStartValid =
    !!initialStart && !!parseIsoDate(initialStart) && initialStart >= today;

  const [days, setDays] = useState(safeInitialDays);
  const [start, setStart] = useState(() => {
    if (initialStartValid) return initialStart as string;
    return findNextAvailable(safeInitialDays, today, blockedRanges) ?? addDaysIso(today, 1);
  });

  const startIsValidDate = !!parseIsoDate(start);
  const end = startIsValidDate ? addDaysIso(start, days - 1) : start;
  const startInPast = startIsValidDate && start < today;
  const available = isAvailable(start, days, today, blockedRanges);
  const nextAvailable = findNextAvailable(days, today, blockedRanges);

  const quote = calculateRentalQuote({
    dailyRatePkr,
    rentalDays: days,
    depositPkr,
    deliveryFeePkr: deliveryAvailable ? deliveryFeePkr : 0,
    returnFeePkr: deliveryAvailable ? returnFeePkr : 0,
    commissionBps,
  });

  const lenderShareBps = 10_000 - commissionBps;
  const nextQuery = buildQueryString({ start, days });
  const loginHref = `/login?next=${encodeURIComponent(`/rentals/${slug}${nextQuery}`)}`;

  const dayOptions = Array.from(
    { length: maxRentalDays - minRentalDays + 1 },
    (_, index) => minRentalDays + index,
  );

  return (
    <div className="rounded-[18px] border border-border bg-surface p-5 shadow-card sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow text-gold-soft">
            <CalendarDays className="size-3.5 text-clay" aria-hidden="true" />
            Plan your rental
          </p>
          <p className="mt-2.5 text-[0.82rem] leading-relaxed text-clay-soft">
            Choose a start date and duration. Availability is checked against this listing&apos;s
            sample calendar.
          </p>
        </div>
        <span className="rounded-full border border-clay/35 bg-forest-soft/[0.15] px-2.5 py-1 text-[0.66rem] font-bold tracking-[0.1em] text-sand uppercase">
          Sample
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="booking-start" className="field-label">
            Start date
          </label>
          <input
            id="booking-start"
            type="date"
            min={today}
            value={start}
            onChange={(event) => setStart(event.target.value)}
            className="field-control h-11"
            aria-describedby="booking-availability"
          />
        </div>
        <div>
          <label htmlFor="booking-days" className="field-label">
            Duration
          </label>
          <select
            id="booking-days"
            value={days}
            onChange={(event) => setDays(Number(event.target.value))}
            className="field-control field-select h-11"
            aria-describedby="booking-duration-help"
          >
            {dayOptions.map((option) => (
              <option key={option} value={option}>
                {pluralize(option, "day")}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div id="booking-duration-help" className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[0.76rem] text-clay-soft">
        <span>
          {startIsValidDate && !startInPast && !available
            ? `Selected: ${formatShortDate(start)} – ${formatShortDate(end)}`
            : `Return by ${startIsValidDate ? formatShortDate(end) : "—"}`}
        </span>
        <span>
          {pluralize(minRentalDays, "day")}–{pluralize(maxRentalDays, "day")} allowed
        </span>
      </div>

      <div id="booking-availability" aria-live="polite" className="mt-4">
        {startInPast ? (
          <div className="flex items-start gap-2.5 rounded-[10px] border border-gold/30 bg-gold/10 px-3.5 py-3 text-[0.82rem] leading-relaxed text-clay-soft">
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-gold-soft" aria-hidden="true" />
            <span>Choose today or a later date to check availability.</span>
          </div>
        ) : !startIsValidDate ? (
          <div className="flex items-start gap-2.5 rounded-[10px] border border-gold/30 bg-gold/10 px-3.5 py-3 text-[0.82rem] leading-relaxed text-clay-soft">
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-gold-soft" aria-hidden="true" />
            <span>Enter a valid start date to check availability.</span>
          </div>
        ) : available ? (
          <div className="flex items-center gap-2.5 rounded-[10px] border border-clay/20 bg-forest-soft/[0.15] px-3.5 py-3 text-[0.82rem] font-semibold text-clay-soft">
            <span className="inline-block size-2 rounded-full bg-clay" aria-hidden="true" />
            Free for these dates in the sample calendar
          </div>
        ) : (
          <div className="rounded-[10px] border border-gold/35 bg-forest-soft/[0.15] px-3.5 py-3 text-[0.82rem] leading-relaxed text-clay-soft">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 size-4 shrink-0 text-gold-soft" aria-hidden="true" />
              <div>
                <p className="font-semibold text-cream">Not available for these dates.</p>
                <p className="mt-0.5 text-[0.78rem] text-clay-soft">
                  They overlap a sample booking or an owner-unavailable window.{" "}
                  {nextAvailable ? (
                    <button
                      type="button"
                      onClick={() => setStart(nextAvailable)}
                      className="rounded-sm font-bold text-clay underline decoration-clay/70 underline-offset-4 hover:decoration-clay focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                    >
                      Use {formatShortDate(nextAvailable)} instead
                    </button>
                  ) : (
                    "No free dates were found in the next 120 days."
                  )}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-5 rounded-[14px] border border-border bg-surface p-4 shadow-card">
        <p className="text-[0.68rem] font-bold tracking-[0.14em] text-sand uppercase">
          Indicative cost breakdown
        </p>

        <dl className="mt-3 space-y-2.5 text-[0.86rem]">
          <div className="flex items-start justify-between gap-4">
            <dt>
              <span className="font-semibold text-cream">Rental fee</span>
              <span className="block text-[0.74rem] text-clay-soft">
                {formatPKR(dailyRatePkr)} × {pluralize(days, "day")}
              </span>
            </dt>
            <dd className="font-semibold text-cream">{formatPKR(quote.rentalFeePkr)}</dd>
          </div>

          <div className="rounded-[9px] bg-forest-soft/[0.15] px-3 py-2.5 text-[0.74rem] leading-relaxed text-sand">
            <span className="font-bold">Inside the rental fee: </span>
            proposed platform commission ({formatBpsPercent(commissionBps)}){" "}
            {formatPKR(quote.platformCommissionPkr)} · lender share ({formatBpsPercent(lenderShareBps)}){" "}
            {formatPKR(quote.lenderSharePkr)} before applicable processing deductions.
          </div>

          <div className="flex items-start justify-between gap-4">
            <dt>
              <span className="text-sand">Refundable deposit</span>
              <span className="block text-[0.74rem] text-clay-soft">
                Proposed · separate from rental revenue
              </span>
            </dt>
            <dd className="font-semibold text-cream">{formatPKR(quote.depositPkr)}</dd>
          </div>

          {deliveryAvailable ? (
            <>
              <div className="flex items-start justify-between gap-4">
                <dt>
                  <span className="text-sand">Delivery estimate</span>
                  <span className="block text-[0.74rem] text-clay-soft">
                    Illustrative · separate charge
                  </span>
                </dt>
                <dd className="font-semibold text-cream">{formatPKR(quote.deliveryFeePkr)}</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt>
                  <span className="text-sand">Return estimate</span>
                  <span className="block text-[0.74rem] text-clay-soft">
                    Illustrative · separate charge
                  </span>
                </dt>
                <dd className="font-semibold text-cream">{formatPKR(quote.returnFeePkr)}</dd>
              </div>
            </>
          ) : (
            <div className="flex items-start justify-between gap-4">
              <dt>
                <span className="text-sand">Delivery</span>
                <span className="block text-[0.74rem] text-clay-soft">Pickup only for this item</span>
              </dt>
              <dd className="text-[0.8rem] font-semibold text-clay-soft">Not offered</dd>
            </div>
          )}

          <div className="flex items-end justify-between gap-4 border-t border-border pt-3">
            <dt>
              <span className="font-bold text-cream">Estimated total</span>
              <span className="block text-[0.74rem] text-clay-soft">
                Rental fee + deposit{deliveryAvailable ? " + delivery + return" : ""}
              </span>
            </dt>
            <dd className="font-display text-[1.5rem] leading-none font-semibold text-clay">
              {formatPKR(quote.estimatedTotalPkr)}
            </dd>
          </div>
        </dl>

        <p className="mt-3.5 text-[0.72rem] leading-relaxed text-clay-soft">
          The refundable deposit is not BorrowBazar revenue and is never commissionable. Delivery
          and return charges are separate and intended to be passed to delivery providers. These
          are illustrative figures — no payment or deposit is collected in this prototype.
        </p>
      </div>

      <div className="mt-5">
        {available ? (
          <Link
            href={loginHref}
            className={cn(buttonVariants({ variant: "primary", size: "lg" }), "w-full")}
          >
            Sign in to request booking
            <ArrowRight aria-hidden="true" />
          </Link>
        ) : (
          <Button size="lg" className="w-full" disabled>
            Unavailable for these dates
          </Button>
        )}
        <p className="mt-3 flex items-start justify-center gap-1.5 text-center text-[0.74rem] leading-relaxed text-clay-soft">
          <Info className="mt-0.5 size-3.5 shrink-0 text-clay" aria-hidden="true" />
          <span>
            {available
              ? "Booking requests need a free account. A request is sent to the lender only after you confirm the terms."
              : "Change the start date or duration to see the request option."}
          </span>
        </p>
      </div>
    </div>
  );
}
