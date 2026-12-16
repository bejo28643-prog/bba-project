import { categories, sampleListings } from "@/data/sample-listings";
import {
  addDaysIso,
  parseIsoDate,
  todayIso,
} from "@/lib/format";
import {
  CITIES,
  CONDITIONS,
  LISTING_SORTS,
  type Category,
  type Listing,
  type ListingFilters,
  type ListingSort,
} from "@/types/marketplace";

export { categories, sampleListings };

export const LISTINGS_PAGE_SIZE = 6;

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function isKnownCategory(categorySlug: string): boolean {
  return categories.some((category) => category.slug === categorySlug);
}

export function getListingsByCategory(categorySlug: string, listings: Listing[] = sampleListings): Listing[] {
  return listings.filter((listing) => listing.status === "published" && listing.categorySlug === categorySlug);
}

export function getListingBySlug(slug: string, listings: Listing[] = sampleListings): Listing | undefined {
  return listings.find((listing) => listing.slug === slug && listing.status === "published");
}

export function getFeaturedListings(listings: Listing[] = sampleListings): Listing[] {
  return listings.filter((listing) => listing.status === "published" && listing.featured);
}

export function getRelatedListings(
  current: Listing,
  listings: Listing[] = sampleListings,
  limit = 3,
): Listing[] {
  return listings
    .filter((listing) => listing.id !== current.id && listing.status === "published")
    .sort((a, b) => {
      const score = (listing: Listing) =>
        (listing.categorySlug === current.categorySlug ? 2 : 0) +
        (listing.city === current.city ? 1 : 0);
      return score(b) - score(a) || b.createdAt.localeCompare(a.createdAt);
    })
    .slice(0, limit);
}

/* -------------------------------------------------------------------------- */
/*  Availability — sample windows are stored as offsets from "today"          */
/* -------------------------------------------------------------------------- */

export interface BlockedRange {
  from: string;
  to: string;
  reason: string;
}

export function getBlockedRanges(listing: Listing, now: Date = new Date()): BlockedRange[] {
  const today = todayIso(now);
  return listing.unavailableWindows
    .map((window) => ({
      from: addDaysIso(today, window.startOffsetDays),
      to: addDaysIso(today, window.endOffsetDays),
      reason: window.reason,
    }))
    .filter((range) => range.to >= today)
    .sort((a, b) => a.from.localeCompare(b.from));
}

/**
 * Can this listing be rented for the inclusive range [startIso, endIso]?
 * Dates in the past, reversed ranges and overlapping blocked windows are rejected.
 */
export function isRangeAvailable(
  listing: Listing,
  startIso: string,
  endIso: string,
  now: Date = new Date(),
): boolean {
  if (!parseIsoDate(startIso) || !parseIsoDate(endIso)) return false;
  if (startIso > endIso) return false;

  const today = todayIso(now);
  if (startIso < today) return false;

  return !getBlockedRanges(listing, now).some(
    (blocked) => startIso <= blocked.to && endIso >= blocked.from,
  );
}

/** Earliest start date (within 120 days) that fits a rental of `rentalDays`. */
export function getNextAvailableDate(
  listing: Listing,
  rentalDays = 1,
  now: Date = new Date(),
): string | null {
  const today = todayIso(now);
  for (let offset = 0; offset <= 120; offset += 1) {
    const start = addDaysIso(today, offset);
    const end = addDaysIso(start, Math.max(rentalDays, 1) - 1);
    if (isRangeAvailable(listing, start, end, now)) return start;
  }
  return null;
}

/* -------------------------------------------------------------------------- */
/*  Filter parsing (URL search params -> validated filters)                   */
/* -------------------------------------------------------------------------- */

export interface ParsedListingFilters {
  filters: ListingFilters;
  page: number;
  dateRange: { from: string; to: string } | null;
  datesSwapped: boolean;
  droppedInvalidDate: boolean;
}

