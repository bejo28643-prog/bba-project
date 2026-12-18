import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { QuoteBreakdown } from "@/components/bookings/quote-breakdown";
import { SubmitBookingButton } from "@/components/bookings/submit-booking-button";
import { formatPKR } from "@/lib/format";
import { getListingBySlugDb } from "@/lib/data";
import { buildBookingQuote, formatRentalRange } from "@/lib/bookings";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ConfirmPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<{ title: string; description: string }> {
  const { slug } = await params;
  const listing = await getListingBySlugDb(slug);
  if (!listing) return { title: "Confirm booking not found", description: "" };

  return {
    title: `Confirm booking — ${listing.title} · BorrowBazar`,
    description: `Confirm your booking request for ${listing.title}. Sample listing — BorrowBazar prototype.`,
  };
}

export default async function ConfirmPage({ params, searchParams }: ConfirmPageProps) {
  const { slug } = await params;
  const query = await searchParams;

  const listing = await getListingBySlugDb(slug);
  if (!listing) notFound();

  const rawStart = first(query.start);
  const rawEnd = first(query.end);
  const startDate = rawStart && /^\d{4}-\d{2}-\d{2}$/.test(rawStart) ? rawStart : null;
  const endDate = rawEnd && /^\d{4}-\d{2}-\d{2}$/.test(rawEnd) ? rawEnd : null;

  const quote = startDate && endDate ? buildBookingQuote({ listing, startDate, endDate }) : null;

  if (!startDate || !endDate || !quote) {
    return (
      <div className="space-y-6">
        <SectionHeading
          eyebrow="Confirm booking"
          title={<span className="section-title-underline">Choose your dates first</span>}
          description="A valid rental range is required before a booking can be confirmed."
        />
        <div className="rounded-[16px] border border-dashed border-border bg-surface p-10 text-center">
          <p className="text-[0.9rem] leading-relaxed text-clay-soft/85">
            Select a start and end date on the booking page to see your quote.
          </p>
          <Link
            href={`/rentals/${slug}/book`}
            className={cn(buttonVariants({ variant: "primary", size: "md" }), "mt-5")}
          >
            Choose dates
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <Reveal className="mb-2">
        <SectionHeading
          eyebrow="Confirm booking"
          title={<span className="section-title-underline">Review before you request</span>}
          description="Check the dates, item and total below. Submitting sends a request to the lender — they accept or decline. No payment is taken in this prototype."
        />
      </Reveal>

      <div className="grid gap-8 lg:grid-cols-[1fr_420px] lg:gap-10">
        {/* Main: booking summary */}
        <div>
          <div className="rounded-[16px] border border-border bg-surface p-6 sm:p-8 shadow-card">
            <div className="flex items-center gap-3 mb-6">
              <Image
                src={listing.images[0].src}
                alt={listing.images[0].alt}
                className="size-16 rounded-[10px] object-cover"
                width={64}
                height={64}
              />
              <div>
                <p className="text-[0.8rem] font-bold text-clay-soft uppercase tracking-[0.1em]">
                  Sample listing · illustrative photo
                </p>
                <h2 className="font-display text-[1.5rem] leading-tight font-medium text-cream">
                  {listing.title}
                </h2>
                <p className="mt-1 text-[0.84rem] text-clay-soft/80">
                  {listing.categoryName} · {listing.area}, {listing.city}
                </p>
              </div>
            </div>

            <div className="space-y-4">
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
                  <p className="text-[0.82rem] text-clay-soft/90">Pickup / return</p>
                  <p className="text-[0.84rem] text-clay-soft/80">
                    {listing.pickupNote}
                  </p>
                </div>
                <span className="text-[0.84rem] text-clay-soft/70">
                  {listing.deliveryAvailable ? "Delivery available" : "Pickup only"}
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
            </div>

            <QuoteBreakdown quote={quote} />

            <div className="mt-6 rounded-[14px] border border-gold/30 bg-gold/10 p-5">
              <h4 className="font-display text-[1rem] leading-tight font-medium text-clay-soft mb-2">
                What happens next
              </h4>
              <ol className="list-decimal list-inside space-y-2 text-[0.82rem] text-clay-soft/80">
                <li>Submit your request — it goes to {listing.owner.displayName}</li>
                <li>The lender accepts or declines within the sample timeline</li>
                <li>If accepted, arrange pickup or delivery directly</li>
                <li>Condition is checked before dispatch and at return</li>
                <li>Deposit is refunded minus any verified deduction</li>
              </ol>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <SubmitBookingButton
                listingSlug={slug}
                startDate={startDate}
                endDate={endDate}
              />
              <Link
                href={`/rentals/${slug}`}
                className={cn(buttonVariants({ variant: "outlineLight", size: "md" }), "w-full text-center")}
              >
                <ArrowLeft className="size-4 mr-2" aria-hidden="true" />
                Back to listing
              </Link>
            </div>
          </div>

          {/* Prototype notice */}
          <div className="mt-6 rounded-[14px] border border-border/30 bg-surface/30 p-5 text-[0.82rem] leading-relaxed text-clay-soft/85">
            <span className="font-semibold text-sand">Data notice: </span>
            The request is saved only when the database tables exist and you are
            signed in. If the backend is unavailable, the form shows the exact
            error instead of claiming success.
          </div>
        </div>

        {/* Sidebar: quote summary */}
        <aside className="space-y-5">
          <div className="rounded-[16px] border border-border bg-surface p-5 sm:p-6 shadow-card sticky top-6">
            <h3 className="font-display text-[1.25rem] leading-tight font-medium text-cream mb-4">
              Estimated total
            </h3>
            <QuoteBreakdown quote={quote} />
            <div className="mt-6 flex flex-col gap-3">
              <SubmitBookingButton
                listingSlug={slug}
                startDate={startDate}
                endDate={endDate}
              />
              <Link
                href={`/rentals/${slug}`}
                className={cn(buttonVariants({ variant: "outlineLight", size: "md" }), "w-full text-center")}
              >
                <ArrowLeft className="size-4 mr-2" aria-hidden="true" />
                Back to listing
              </Link>
            </div>
          </div>

          <div className="rounded-[14px] border border-border/30 bg-surface/30 p-5 text-[0.82rem] leading-relaxed text-clay-soft/85">
            <span className="font-semibold text-sand">Backend status: </span>
            You will see a booking reference after a successful submission. Sample
            catalogue items that are not in the database cannot be booked live.
          </div>
        </aside>
      </div>
    </div>
  );
}

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}
