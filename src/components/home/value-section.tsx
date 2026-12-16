import Link from "next/link";
import { Check } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatPKR } from "@/lib/format";
import { pluralize } from "@/lib/format";

const borrowerPoints = [
  "Browse tools, clothing care, household helpers and gathering items.",
  "Rent for a day, a weekend or the week of an event.",
  "See the rental fee, proposed refundable deposit and any delivery charge before you request.",
  "Use condition records and issue reporting if something is not as described.",
];

const lenderPoints = [
  "List items you already own and choose your own availability.",
  "Review every booking request before you accept it.",
  "Proposed split: 75% lender share and 25% platform commission.",
  "Record condition at hand-over and return to document the item's state.",
];

export function ValueSection() {
  return (
    <section className="bg-forest py-16 sm:py-20 lg:py-24" aria-labelledby="value-heading">
      <div className="shell">
        <Reveal staggerChildren={120} className="">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Borrower */}
            <div className="flex flex-col rounded-[20px] border border-border bg-surface p-7 sm:p-9 lg:p-10 shadow-card">
              <p className="eyebrow text-gold-soft">
                <span className="inline-block size-1.5 rounded-full bg-clay" aria-hidden="true" />
                For borrowers
              </p>
              <h2
                id="value-heading"
                className="mt-4 max-w-md font-display text-[2rem] leading-[1.08] font-medium text-cream sm:text-[2.35rem]"
              >
                Use it for the moment. Don&apos;t buy it for a lifetime.
              </h2>
              <p className="mt-4 max-w-lg text-[0.96rem] leading-relaxed text-clay-soft">
                A drill, a steamer or a table full of chairs can sit unused for years. BorrowBazar
                lets you rent what you need from someone nearby, for just as long as you need it.
              </p>

              <ul className="mt-8 space-y-4">
                {borrowerPoints.map((point) => (
                  <li key={point} className="flex gap-3 text-[0.9rem] leading-relaxed text-sand">
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-clay text-cream">
                      <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-2">
                <Link href="/rentals" className={cn(buttonVariants({ variant: "secondary", size: "md" }))}>
                  Explore rentals
                </Link>
              </div>
            </div>

            {/* Lender */}
            <div className="relative flex flex-col overflow-hidden rounded-[20px] bg-forest p-7 text-cream sm:p-9 lg:p-10">
              <div className="bg-rule-grid pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
              <div
                className="pointer-events-none absolute -right-16 -bottom-20 size-64 rounded-full border border-clay/20"
                aria-hidden="true"
              />

              <div className="relative">
                <p className="eyebrow text-clay">
                  <span className="inline-block size-1.5 rounded-full bg-clay" aria-hidden="true" />
                  For lenders
                </p>
                <h2 className="mt-4 max-w-md font-display text-[2rem] leading-[1.08] font-medium text-cream sm:text-[2.35rem]">
                  Let the things you already own earn for you.
                </h2>
                <p className="mt-4 max-w-lg text-[0.96rem] leading-relaxed text-clay-soft/85">
                  Your spare drill or folding table could help a neighbour finish a project or host a
                  dinner. You set the terms and approve each request.
                </p>

                <ul className="mt-8 space-y-4">
                  {lenderPoints.map((point) => (
                    <li key={point} className="flex gap-3 text-[0.9rem] leading-relaxed text-clay-soft/85">
                      <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-clay text-cream">
                        <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>

                {/* Illustrative earnings example */}
                <div className="mt-8 rounded-[16px] border border-border/30 bg-surface p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[0.68rem] font-bold tracking-[0.14em] text-gold-soft uppercase">
                      Illustrative earnings example
                    </p>
                    <span className="rounded-full border border-border/30 px-2.5 py-1 text-[0.66rem] font-semibold text-clay-soft/70">
                      Not a quote
                    </span>
                  </div>
                  <dl className="mt-4 space-y-3 text-[0.86rem]">
                    <div className="flex items-start justify-between gap-4">
                      <dt>
                        <span className="font-semibold text-sand/85">Rental fee</span>
                        <span className="block text-[0.74rem] text-sand/70">
                          {formatPKR(1000)} × {pluralize(2, "day")}
                        </span>
                      </dt>
                      <dd className="font-semibold text-cream">{formatPKR(2000)}</dd>
                    </div>
                    <div className="flex items-start justify-between gap-4">
                      <dt>
                        <span className="text-clay-soft/70">Proposed commission (25%)</span>
                      </dt>
                      <dd className="font-semibold text-clay-soft/85">− {formatPKR(500)}</dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 border-t border-border/20 pt-3">
                      <dt className="font-semibold text-cream">Lender share (75%)</dt>
                      <dd className="font-display text-[1.3rem] leading-none font-semibold text-sand">
                        {formatPKR(1500)}
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-3 text-[0.7rem] leading-relaxed text-clay-soft/60">
                    Before applicable payment-processing deductions. Deposit and delivery charges are
                    separate and are not part of lender earnings.
                  </p>
                </div>

                <div className="relative mt-8 pt-2">
                  <Link href="/list-your-item" className={cn(buttonVariants({ variant: "light", size: "md" }))}>
                    List your item
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
