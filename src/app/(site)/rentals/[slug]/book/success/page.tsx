import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { QuoteSummary } from "@/components/bookings/quote-breakdown";
import { formatPKR } from "@/lib/format";
import { getBookingById, getListingBySlugDb } from "@/lib/data";
import { buildBookingQuote, formatRentalRange } from "@/lib/bookings";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type SuccessPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<{ title: string; description: string }> {
  const { slug } = await params;
  const listing = await getListingBySlugDb(slug);
  if (!listing) return { title: "Booking submitted", description: "" };

  return {
    title: `Booking submitted â€” ${listing.title} Â· BorrowBazar`,
    description: `Your booking request for ${listing.title} has been submitted. Sample listing â€” BorrowBazar prototype.`,
  };
}

export default async function SuccessPage({ params, searchParams }: SuccessPageProps) {
  const { slug } = await params;
  const query = await searchParams;

  const listing = await getListingBySlugDb(slug);
  if (!listing) notFound();

  const bookingId = first(query.booking);
  const booking = bookingId ? await getBookingById(bookingId) : null;
  const rawStart = first(query.start);
  const rawEnd = first(query.end);
  const startDate = rawStart && /^\d{4}-\d{2}-\d{2}$/.test(rawStart) ? rawStart : null;
  const endDate = rawEnd && /^\d{4}-\d{2}-\d{2}$/.test(rawEnd) ? rawEnd : null;
  const quote = startDate && endDate ? buildBookingQuote({ listing, startDate, endDate }) : null;

  if (!bookingId || !booking || !startDate || !endDate || !quote) {
    return (
      <div className="space-y-6">
        <SectionHeading
          eyebrow="Booking confirmation"
          title={<span className="section-title-underline">No verified booking</span>}
          description="We cannot confirm a request without a saved booking reference."
        />
        <div className="rounded-[16px] border border-dashed border-border bg-surface p-10 text-center">
          <p className="text-[0.9rem] leading-relaxed text-clay-soft/85">
            Open this page from a completed booking submission. If the database is
            unavailable, no request was saved and no confirmation is shown.
          </p>
          <Link
            href={`/rentals/${slug}/book`}
            className={cn(buttonVariants({ variant: "primary", size: "md" }), "mt-5")}
          >
            Start a booking
          </Link>
        </div>
      </div>
    );
  }

  const bookingStatus = typeof booking.status === "string" ? booking.status : "pending";

  return (
    <div className="space-y-8">
      {/* Header */}
      <Reveal className="mb-2">
        <SectionHeading
          eyebrow="Booking request submitted"
          title={<span className="section-title-underline">Thank you</span>}
          description="Your request has been sent to the lender. They will review and accept or decline. No payment is taken in this prototype."
        />
      </Reveal>

      <div className="grid gap-8 lg:grid-cols-[1fr_420px] lg:gap-10">
        {/* Main: confirmation summary */}
        <div>
          <div className="rounded-[16px] border border-border bg-surface p-6 sm:p-8 shadow-card">
            <div className="flex items-center gap-3 mb-6">
              <div className="size-12 rounded-full bg-clay/[0.10] flex items-center justify-center text-gold">
                <CheckCircle className="size-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[0.8rem] font-bold text-clay-soft uppercase tracking-[0.1em]">
                  Request sent
                </p>
                <h2 className="font-display text-[1.5rem] leading-tight font-medium text-cream">
                  {listing.title}
                </h2>
                <p className="mt-1 text-[0.84rem] text-clay-soft/80">
                  {listing.area}, {listing.city}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-border/30">
                <div>
                  <p className="text-[0.82rem] text-clay-soft/90">Booking reference</p>
                  <p className="text-[0.9rem] font-medium text-cream">{bookingId}</p>
                </div>
                <span className="text-[0.84rem] font-semibold text-sand uppercase">
                  {bookingStatus}
                </span>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-border/30">
                <div>
                  <p className="text-[0.82rem] text-clay-soft/90">Rental dates</p>
                  <p className="text-[0.9rem] font-medium text-cream">
                    {formatRentalRange(startDate, endDate)}
                  </p>
                </div>
                <span className="text-[0.84rem] font-semibold text-sand">
                  {quote.rentalDays} day{quote.rentalDays === 1 ? "" : "s"}
                </span>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-border/30">
                <div>
                  <p className="text-[0.82rem] text-clay-soft/90">Estimated total</p>
                  <p className="text-[0.8rem] text-clay-soft/70">
                    Rental fee + deposit + delivery + return
                  </p>
                </div>
                <span className="font-display text-[1.25rem] leading-none font-semibold text-cream">
                  {formatPKR(quote.estimatedTotalPkr)}
                </span>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-border/30">
                <div>
                  <p className="text-[0.82rem] text-clay-soft/90">Refundable deposit</p>
                  <p className="text-[0.8rem] text-clay-soft/70">
                    Held separately, returned after check-in
                  </p>
                </div>
                <span className="font-semibold text-sand">{formatPKR(quote.depositPkr)}</span>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-border/30">
                <div>
                  <p className="text-[0.82rem] text-clay-soft/90">Lender</p>
                  <p className="text-[0.84rem] text-clay-soft/80">
                    {listing.owner.displayName}
                  </p>
                </div>
                <span className="text-[0.84rem] text-clay-soft/70">
                  Status: {bookingStatus}
                </span>
              </div>
            </div>

            <QuoteSummary quote={quote} />

            <div className="mt-6 rounded-[14px] border border-gold/30 bg-gold/10 p-5">
              <h4 className="font-display text-[1rem] leading-tight font-medium text-clay-soft mb-2">
                What happens next
              </h4>
              <ol className="list-decimal list-inside space-y-2 text-[0.82rem] text-clay-soft/80">
                <li>The lender reviews your request and accepts or declines</li>
                <li>If accepted, you&apos;ll arrange pickup or delivery directly</li>
                <li>Condition is checked before dispatch and at return</li>
                <li>Deposit is refunded minus any verified deduction</li>
                <li>You can leave a review after the rental completes</li>
              </ol>
            </div>
          </div>

          <div className="mt-6 rounded-[14px] border border-border/30 bg-surface/30 p-5 text-[0.82rem] leading-relaxed text-clay-soft/85">
            <span className="font-semibold text-sand">Data notice: </span>
            This confirmation is shown only after a matching booking row was
            verified in Supabase. No payment has been taken.
          </div>
        </div>

        {/* Sidebar: next actions */}
        <aside className="space-y-5">
          <div className="rounded-[16px] border border-border bg-surface p-5 sm:p-6 shadow-card">
            <h3 className="font-display text-[1.25rem] leading-tight font-medium text-cream mb-4">
              Track your booking
            </h3>
            <p className="text-[0.82rem] text-clay-soft/80 mb-5">
              Your booking will appear in your dashboard once the lender responds.
            </p>
            <Link
              href="/lender/bookings"
              className={cn(buttonVariants({ variant: "primary", size: "lg" }), "w-full")}
            >
              View my bookings <ArrowLeft className="size-4 ml-2" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-[14px] border border-border/30 bg-surface/30 p-5 text-[0.82rem] leading-relaxed text-clay-soft/85">
            <span className="font-semibold text-sand">Next step: </span>
            The lender reviews pending requests in their dashboard. Payment and
            deposit collection are not implemented in this prototype.
          </div>
        </aside>
      </div>
    </div>
  );
}

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

