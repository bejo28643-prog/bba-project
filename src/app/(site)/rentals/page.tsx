import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, PageEntrance } from "@/components/ui/reveal";
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  SearchX,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { FilterForm } from "@/components/listings/filter-form";
import { ListingCard } from "@/components/listings/listing-card";
import { MobileFilters } from "@/components/listings/mobile-filters";
import { SortSelect, SortSelectFallback } from "@/components/listings/sort-select";
import { PageHeader } from "@/components/layout/page-header";
import { buttonVariants } from "@/components/ui/button";
import { categories } from "@/data/sample-listings";
import { formatPKR, formatShortDate } from "@/lib/format";
import {
  buildQueryString,
  filterAndSortListings,
  paginate,
  parseListingFilters,
  sampleListings,
} from "@/lib/listings";
import { getListings, isSupabaseConfigured } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { ListingFilters } from "@/types/marketplace";

export const metadata: Metadata = {
  title: "Browse sample rentals",
  description:
    "Browse the BorrowBazar sample catalogue of tools, clothing-care appliances, household helpers and gathering items in Islamabad and Rawalpindi. Filter by category, city, price, condition and dates.",
  alternates: { canonical: "/rentals" },
};

type RawSearchParams = Record<string, string | string[] | undefined>;

function filtersToQuery(filters: ListingFilters, page?: number): string {
  return buildQueryString({
    q: filters.q,
    category: filters.category,
    city: filters.city,
    minPrice: filters.minPricePkr,
    maxPrice: filters.maxPricePkr,
    condition: filters.condition,
    delivery: filters.deliveryOnly ? "1" : undefined,
    from: filters.from,
    to: filters.to,
    sort: filters.sort && filters.sort !== "relevance" ? filters.sort : undefined,
    page: page && page > 1 ? page : undefined,
  });
}

