import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Clock, Info, ReceiptText, ShieldCheck, Wallet } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { PageEntrance, Reveal } from "@/components/ui/reveal";
import { buttonVariants } from "@/components/ui/button";
import { formatBpsPercent, formatPKR, pluralize } from "@/lib/format";
import {
  calculateRentalQuote,
  compareDailyRateToGuideline,
  DAILY_RATE_GUIDELINE_MAX_BPS,
  DAILY_RATE_GUIDELINE_MIN_BPS,
  DEFAULT_COMMISSION_BPS,
  DEFAULT_LATE_FEE_PER_HOUR_PKR,
  DEFAULT_LENDER_SHARE_BPS,
  indicativeDailyRateRange,
} from "@/lib/pricing";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing & commission",
  description:
    "How BorrowBazar proposes to price rentals: transparent rental fees, a 25% platform commission, a 75% lender share, a separate refundable deposit, and illustrative delivery charges.",
  alternates: { canonical: "/pricing" },
};

const exampleQuote = calculateRentalQuote({
  dailyRatePkr: 1000,
  rentalDays: 2,
  depositPkr: 2000,
  deliveryFeePkr: 300,
  returnFeePkr: 0,
});

const guidelineExamples = [2000, 5000, 10000, 15000].map((retailValuePkr) => {
  const range = indicativeDailyRateRange(retailValuePkr);
  return { retailValuePkr, ...range };
});

const depositFactors = [
  {
    title: "Retail value",
    text: "A higher-value item may carry a larger deposit than an inexpensive one.",
  },
  {
    title: "Condition",
    text: "Existing damage and general wear are documented before a listing goes live.",
  },
  {
    title: "Risk",
    text: "Category, portability and how the item is used all inform the deposit amount.",
  },
];

