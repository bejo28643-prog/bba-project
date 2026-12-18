import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Calendar,
  CalendarDays,
  Check,
  ChevronRight,
  Flag,
  Info,
  MapPin,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { BookingWidget } from "@/components/listings/booking-widget";
import { ListingCard } from "@/components/listings/listing-card";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { PageEntrance, Reveal } from "@/components/ui/reveal";
import {
  formatPKR,
  formatShortDate,
  initials,
  pluralize,
} from "@/lib/format";
import {
  getBlockedRanges,
  getRelatedListings,
} from "@/lib/listings";
import { compareDailyRateToGuideline, DEFAULT_COMMISSION_BPS } from "@/lib/pricing";
import { getListingBySlugDb } from "@/lib/data";

type ListingDetailProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const listing = await getListingBySlugDb(slug);
  if (!listing) return { title: "Listing not found" };

  const title = `${listing.title} (sample listing)`;
  const description = `${formatPKR(listing.dailyRatePkr)}/day in ${listing.area}, ${listing.city}. Sample listing for the BorrowBazar prototype â€” ${listing.description.slice(0, 120)}â€¦`;

  return {
    title,
    description,
    alternates: { canonical: `/rentals/${listing.slug}` },
    openGraph: {
      title: `${title} Â· BorrowBazar`,
      description,
      images: [{ url: listing.images[0].src, alt: listing.images[0].alt }],
    },
  };
}