export default async function RentalsPage({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  const params = await searchParams;
  const parsed = parseListingFilters(params);
  const { filters, dateRange } = parsed;

  const live = isSupabaseConfigured();
  const allResults = live ? await getListings(filters) : filterAndSortListings(filters);
  const pagination = paginate(allResults, parsed.page);
  const totalSamples = live ? allResults.length : sampleListings.length;

  const hrefWith = (overrides: Partial<ListingFilters>, page?: number) =>
    `/rentals${filtersToQuery({ ...filters, ...overrides }, page)}`;

  const activeChips: { key: string; label: string; remove: Partial<ListingFilters> }[] = [];
  if (filters.q) {
    activeChips.push({ key: "q", label: `Search: â€œ${filters.q}â€`, remove: { q: undefined } });
  }
  if (filters.category) {
    const category = categories.find((item) => item.slug === filters.category);
    activeChips.push({
      key: "category",
      label: category?.name ?? filters.category,
      remove: { category: undefined },
    });
  }
  if (filters.city) {
    activeChips.push({ key: "city", label: filters.city, remove: { city: undefined } });
  }
  if (filters.condition) {
    activeChips.push({
      key: "condition",
      label: `Condition: ${filters.condition}`,
      remove: { condition: undefined },
    });
  }
  if (filters.minPricePkr !== undefined) {
    activeChips.push({
      key: "minPrice",
      label: `From ${formatPKR(filters.minPricePkr)} / day`,
      remove: { minPricePkr: undefined },
    });
  }
  if (filters.maxPricePkr !== undefined) {
    activeChips.push({
      key: "maxPrice",
      label: `Up to ${formatPKR(filters.maxPricePkr)} / day`,
      remove: { maxPricePkr: undefined },
    });
  }
  if (filters.deliveryOnly) {
    activeChips.push({
      key: "delivery",
      label: "Delivery available",
      remove: { deliveryOnly: undefined },
    });
  }
  if (dateRange) {
    activeChips.push({
      key: "dates",
      label: `${formatShortDate(dateRange.from)} â€“ ${formatShortDate(dateRange.to)}`,
      remove: { from: undefined, to: undefined },
    });
  }

  const resultLabel =
    pagination.totalItems === 0
      ? "No sample rentals match your filters"
      : `Showing ${pagination.firstIndex}â€“${pagination.lastIndex} of ${pagination.totalItems} sample ${
          pagination.totalItems === 1 ? "rental" : "rentals"
        }`;

  return (
    <>
      <PageEntrance className="shell">
        <PageHeader
        eyebrow="Browse rentals"
        title="Find it. Borrow it. Return it."
        description={`Explore ${totalSamples} sample listings across Islamabad and Rawalpindi. Filter by category, city, daily price, condition and dates to see how discovery works in the prototype.`}
      />
      </PageEntrance>

      <Reveal delay={80}>
      <section className="bg-forest py-10 lg:py-12">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
            {/* Desktop filter sidebar */}
            <aside className="hidden lg:block" aria-label="Filter rentals">
              <div className="sticky top-[124px] rounded-[14px] border border-border bg-surface p-5">
                <div className="mb-4 flex items-center gap-2">
                  <SlidersHorizontal className="size-4 text-clay" aria-hidden="true" />
                  <h2 className="font-display text-[1.3rem] leading-none font-medium text-cream">
                    Filters
                  </h2>
                </div>
                <FilterForm filters={filters} idPrefix="desktop" />
              </div>
            </aside>

            {/* Results */}
            <div className="min-w-0">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-[0.92rem] font-bold text-cream" aria-live="polite">
                    {resultLabel}
                  </p>
                  <p className="mt-1 text-[0.78rem] text-clay-soft">
                    Illustrative sample catalogue Â· Prices in PKR per day
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <Suspense fallback={<SortSelectFallback />}>
                    <SortSelect value={filters.sort ?? "relevance"} />
                  </Suspense>
                  <MobileFilters activeCount={activeChips.length}>
                    <FilterForm filters={filters} idPrefix="mobile" />
                  </MobileFilters>
                </div>
              </div>

              {activeChips.length > 0 ? (
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className="text-[0.74rem] font-bold tracking-[0.1em] text-clay-soft uppercase">
                    Active
                  </span>
                  {activeChips.map((chip) => (
                    <Link
                      key={chip.key}
                      href={hrefWith(chip.remove)}
                      aria-label={`Remove filter: ${chip.label}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border/30 bg-forest-soft/[0.10] py-1.5 pr-2 pl-3 text-[0.78rem] font-semibold text-sand transition-colors hover:border-border hover:bg-forest-soft/[0.20] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      {chip.label}
                      <span className="inline-flex size-4 items-center justify-center rounded-full bg-forest-soft/[0.15]">
                        <X className="size-2.5" strokeWidth={2.6} aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                  <Link
                    href="/rentals"
                    className="ml-1 rounded-md px-1.5 py-1 text-[0.78rem] font-bold text-sand underline decoration-clay/40 underline-offset-4 transition-colors hover:text-cream hover:decoration-clay focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    Clear all
                  </Link>
                </div>
              ) : null}

              {parsed.datesSwapped ? (
                <p className="mt-4 flex items-start gap-2 rounded-[10px] border border-gold/30 bg-forest-soft/[0.15] px-3.5 py-2.5 text-[0.8rem] text-sand">
                  <AlertCircle className="mt-0.5 size-4 shrink-0 text-gold-soft" aria-hidden="true" />
                  The date range was reversed, so it has been read as{" "}
                  <span className="font-semibold">
                    {dateRange ? `${formatShortDate(dateRange.from)} â€“ ${formatShortDate(dateRange.to)}` : ""}
                  </span>
                  .
                </p>
              ) : null}
              {parsed.droppedInvalidDate ? (
                <p className="mt-4 flex items-start gap-2 rounded-[10px] border border-gold/30 bg-forest-soft/[0.15] px-3.5 py-2.5 text-[0.8rem] text-sand">
                  <AlertCircle className="mt-0.5 size-4 shrink-0 text-gold-soft" aria-hidden="true" />
                  One of the dates entered was not valid and was ignored.
                </p>
              ) : null}

              {pagination.totalItems === 0 ? (
                <div className="mt-6 rounded-[16px] border border-dashed border-clay/20 bg-surface px-6 py-14 text-center">
                  <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-forest-soft/[0.15] text-sand">
                    <SearchX className="size-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 font-display text-[1.7rem] leading-tight font-medium text-cream">
                    No sample rentals match those filters.
                  </h2>
                  <p className="mx-auto mt-2.5 max-w-md text-[0.92rem] leading-relaxed text-clay-soft/85">
                    Try a broader price range or remove one of the filters. If you are looking for
                    something that is not in the sample catalogue, post a request and tell nearby
                    owners what you need.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <Link href="/rentals" className={cn(buttonVariants({ variant: "primary", size: "md" }))}>
                      Clear all filters
                    </Link>
                    <Link href="/post-request" className={cn(buttonVariants({ variant: "secondary", size: "md" }))}>
                      Post a request
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  {dateRange ? (
                    <p className="mt-5 text-[0.8rem] leading-relaxed text-clay-soft">
                      Availability check: showing sample listings that are free from{" "}
                      <span className="font-semibold text-cream">{formatShortDate(dateRange.from)}</span> to{" "}
                      <span className="font-semibold text-cream">{formatShortDate(dateRange.to)}</span>.
                    </p>
                  ) : null}

                  <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-5">
                    {pagination.items.map((listing, index) => (
                      <ListingCard
                        key={listing.id}
                        listing={listing}
                        priority={index < 3}
                        availability={dateRange ? { available: true } : undefined}
                      />
                    ))}
                  </div>

                  {pagination.totalPages > 1 ? (
                    <nav
                      aria-label="Pagination"
                      className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6"
                    >
                      <p className="text-[0.82rem] font-medium text-clay-soft">
                        Page {pagination.currentPage} of {pagination.totalPages}
                      </p>
                      <div className="flex items-center gap-1.5">
                        {pagination.hasPrevious ? (
                          <Link
                            href={hrefWith({}, pagination.currentPage - 1)}
                            aria-label="Previous page"
                            className="inline-flex size-10 items-center justify-center rounded-[10px] border border-border/30 text-sand transition-colors hover:bg-forest-soft/[0.10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                          >
                            <ChevronLeft className="size-4" aria-hidden="true" />
                          </Link>
                        ) : (
                          <span
                            aria-disabled="true"
                            className="inline-flex size-10 items-center justify-center rounded-[10px] border border-border/40 text-sand/60"
                          >
                            <ChevronLeft className="size-4" aria-hidden="true" />
                          </span>
                        )}

                        {Array.from({ length: pagination.totalPages }, (_, index) => index + 1).map((pageNumber) => {
                          const active = pageNumber === pagination.currentPage;
                          return (
                            <Link
                              key={pageNumber}
                              href={hrefWith({}, pageNumber)}
                              aria-current={active ? "page" : undefined}
                              className={cn(
                                "inline-flex size-10 items-center justify-center rounded-[10px] text-[0.86rem] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                                active
                                  ? "bg-clay text-cream"
                                  : "border border-border/30 text-sand hover:bg-forest-soft/[0.10]",
                              )}
                            >
                              {pageNumber}
                            </Link>
                          );
                        })}

                        {pagination.hasNext ? (
                          <Link
                            href={hrefWith({}, pagination.currentPage + 1)}
                            aria-label="Next page"
                            className="inline-flex size-10 items-center justify-center rounded-[10px] border border-border/30 text-sand transition-colors hover:bg-forest-soft/[0.10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                          >
                            <ChevronRight className="size-4" aria-hidden="true" />
                          </Link>
                        ) : (
                          <span
                            aria-disabled="true"
                            className="inline-flex size-10 items-center justify-center rounded-[10px] border border-border/40 text-sand/60"
                          >
                            <ChevronRight className="size-4" aria-hidden="true" />
                          </span>
                        )}
                      </div>
                    </nav>
                  ) : null}
                </>
              )}
            </div>
          </div>
        </div>
      </section>
      </Reveal>
    </>
  );
}