export default function PricingPage() {
  const rateCheck = compareDailyRateToGuideline(exampleQuote.dailyRatePkr, 10_000);

  return (
    <>
      <PageEntrance className="shell">
        <PageHeader
        eyebrow="Pricing & commission"
        title="Honest numbers, shown before you commit."
        description="BorrowBazar's fee structure is provisional. This page shows exactly how a rental fee, the platform commission, the lender share, the refundable deposit and any delivery charge are intended to fit together — with a worked example."
        >
          <div className="flex flex-wrap gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1.5 text-[0.78rem] font-semibold text-sand">
              <Info className="size-3.5" aria-hidden="true" />
              Proposed fee structure — subject to finalisation
            </span>
          </div>
        </PageHeader>
        </PageEntrance>

        <Reveal delay={80}>
        {/* Core split */}
        <section className="bg-forest py-14 lg:py-20" aria-labelledby="split-heading">
          <div className="shell">
            <div className="max-w-2xl">
              <p className="eyebrow text-gold-soft">
                <span className="inline-block size-1.5 rounded-full bg-clay" aria-hidden="true" />
                The core split
              </p>
              <h2
                id="split-heading"
                className="mt-4 font-display text-[2rem] leading-[1.08] font-medium text-cream sm:text-[2.4rem]"
              >
                One commission, taken from the rental fee only.
              </h2>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-clay-soft">
                BorrowBazar does not add a separate mark-up on top of an owner&apos;s daily rate. The
                proposed commission comes out of the rental fee, and the lender receives the
                remainder.
              </p>
            </div>

            <div className="mt-9 grid gap-4 md:grid-cols-3">
              <div className="rounded-[18px] border border-border bg-surface p-6 sm:p-7 shadow-card">
                <span className="inline-flex size-11 items-center justify-center rounded-[11px] bg-forest-soft/[0.15] text-clay">
                  <ReceiptText className="size-5" aria-hidden="true" />
                </span>
                <p className="mt-5 font-display text-[2.6rem] leading-none font-semibold text-cream">
                  100<span className="text-[1.5rem] text-clay">%</span>
                </p>
                <h3 className="mt-3 font-display text-[1.35rem] leading-tight font-medium text-cream">
                  Rental fee
                </h3>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-clay-soft">
                  Daily rate × number of rental days. This is the only amount the commission is
                  calculated on.
                </p>
              </div>

              <div className="rounded-[18px] border border-border bg-surface p-6 sm:p-7 shadow-card">
                <span className="inline-flex size-11 items-center justify-center rounded-[11px] bg-clay text-sand">
                  <Wallet className="size-5" aria-hidden="true" />
                </span>
                <p className="mt-5 font-display text-[2.6rem] leading-none font-semibold text-clay">
                  {formatBpsPercent(DEFAULT_COMMISSION_BPS)}
                </p>
                <h3 className="mt-3 font-display text-[1.35rem] leading-tight font-medium text-cream">
                  Platform commission
                </h3>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-clay-soft">
                  Proposed share retained by BorrowBazar from the rental fee to run the marketplace,
                  support and trust features.
                </p>
              </div>

              <div className="relative overflow-hidden rounded-[18px] bg-forest p-6 text-cream sm:p-7">
                <div className="bg-rule-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
                <div className="relative">
                  <span className="inline-flex size-11 items-center justify-center rounded-[11px] bg-forest-soft/[0.20] text-gold">
                    <ShieldCheck className="size-5" aria-hidden="true" />
                  </span>
                  <p className="mt-5 font-display text-[2.6rem] leading-none font-semibold text-cream">
                    {formatBpsPercent(DEFAULT_LENDER_SHARE_BPS)}
                  </p>
                  <h3 className="mt-3 font-display text-[1.35rem] leading-tight font-medium text-cream">
                    Lender share
                  </h3>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-clay-soft">
                    Paid to the lender from the rental fee. Before applicable payment-processing
                    deductions, which are not yet integrated.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        </Reveal>

        <Reveal delay={180}>
        {/* Worked example */}
        <section className="border-y border-border bg-surface py-14 lg:py-20" aria-labelledby="example-heading">
          <div className="shell grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-start lg:gap-14">
            <div>
              <p className="eyebrow text-gold-soft">
                <span className="inline-block size-1.5 rounded-full bg-clay" aria-hidden="true" />
                Worked example
              </p>
              <h2
                id="example-heading"
                className="mt-4 font-display text-[2rem] leading-[1.08] font-medium text-cream sm:text-[2.4rem]"
              >
                A Rs. 1,000 item, rented for two days.
              </h2>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-clay-soft">
                This is the illustration used in the BorrowBazar proposal. Every line is shown
                separately so a borrower can see what they pay and a lender can see what they earn.
              </p>

              <dl className="mt-7 space-y-4 rounded-[16px] border border-border bg-surface p-5 text-[0.9rem] sm:p-6 shadow-card">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-clay-soft">Daily rate</dt>
                  <dd className="font-semibold text-cream">{formatPKR(exampleQuote.dailyRatePkr)} / day</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-clay-soft">Rental duration</dt>
                  <dd className="font-semibold text-cream">{pluralize(exampleQuote.rentalDays, "day")}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-clay-soft">Refundable deposit (proposed)</dt>
                  <dd className="font-semibold text-cream">{formatPKR(exampleQuote.depositPkr)}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-clay-soft">Delivery &amp; return (combined, illustrative)</dt>
                  <dd className="font-semibold text-cream">{formatPKR(exampleQuote.deliveryFeePkr)}</dd>
                </div>
              </dl>

              <div className="mt-6 flex items-start gap-3 rounded-[12px] border border-gold/30 bg-forest-soft/[0.15] px-4 py-3.5 text-[0.82rem] leading-relaxed text-clay-soft">
                <Info className="mt-0.5 size-4 shrink-0 text-gold-soft" aria-hidden="true" />
                <p>
                  The deposit and delivery charges are illustrative and are <strong>not</strong> part
                  of the rental fee. Commission is never calculated on them.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-[18px] border border-border bg-surface shadow-card">
              <div className="border-b border-border bg-forest px-5 py-4 text-cream sm:px-6">
                <p className="text-[0.68rem] font-bold tracking-[0.15em] text-gold-soft uppercase">
                  Itemised breakdown
                </p>
                <p className="mt-1 font-display text-[1.4rem] leading-tight font-medium text-cream">
                  What each side sees
                </p>
              </div>

              <div className="space-y-5 p-5 sm:p-6">
                <div>
                  <p className="text-[0.7rem] font-bold tracking-[0.13em] text-clay uppercase">
                    Rental fee
                  </p>
                  <dl className="mt-2.5 space-y-2 text-[0.9rem]">
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-sand">
                        {formatPKR(exampleQuote.dailyRatePkr)} × {pluralize(exampleQuote.rentalDays, "day")}
                      </dt>
                      <dd className="font-semibold text-cream">{formatPKR(exampleQuote.rentalFeePkr)}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-sand">
                        Proposed platform commission ({formatBpsPercent(DEFAULT_COMMISSION_BPS)})
                      </dt>
                      <dd className="font-semibold text-cream">− {formatPKR(exampleQuote.platformCommissionPkr)}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 border-t border-border pt-2.5">
                      <dt className="font-semibold text-cream">
                        Lender share ({formatBpsPercent(DEFAULT_LENDER_SHARE_BPS)})
                      </dt>
                      <dd className="font-display text-[1.35rem] leading-none font-semibold text-clay">
                        {formatPKR(exampleQuote.lenderSharePkr)}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="border-t border-border pt-5">
                  <p className="text-[0.7rem] font-bold tracking-[0.13em] text-clay uppercase">
                    Separate from the rental fee
                  </p>
                  <dl className="mt-2.5 space-y-2 text-[0.9rem]">
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-sand">Refundable deposit (proposed)</dt>
                      <dd className="font-semibold text-cream">{formatPKR(exampleQuote.depositPkr)}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-sand">Delivery &amp; return (illustrative)</dt>
                      <dd className="font-semibold text-cream">{formatPKR(exampleQuote.deliveryFeePkr)}</dd>
                    </div>
                  </dl>
                </div>

                <dl className="flex items-end justify-between gap-4 rounded-[12px] bg-forest-soft/[0.15] px-4 py-4">
                  <dt>
                    <span className="block font-bold text-cream">Estimated borrower total</span>
                    <span className="mt-0.5 block text-[0.76rem] text-clay-soft">
                      Rental fee + deposit + delivery &amp; return
                    </span>
                  </dt>
                  <dd className="font-display text-[1.9rem] leading-none font-semibold text-clay">
                    {formatPKR(exampleQuote.estimatedTotalPkr)}
                  </dd>
                </dl>

                <p className="text-[0.76rem] leading-relaxed text-clay-soft">
                  No live payment is taken in this prototype. The figures demonstrate how a quote is
                  calculated; they are not an offer or a confirmed price.
                </p>
              </div>
            </div>
          </div>
        </section>
        </Reveal>

        <Reveal delay={260}>
        {/* Daily rate guideline */}
        <section className="bg-forest py-14 lg:py-20" aria-labelledby="guideline-heading">
          <div className="shell">
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
              <div>
                <p className="eyebrow text-gold-soft">
                  <span className="inline-block size-1.5 rounded-full bg-clay" aria-hidden="true" />
                  Daily rate guideline
                </p>
                <h2
                  id="guideline-heading"
                  className="mt-4 font-display text-[2rem] leading-[1.08] font-medium text-cream sm:text-[2.4rem]"
                >
                  A starting point for pricing: 10%–25% of retail value per day.
                </h2>
                <p className="mt-4 text-[0.98rem] leading-relaxed text-clay-soft">
                  The proposal suggests a preliminary guideline for lenders: set the daily rate
                  between {formatBpsPercent(DAILY_RATE_GUIDELINE_MIN_BPS)} and{" "}
                  {formatBpsPercent(DAILY_RATE_GUIDELINE_MAX_BPS)} of the item&apos;s retail value.
                  It is a guide, not a rule enforced by the prototype, and final pricing remains
                  subject to review.
                </p>
                <p className="mt-3 text-[0.94rem] leading-relaxed text-clay-soft">
                  On a listing page, BorrowBazar shows where the listed rate sits relative to this
                  range so both sides can judge whether it is reasonable. For the worked example
                  above, a {formatPKR(exampleQuote.dailyRatePkr)} daily rate against an assumed{" "}
                  {formatPKR(10000)} retail value falls{" "}
                  <strong className="font-semibold text-sand">{rateCheck.position} the indicative range</strong>{" "}
                  of {formatPKR(rateCheck.range?.minPkr ?? 0)}–{formatPKR(rateCheck.range?.maxPkr ?? 0)}.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    "Consider age, condition and existing damage when estimating retail value.",
                    "Use the full replacement cost of an equivalent new item as the retail value.",
                    "Rates above or below the range are allowed in the prototype but are shown transparently.",
                  ].map((item) => (
                    <li key={item} className="flex gap-3 text-[0.9rem] leading-relaxed text-clay-soft">
                      <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-clay text-cream">
                        <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="overflow-hidden rounded-[18px] border border-border bg-surface shadow-card">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[420px] border-collapse text-left text-[0.9rem]">
                    <caption className="sr-only">
                      Indicative daily rate ranges for example retail values — illustrative only
                    </caption>
                    <thead>
                      <tr className="bg-forest-soft/[0.15] text-[0.7rem] tracking-[0.12em] text-clay uppercase">
                        <th scope="col" className="px-5 py-3.5 font-bold">
                          Retail value
                        </th>
                        <th scope="col" className="px-5 py-3.5 font-bold">
                          10% per day
                        </th>
                        <th scope="col" className="px-5 py-3.5 font-bold">
                          25% per day
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {guidelineExamples.map((row) => (
                        <tr key={row.retailValuePkr} className="transition-colors hover:bg-surface-soft">
                          <th scope="row" className="px-5 py-4 font-semibold text-cream">
                            {formatPKR(row.retailValuePkr)}
                          </th>
                          <td className="px-5 py-4 text-sand">{formatPKR(row.minPkr)}</td>
                          <td className="px-5 py-4 font-semibold text-clay">{formatPKR(row.maxPkr)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="border-t border-border px-5 py-3.5 text-[0.76rem] leading-relaxed text-clay-soft">
                  Illustrative ranges only. Actual rates depend on the item, its condition and demand.
                </p>
              </div>
            </div>
          </div>
        </section>
        </Reveal>

        <Reveal delay={340}>
        {/* Deposit, late fee, delivery */}
        <section className="border-y border-border bg-surface py-14 lg:py-20" aria-labelledby="other-charges-heading">
          <div className="shell">
            <div className="max-w-2xl">
              <p className="eyebrow text-gold-soft">
                <span className="inline-block size-1.5 rounded-full bg-clay" aria-hidden="true" />
                Deposits &amp; other charges
              </p>
              <h2
                id="other-charges-heading"
                className="mt-4 font-display text-[2rem] leading-[1.08] font-medium text-cream sm:text-[2.4rem]"
              >
                Kept separate, so nothing gets mixed up.
              </h2>
            </div>

            <div className="mt-9 grid gap-4 lg:grid-cols-3">
              <div className="rounded-[18px] border border-border bg-surface p-6 sm:p-7 shadow-card">
                <span className="inline-flex size-11 items-center justify-center rounded-[11px] bg-forest-soft/[0.15] text-clay">
                  <ShieldCheck className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-[1.5rem] leading-tight font-medium text-cream">
                  Refundable deposit
                </h3>
                <p className="mt-2.5 text-[0.9rem] leading-relaxed text-clay-soft">
                  Each listing sets a proposed deposit, separate from the rental fee. It is intended
                  to be returned after the item is checked back in, minus any verified deduction.
                </p>
                <ul className="mt-4 space-y-2 border-t border-border pt-4">
                  {depositFactors.map((factor) => (
                    <li key={factor.title} className="text-[0.86rem] leading-relaxed text-clay-soft">
                      <span className="font-semibold text-sand">{factor.title}: </span>
                      <span className="text-clay-soft">{factor.text}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 rounded-[10px] bg-forest-soft/[0.15] px-3.5 py-2.5 text-[0.78rem] leading-relaxed text-clay-soft">
                  A deduction would require a reported issue, evidence and a recorded review. It is
                  never automatic, and the deposit is never counted as rental revenue or commission.
                </p>
              </div>

              <div className="rounded-[18px] border border-border bg-surface p-6 sm:p-7 shadow-card">
                <span className="inline-flex size-11 items-center justify-center rounded-[11px] bg-forest-soft/[0.15] text-clay">
                  <Clock className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-[1.5rem] leading-tight font-medium text-cream">
                  Late return
                </h3>
                <p className="mt-2.5 text-[0.9rem] leading-relaxed text-clay-soft">
                  The proposal includes a provisional late-return fee of{" "}
                  <strong className="font-semibold text-cream">
                    {formatPKR(DEFAULT_LATE_FEE_PER_HOUR_PKR)} per hour
                  </strong>{" "}
                  after the agreed return time.
                </p>

                <div className="mt-5 overflow-hidden rounded-[12px] border border-border">
                  <table className="w-full text-left text-[0.86rem]">
                    <caption className="sr-only">Provisional late-return fee examples</caption>
                    <thead>
                      <tr className="bg-forest-soft/[0.15] text-[0.68rem] tracking-[0.12em] text-clay uppercase">
                        <th scope="col" className="px-4 py-2.5 font-bold">
                          Hours late
                        </th>
                        <th scope="col" className="px-4 py-2.5 text-right font-bold">
                          Provisional fee
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {[1, 3, 6].map((hours) => (
                        <tr key={hours}>
                          <th scope="row" className="px-4 py-2.5 font-semibold text-sand">
                            {pluralize(hours, "hour")}
                          </th>
                          <td className="px-4 py-2.5 text-right font-semibold text-cream">
                            {formatPKR(hours * DEFAULT_LATE_FEE_PER_HOUR_PKR)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-3.5 text-[0.78rem] leading-relaxed text-clay-soft">
                  Provisional and subject to finalisation. The late fee is shown for transparency; it
                  is not applied automatically in this prototype and a range of grace policies is
                  still under review.
                </p>
              </div>

              <div className="rounded-[18px] border border-border bg-surface p-6 sm:p-7 shadow-card">
                <span className="inline-flex size-11 items-center justify-center rounded-[11px] bg-forest-soft/[0.15] text-clay">
                  <Wallet className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-[1.5rem] leading-tight font-medium text-cream">
                  Delivery &amp; return
                </h3>
                <p className="mt-2.5 text-[0.9rem] leading-relaxed text-clay-soft">
                  Where a lender offers delivery, the delivery and return charges are shown as
                  separate lines on the quote. They are not part of the rental fee and BorrowBazar
                  does not take commission on them.
                </p>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-clay-soft">
                  The amounts on sample listings are illustrative estimates intended to be passed to
                  delivery providers. Pickup is always free of charge.
                </p>
                <div className="mt-4 rounded-[10px] bg-forest-soft/[0.15] px-3.5 py-3 text-[0.78rem] leading-relaxed text-clay-soft">
                  <span className="font-bold text-sand">Not yet integrated: </span>
                  courier partners and live delivery tracking. Delivery steps are labelled as demo
                  steps until a provider is connected.
                </div>
              </div>
            </div>
          </div>
        </section>
        </Reveal>

        <Reveal delay={420}>
        {/* What isn't charged */}
        <section className="bg-forest py-14 lg:py-20">
          <div className="shell">
            <div className="relative overflow-hidden rounded-[22px] bg-forest px-6 py-10 text-cream sm:px-10 sm:py-12">
              <div className="bg-rule-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
              <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                <div>
                  <h2 className="font-display text-[2rem] leading-[1.08] font-medium text-cream sm:text-[2.3rem]">
                    What you will not be charged for in the proposal.
                  </h2>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {[
                      "No commission on the refundable deposit.",
                      "No commission on delivery or return charges.",
                      "No listing fee for lenders to publish an item.",
                      "No fee for borrowers to browse, save or request a booking.",
                    ].map((item) => (
                      <li key={item} className="flex gap-2.5 text-[0.9rem] leading-relaxed text-clay-soft">
                        <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-clay text-cream">
                          <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-3">
                  <Link href="/rentals" className={cn(buttonVariants({ variant: "light", size: "lg" }))}>
                    Browse sample rentals
                    <ArrowRight aria-hidden="true" />
                  </Link>
                  <Link
                    href="/list-your-item"
                    className={cn(buttonVariants({ variant: "outlineLight", size: "lg" }))}
                  >
                    How listing works
                  </Link>
                  <Link
                    href="/faq"
                    className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-md text-[0.84rem] font-bold text-clay underline decoration-clay/40 underline-offset-4 transition-colors hover:decoration-clay focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    Read pricing FAQs
                  </Link>
                </div>
              </div>
              <p className="relative mt-8 border-t border-clay/20 pt-5 text-[0.78rem] leading-relaxed text-clay-soft">
                All figures on this page are part of a proposed, provisional fee structure for a
                Capstone-II prototype. They are not a commercial offer, and no payment is processed.
              </p>
            </div>
          </div>
        </section>
        </Reveal>
    </>
  );
}