export default async function ListingDetailPage({ params, searchParams }: ListingDetailProps) {
  const { slug } = await params;
  const query = await searchParams;

  const listing = await getListingBySlugDb(slug);
  if (!listing) notFound();

  const related = getRelatedListings(listing, undefined, 3);
  const now = new Date();
  const blockedRanges = getBlockedRanges(listing, now);
  const today = new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);

  const rawStart = first(query.start);
  const initialStart = rawStart && /^\d{4}-\d{2}-\d{2}$/.test(rawStart) ? rawStart : undefined;
  const rawDays = first(query.days);
  const parsedDays = rawDays && /^\d{1,2}$/.test(rawDays) ? Number.parseInt(rawDays, 10) : undefined;
  const initialDays =
    parsedDays && parsedDays >= listing.minRentalDays && parsedDays <= listing.maxRentalDays
      ? parsedDays
      : undefined;

  const rateCheck = compareDailyRateToGuideline(listing.dailyRatePkr, listing.retailValuePkr);
  const ratePositionLabel =
    rateCheck.position === "below"
      ? "below the indicative range"
      : rateCheck.position === "above"
        ? "above the indicative range"
        : rateCheck.position === "within"
          ? "within the indicative range"
          : null;

  const reportHref = `/contact?subject=${encodeURIComponent(`Report listing: ${listing.title}`)}&listing=${encodeURIComponent(listing.slug)}`;
  const image = listing.images[0];

  const quickFacts: [string, string][] = [
    ["Category", listing.categoryName],
    ["Brand / model", listing.brand ?? "Not specified by sample lender"],
    ["Condition", listing.condition],
    ["Rental duration", `${pluralize(listing.minRentalDays, "day")} to ${pluralize(listing.maxRentalDays, "day")}`],
  ];

  return (
    <>
      <PageEntrance className="shell">
        <section className="bg-forest pb-12 lg:pb-16">
          <div className="shell pt-5">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-[0.78rem] text-clay-soft">
                <li>
                  <Link href="/" className="rounded-sm transition-colors hover:text-clay">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="size-3.5" />
                </li>
                <li>
                  <Link href="/rentals" className="rounded-sm transition-colors hover:text-clay">
                    Rentals
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="size-3.5" />
                </li>
                <li>
                  <Link
                    href={`/categories/${listing.categorySlug}`}
                    className="rounded-sm transition-colors hover:text-clay"
                  >
                    {listing.categoryName}
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="size-3.5" />
                </li>
                <li aria-current="page" className="font-semibold text-cream">
                  {listing.title}
                </li>
              </ol>
            </nav>
          </div>
        </section>
      </PageEntrance>

      <Reveal delay={80}>
        <section className="border-t border-border bg-surface py-12 lg:py-16">
          <div className="shell mt-6 grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
            {/* Gallery + location strip */}
            <div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] border border-border bg-forest-soft/[0.10] shadow-card">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 640px, 100vw"
                  className="object-cover"
                />
                <Badge variant="sample" className="absolute top-4 left-4">
                  Sample listing Â· illustrative photo
                </Badge>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.8rem] text-clay-soft">
                <span className="flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-sand" aria-hidden="true" />
                  Approximate area: {listing.area}, {listing.city}
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="size-3.5 text-sand" aria-hidden="true" />
                  Condition recorded: {listing.condition}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="neutral" size="md">
                  {listing.categoryName}
                </Badge>
                <Badge variant="gold" size="md">
                  Condition: {listing.condition}
                </Badge>
                <Badge variant="outline" size="md">
                  {listing.deliveryAvailable ? "Delivery available" : "Pickup only"}
                </Badge>
              </div>
            </div>

            {/* Title, price, booking */}
            <div>
              <p className="eyebrow text-sand">
                <span className="inline-block size-1.5 rounded-full bg-clay" aria-hidden="true" />
                Sample rental listing
              </p>
              <h1 className="mt-3 font-display text-[2.15rem] leading-[1.05] font-medium text-cream sm:text-[2.65rem]">
                {listing.title}
              </h1>
              <p className="mt-4 text-[0.97rem] leading-relaxed text-clay-soft">{listing.description}</p>

              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="font-display text-[2rem] leading-none font-semibold text-cream">
                  {formatPKR(listing.dailyRatePkr)}
                </span>
                <span className="text-[0.9rem] font-medium text-clay-soft">/ day</span>
                <span className="inline-flex items-center rounded-full bg-forest-soft/[0.15] px-3 py-1.5 text-[0.74rem] font-semibold text-sand">
                  Refundable deposit {formatPKR(listing.depositPkr)}
                  <span className="ml-1 font-medium text-clay-soft">(proposed)</span>
                </span>
              </div>

              <div className="mt-5">
                <BookingWidget
                  slug={listing.slug}
                  dailyRatePkr={listing.dailyRatePkr}
                  depositPkr={listing.depositPkr}
                  deliveryAvailable={listing.deliveryAvailable}
                  deliveryFeePkr={listing.deliveryFeePkr}
                  returnFeePkr={listing.returnFeePkr}
                  minRentalDays={listing.minRentalDays}
                  maxRentalDays={listing.maxRentalDays}
                  commissionBps={DEFAULT_COMMISSION_BPS}
                  today={today}
                  blockedRanges={blockedRanges}
                  initialStart={initialStart}
                  initialDays={initialDays}
                />
              </div>

              <div className="mt-3 flex justify-end">
                <Link
                  href={reportHref}
                  className="inline-flex items-center gap-1.5 rounded-md py-1 text-[0.8rem] font-semibold text-clay-soft transition-colors hover:text-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <Flag className="size-3.5" aria-hidden="true" />
                  Report this listing
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Details */}
      <section className="border-t border-border bg-surface py-12 lg:py-16">
        <div className="shell grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-14">
          <div className="min-w-0 space-y-11">
            <div>
              <h2 className="font-display text-[1.8rem] leading-tight font-medium text-cream">
                About this item
              </h2>
              <p className="mt-3 text-[0.94rem] leading-relaxed text-clay-soft">{listing.description}</p>

              <dl className="mt-5 grid gap-px overflow-hidden rounded-[14px] border border-border bg-surface sm:grid-cols-2 shadow-card">
                {quickFacts.map(([label, value]) => (
                  <div key={label} className="bg-surface px-4 py-3.5">
                    <dt className="text-[0.68rem] font-bold tracking-[0.13em] text-sand uppercase">
                      {label}
                    </dt>
                    <dd className="mt-1 text-[0.9rem] font-semibold text-cream">{value}</dd>
                  </div>
                ))}
              </dl>

              {rateCheck.range && listing.retailValuePkr ? (
                <div className="mt-4 flex items-start gap-3 rounded-[12px] border border-gold/30 bg-forest-soft/[0.15] px-4 py-3.5">
                  <Info className="mt-0.5 size-4 shrink-0 text-gold-soft" aria-hidden="true" />
                  <p className="text-[0.82rem] leading-relaxed text-clay-soft">
                    <span className="font-bold">Preliminary pricing guideline: </span>
                    the proposal suggests 10%â€“25% of retail value per day. For a retail value of{" "}
                    {formatPKR(listing.retailValuePkr)}, the indicative range is{" "}
                    {formatPKR(rateCheck.range.minPkr)}â€“{formatPKR(rateCheck.range.maxPkr)} per day.
                    This sample listing is priced at {formatPKR(listing.dailyRatePkr)} per day â€”{" "}
                    {ratePositionLabel}. The guideline is preliminary and not a guaranteed quote;
                    final pricing is subject to review.
                  </p>
                </div>
              ) : (
                <div className="mt-4 flex items-start gap-3 rounded-[12px] border border-border bg-surface p-4 shadow-card">
                  <Info className="mt-0.5 size-4 shrink-0 text-sand" aria-hidden="true" />
                  <p className="text-[0.82rem] leading-relaxed text-clay-soft">
                    <span className="font-bold">Preliminary pricing guideline: </span>
                    the proposal suggests 10%â€“25% of retail value per day when the retail value is
                    known. This sample lender did not provide one; the listed rate is not a
                    guaranteed quote.
                  </p>
                </div>
              )}
            </div>

            <div>
              <h2 className="font-display text-[1.8rem] leading-tight font-medium text-cream">
                Condition &amp; existing damage
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[14px] border border-border bg-surface p-5 shadow-card">
                  <h3 className="font-sans text-[0.7rem] font-bold tracking-[0.13em] text-sand uppercase">
                    Condition notes
                  </h3>
                  <p className="mt-2.5 text-[0.9rem] leading-relaxed text-clay-soft">
                    {listing.conditionNotes}
                  </p>
                </div>
                <div className="rounded-[14px] border border-border bg-surface p-5 shadow-card">
                  <h3 className="font-sans text-[0.7rem] font-bold tracking-[0.13em] text-sand uppercase">
                    Disclosed damage or limitations
                  </h3>
                  <p className="mt-2.5 text-[0.9rem] leading-relaxed text-clay-soft">
                    {listing.existingDamage}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-[0.78rem] leading-relaxed text-clay-soft">
                Condition notes describe this sample record. In a live rental, photos and notes
                would be recorded before dispatch, on receipt and at return.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[1.8rem] leading-tight font-medium text-cream">
                Rental rules &amp; return expectations
              </h2>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {listing.rentalRules.map((rule) => (
                  <li key={rule} className="flex gap-2.5 text-[0.9rem] leading-relaxed text-clay-soft">
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-clay text-cream">
                      <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {rule}
                  </li>
                ))}
              </ul>
              <div className="mt-5 rounded-[14px] border border-border bg-surface p-5 shadow-card">
                <h3 className="font-sans text-[0.7rem] font-bold tracking-[0.13em] text-sand uppercase">
                  Returning the item
                </h3>
                <p className="mt-2.5 text-[0.9rem] leading-relaxed text-clay-soft">
                  {listing.returnExpectations}
                </p>
              </div>
            </div>

            <div>
              <h2 className="font-display text-[1.8rem] leading-tight font-medium text-cream">
                Pickup, delivery &amp; availability
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[14px] border border-border bg-surface p-5 shadow-card">
                  <span className="inline-flex size-9 items-center justify-center rounded-[9px] bg-forest-soft/[0.15] text-sand">
                    <Truck className="size-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 font-display text-[1.25rem] leading-tight font-medium text-cream">
                    Pickup &amp; delivery
                  </h3>
                  <p className="mt-2 text-[0.88rem] leading-relaxed text-clay-soft">{listing.pickupNote}</p>
                  <p className="mt-3 border-t border-border pt-3 text-[0.8rem] leading-relaxed text-clay-soft">
                    {listing.deliveryAvailable
                      ? `Illustrative one-way delivery ${formatPKR(listing.deliveryFeePkr)} and return ${formatPKR(listing.returnFeePkr)}, shown separately from the rental fee. Delivery providers are not yet integrated.`
                      : "This sample listing is pickup only; no delivery charge applies."}
                  </p>
                </div>

                <div className="rounded-[14px] border border-border bg-surface p-5 shadow-card">
                  <span className="inline-flex size-9 items-center justify-center rounded-[9px] bg-forest-soft/[0.15] text-sand">
                    <CalendarDays className="size-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 font-display text-[1.25rem] leading-tight font-medium text-cream">
                    Sample availability windows
                  </h3>
                  {blockedRanges.length > 0 ? (
                    <ul className="mt-2.5 space-y-2">
                      {blockedRanges.map((range) => (
                        <li key={`${range.from}-${range.to}`} className="text-[0.86rem] leading-relaxed text-clay-soft">
                          <span className="font-semibold">
                            {formatShortDate(range.from)} â€“ {formatShortDate(range.to)}
                          </span>
                          <span className="block text-[0.78rem] text-clay-soft/80">{range.reason}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-[0.88rem] leading-relaxed text-clay-soft">
                      No blocked dates in the next few weeks.
                    </p>
                  )}
                  <p className="mt-3 border-t border-border pt-3 text-[0.8rem] leading-relaxed text-clay-soft">
                    Dates outside these windows show as free in the sample calendar. This is
                    illustrative availability, not a confirmed live calendar.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5">
            <div className="rounded-[16px] border border-border bg-surface p-5 sm:p-6 shadow-card">
              <p className="eyebrow text-sand">
                <span className="inline-block size-1.5 rounded-full bg-clay" aria-hidden="true" />
                Listed by
              </p>
              <div className="mt-4 flex items-center gap-3.5">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-clay font-display text-[1.1rem] font-semibold text-cream">
                  {initials(listing.owner.displayName)}
                </span>
                <div>
                  <h3 className="mt-3 font-display text-[1.25rem] leading-tight font-medium text-cream">
                    {listing.owner.displayName}
                  </h3>
                  <p className="mt-0.5 text-[0.8rem] text-clay-soft">
                    {listing.owner.area}, {listing.owner.city}
                  </p>
                </div>
              </div>
              <Badge variant="neutral" size="md" className="mt-4">
                Sample lender profile
              </Badge>
              <p className="mt-3 text-[0.88rem] leading-relaxed text-clay-soft">{listing.owner.bio}</p>
              <p className="mt-4 border-t border-border pt-3.5 text-[0.8rem] leading-relaxed text-clay-soft/80">
                Only public profile details are shown. Phone numbers, email addresses and exact home
                addresses stay private by default; arrangements happen through BorrowBazar.
              </p>
            </div>

            <div className="mt-5 rounded-[16px] border border-border bg-surface p-5 sm:p-6 shadow-card">
              <Link
                href={`/rentals/${listing.slug}/book`}
                className="w-full flex items-center justify-center gap-2.5 rounded-[12px] bg-clay text-cream px-5 py-3.5 font-semibold text-[0.95rem] hover:bg-cocoa transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <Calendar className="size-5" aria-hidden="true" />
                Request to book
              </Link>
              <p className="mt-3 text-[0.78rem] leading-relaxed text-clay-soft/80">
                Select dates and submit a booking request. The lender reviews and
                accepts or declines. No payment is taken in this prototype.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-[16px] bg-forest p-5 text-cream sm:p-6">
              <div className="bg-rule-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
              <div className="relative">
                <span className="inline-flex size-10 items-center justify-center rounded-[10px] bg-clay/10 text-gold">
                  <ShieldCheck className="size-5" aria-hidden="true" />
                </span>
                <h2 className="mt-3.5 font-display text-[1.45rem] leading-tight font-medium text-cream">
                  Proposed protection process
                </h2>
                <ul className="mt-4 space-y-3">
                  {[
                    "Condition photos and notes before dispatch, on receipt and at return.",
                    "A refundable deposit, held separately from rental revenue (proposed).",
                    "Issue reporting with evidence and a recorded review before any deposit deduction.",
                  ].map((item) => (
                    <li key={item} className="flex gap-2.5 text-[0.86rem] leading-relaxed text-clay-soft">
                      <span className="mt-0.5 inline-flex size-4.5 shrink-0 items-center justify-center rounded-full bg-clay text-cream">
                        <Check className="size-2.5" strokeWidth={3} aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[0.74rem] leading-relaxed text-clay-soft/80">
                  These safeguards describe the intended model. Insurance, identity checks and live
                  payments are not integrated in this prototype.
                </p>
                <Link
                  href="/safety"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-md text-[0.84rem] font-bold text-clay underline decoration-clay/40 underline-offset-4 transition-colors hover:decoration-clay focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  Trust &amp; safety approach
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-[16px] border border-dashed border-clay/20 bg-surface p-5 text-[0.82rem] leading-relaxed text-clay-soft">
              <span className="font-bold text-sand">About this listing: </span>
              this is a seeded sample record for the BorrowBazar prototype. The item, lender, price,
              photos and condition notes are illustrative; no real rental is taking place.
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 ? (
        <Reveal delay={260}>
          <section className="bg-forest py-14 lg:py-18">
            <div className="shell">
              <SectionHeading
                eyebrow="More to explore"
                title="You might also need these."
                description="Other sample listings from the same category or nearby."
                action={
                  <Link
                    href="/rentals"
                    className="inline-flex items-center gap-1.5 rounded-md text-[0.88rem] font-bold text-clay underline decoration-clay/60 underline-offset-[5px] transition-colors hover:decoration-clay focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    View all rentals
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                }
              />
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                {related.map((item) => (
                  <ListingCard key={item.id} listing={item} />
                ))}
              </div>
            </div>
          </section>
        </Reveal>
      ) : null}
    </>
  );
}