type RawSearchParams = Record<string, string | string[] | undefined>;

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function parsePositiveInt(value: string | undefined): number | undefined {
  if (!value || !/^\d{1,7}$/.test(value.trim())) return undefined;
  const parsed = Number.parseInt(value.trim(), 10);
  return parsed > 0 ? parsed : value.trim() === "0" ? 0 : undefined;
}

export function isListingSort(value: string | undefined): value is ListingSort {
  return !!value && (LISTING_SORTS as readonly string[]).includes(value);
}

export function parseListingFilters(params: RawSearchParams): ParsedListingFilters {
  const raw = (key: string) => firstValue(params[key])?.trim();

  const q = raw("q")?.slice(0, 80) || undefined;

  const categoryRaw = raw("category");
  const category = categoryRaw && isKnownCategory(categoryRaw) ? categoryRaw : undefined;

  const cityRaw = raw("city");
  const city = cityRaw && (CITIES as readonly string[]).includes(cityRaw) ? cityRaw : undefined;

  let minPricePkr = parsePositiveInt(raw("minPrice"));
  let maxPricePkr = parsePositiveInt(raw("maxPrice"));
  if (minPricePkr !== undefined && maxPricePkr !== undefined && minPricePkr > maxPricePkr) {
    [minPricePkr, maxPricePkr] = [maxPricePkr, minPricePkr];
  }

  const conditionRaw = raw("condition");
  const condition =
    conditionRaw && (CONDITIONS as readonly string[]).includes(conditionRaw) ? conditionRaw : undefined;

  const deliveryRaw = raw("delivery");
  const deliveryOnly = deliveryRaw === "1" || deliveryRaw === "true";

  const sortRaw = raw("sort");
  const sort: ListingSort = isListingSort(sortRaw) ? sortRaw : "relevance";

  let rawFrom = raw("from");
  let rawTo = raw("to");
  let droppedInvalidDate = false;
  if (rawFrom && !parseIsoDate(rawFrom)) {
    rawFrom = undefined;
    droppedInvalidDate = true;
  }
  if (rawTo && !parseIsoDate(rawTo)) {
    rawTo = undefined;
    droppedInvalidDate = true;
  }

  let from = rawFrom;
  let to = rawTo;
  if (from && !to) to = from;
  if (to && !from) from = to;

  let datesSwapped = false;
  if (from && to && from > to) {
    [from, to] = [to, from];
    datesSwapped = true;
  }

  const pageRaw = parsePositiveInt(raw("page"));
  const page = pageRaw && pageRaw > 0 ? pageRaw : 1;

  return {
    filters: {
      q,
      category,
      city,
      minPricePkr,
      maxPricePkr,
      condition,
      deliveryOnly,
      from,
      to,
      sort,
    },
    page,
    dateRange: from && to ? { from, to } : null,
    datesSwapped,
    droppedInvalidDate,
  };
}

/* -------------------------------------------------------------------------- */
/*  Search, filter, sort                                                      */
/* -------------------------------------------------------------------------- */

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "");
}

function tokenize(query: string | undefined): string[] {
  if (!query) return [];
  return normalize(query)
    .split(/\s+/)
    .map((token) => token.trim())
    .filter(Boolean)
    .slice(0, 8);
}

function haystack(listing: Listing): string {
  return normalize(
    [
      listing.title,
      listing.brand ?? "",
      listing.description,
      listing.conditionNotes,
      listing.categoryName,
      listing.city,
      listing.area,
      listing.owner.area,
    ].join(" "),
  );
}

function relevanceScore(listing: Listing, tokens: string[]): number {
  if (tokens.length === 0) return 0;
  let score = 0;
  const title = normalize(listing.title);
  const meta = normalize(
    [listing.brand ?? "", listing.categoryName, listing.city, listing.area].join(" "),
  );
  const description = normalize(listing.description);

  for (const token of tokens) {
    if (title.includes(token)) score += 4;
    if (meta.includes(token)) score += 2;
    if (description.includes(token)) score += 1;
  }
  return score;
}

