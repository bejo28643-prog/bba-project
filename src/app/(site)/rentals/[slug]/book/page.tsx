import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { DatePicker } from "@/components/bookings/date-picker";
import { QuoteBreakdown } from "@/components/bookings/quote-breakdown";
import { todayIso } from "@/lib/format";
import { getListingBySlugDb } from "@/lib/data";
import { getBlockedRanges } from "@/lib/listings";
import { buildBookingQuote, formatRentalRange } from "@/lib/bookings";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type BookPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<{ title: string; description: string }> {
  const { slug } = await params;
  const listing = await getListingBySlugDb(slug);
  if (!listing) return { title: "Booking not found", description: "" };

  return {
    title: `Book ${listing.title} · BorrowBazar`,
    description: `Request to rent ${listing.title} for Rs. ${listing.dailyRatePkr}/day. Sample listing — BorrowBazar prototype.`,
  };
}

export default async function BookPage({ params, searchParams }: BookPageProps) {
  const { slug } = await params;
  const query = await searchParams;

  const listing = await getListingBySlugDb(slug);
  if (!listing) notFound();

  const today = todayIso();
  const now = new Date();
  const blockedRanges = getBlockedRanges(listing, now);
  const blockedDates = blockedRanges.flatMap((range) => {
    const dates: string[] = [];
    let current = range.from;
    while (current <= range.to) {
      dates.push(current);
      current = addDaysIsoSafe(current, 1);
    }
    return dates;
  });

  const rawStart = first(query.start);
  const rawEnd = first(query.end);
  const startDate = rawStart && /^\d{4}-\d{2}-\d{2}$/.test(rawStart) ? rawStart : null;
  const endDate = rawEnd && /^\d{4}-\d{2}-\d{2}$/.test(rawEnd) ? rawEnd : null;

  const quote = startDate && endDate ? buildBookingQuote({ listing, startDate, endDate }) : null;

  return (
    <div className="space-y-8">
      <Reveal className="mb-2">
        <SectionHeading
          eyebrow="Book this item"
          title={<span className="section-title-underline">{listing.title}</span>}
          description="Choose your rental dates. A request is sent to the lender — they accept or decline. No payment is taken in this prototype."
        />
      </Reveal>

      <div className="grid gap-8 lg:grid-cols-[1fr_420px] lg:gap-10">
        <div>
          <div className="rounded-[16px] border border-border bg-surface p-6 sm:p-8 shadow-card">
            <p className="eyebrow text-clay-soft/80 mb-3">
              <span className="size-4" /> Select your dates
            </p>
            <DatePicker
              startDate={startDate ?? null}
              endDate={endDate ?? null}
              blockedDates={blockedDates}
              today={today}
              initialMonth={today.slice(0, 7)}
              minDate={today}
            />
            {startDate && endDate && (
              <div className="mt-5 pt-4 border-t border-border/30">
                <p className="text-[0.84rem] font-medium text-sand/90">
                  Selected: <span className="text-cream">{formatRentalRange(startDate, endDate)}</span>
                </p>
                <p className="mt-1 text-[0.78rem] text-clay-soft/70">
                  {inclusiveDays(startDate, endDate)} day{inclusiveDays(startDate, endDate) === 1 ? "" : "s"} of rental
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 rounded-[14px] border border-border/30 bg-surface/30 p-5 text-[0.82rem] leading-relaxed text-clay-soft/85">
            <span className="font-semibold text-sand">Preview mode: </span>
            Date selection and booking requests are demo flows. When Supabase
            credentials are configured, this connects to a live calendar and
            sends real booking requests to lenders.
          </div>
        </div>

        <aside className="space-y-5">
          {quote ? (
            <>
              <QuoteBreakdown quote={quote} />
              <div className="rounded-[16px] border border-border bg-surface p-5 sm:p-6 shadow-card">
                <h3 className="font-display text-[1.25rem] leading-tight font-medium text-cream mb-4">
                  Next step
                </h3>
                <Link
                  href={`/rentals/${slug}/book/confirm?start=${startDate}&end=${endDate}`}
                  className={cn(buttonVariants({ variant: "primary", size: "lg" }), "w-full")}
                >
                  Submit booking request <ChevronRight className="size-4" aria-hidden="true" />
                </Link>
                <p className="mt-3 text-[0.78rem] leading-relaxed text-clay-soft/70">
                  Your request goes to <span className="font-medium text-cream">{listing.owner.displayName}</span>
                  for review. You&apos;ll be notified when they respond.
                </p>
              </div>
            </>
          ) : (
            <div className="rounded-[16px] border border-dashed border-border bg-surface p-10 text-center">
              <span className="size-12 mx-auto mb-4 text-clay-soft/40" />
              <h3 className="font-display text-[1.25rem] leading-tight font-medium text-cream mb-2">
                Select dates to see your quote
              </h3>
              <p className="text-clay-soft/80">
                Choose a start and end date above to see the full cost breakdown
                including rental fee, deposit, delivery and return.
              </p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

function addDaysIsoSafe(date: string, days: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function inclusiveDays(start: string, end: string): number {
  const d1 = new Date(`${start}T00:00:00Z`);
  const d2 = new Date(`${end}T00:00:00Z`);
  return Math.round((d2.getTime() - d1.getTime()) / 86_400_000) + 1;
}

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}