function matchesQuery(listing: Listing, tokens: string[]): boolean {
  if (tokens.length === 0) return true;
  const text = haystack(listing);
  return tokens.every((token) => text.includes(token));
}

/** Search across title, description, brand, category, city and area. */
export function searchListings(
  criteria: { q?: string; category?: string; city?: string; from?: string; to?: string },
  listings: Listing[] = sampleListings,
  now: Date = new Date(),
): Listing[] {
  const tokens = tokenize(criteria.q);
  return listings.filter((listing) => {
    if (listing.status !== "published") return false;
    if (!matchesQuery(listing, tokens)) return false;
    if (criteria.category && listing.categorySlug !== criteria.category) return false;
    if (criteria.city && listing.city !== criteria.city) return false;

    const from = criteria.from && parseIsoDate(criteria.from) ? criteria.from : undefined;
    const to = criteria.to && parseIsoDate(criteria.to) ? criteria.to : undefined;
    if (from || to) {
      const start = from ?? (to as string);
      const end = to ?? (from as string);
      const [rangeStart, rangeEnd] = start <= end ? [start, end] : [end, start];
      if (!isRangeAvailable(listing, rangeStart, rangeEnd, now)) return false;
    }
    return true;
  });
}

export function filterAndSortListings(
  filters: ListingFilters,
  listings: Listing[] = sampleListings,
  now: Date = new Date(),
): Listing[] {
  const tokens = tokenize(filters.q);

  const results = listings.filter((listing) => {
    if (listing.status !== "published") return false;
    if (!matchesQuery(listing, tokens)) return false;
    if (filters.category && listing.categorySlug !== filters.category) return false;
    if (filters.city && listing.city !== filters.city) return false;
    if (filters.minPricePkr !== undefined && listing.dailyRatePkr < filters.minPricePkr) return false;
    if (filters.maxPricePkr !== undefined && listing.dailyRatePkr > filters.maxPricePkr) return false;
    if (filters.condition && listing.condition !== filters.condition) return false;
    if (filters.deliveryOnly && !listing.deliveryAvailable) return false;

    if (filters.from && filters.to) {
      if (!parseIsoDate(filters.from) || !parseIsoDate(filters.to)) return false;
      const [start, end] = filters.from <= filters.to ? [filters.from, filters.to] : [filters.to, filters.from];
      if (!isRangeAvailable(listing, start, end, now)) return false;
    }
    return true;
  });

  const sort = filters.sort ?? "relevance";
  return results.sort((a, b) => {
    if (sort === "price-asc") {
      return a.dailyRatePkr - b.dailyRatePkr || b.createdAt.localeCompare(a.createdAt);
    }
    if (sort === "price-desc") {
      return b.dailyRatePkr - a.dailyRatePkr || b.createdAt.localeCompare(a.createdAt);
    }
    if (sort === "newest") {
      return b.createdAt.localeCompare(a.createdAt);
    }
    // Relevance: text score first, then featured, then newest. With no query,
    // featured listings lead the catalogue.
    return (
      relevanceScore(b, tokens) - relevanceScore(a, tokens) ||
      Number(b.featured) - Number(a.featured) ||
      b.createdAt.localeCompare(a.createdAt)
    );
  });
}

export function paginate<T>(items: T[], page: number, pageSize: number = LISTINGS_PAGE_SIZE) {
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const currentPage = Math.min(Math.max(1, Math.trunc(page) || 1), totalPages);
  const start = (currentPage - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    totalItems,
    totalPages,
    currentPage,
    pageSize,
    firstIndex: totalItems === 0 ? 0 : start + 1,
    lastIndex: Math.min(start + pageSize, totalItems),
    hasPrevious: currentPage > 1,
    hasNext: currentPage < totalPages,
  };
}

/** Build a query string from a plain object, skipping empty values. */
export function buildQueryString(
  params: Record<string, string | number | boolean | undefined | null>,
): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === "" || value === false) continue;
    search.set(key, String(value));
  }
  const query = search.toString();
  return query ? `?${query}` : "";
}
