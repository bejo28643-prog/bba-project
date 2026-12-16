import { describe, it, expect } from "vitest";
import {
  categories,
  sampleListings,
  filterAndSortListings,
  searchListings,
  isRangeAvailable,
  getBlockedRanges,
  getNextAvailableDate,
  paginate,
  getListingBySlug,
  getListingsByCategory,
  getFeaturedListings,
  getRelatedListings,
  parseListingFilters,
  buildQueryString,
  LISTINGS_PAGE_SIZE,
} from "@/lib/listings";
import { todayIso, addDaysIso } from "@/lib/format";

describe("sample data", () => {
  it("has 4 categories", () => {
    expect(categories).toHaveLength(4);
    expect(categories.map((c) => c.slug)).toEqual([
      "basic-tools",
      "clothing-care",
      "household-utility",
      "gathering-outdoor",
    ]);
  });

  it("has 10 sample listings", () => {
    expect(sampleListings).toHaveLength(10);
    expect(sampleListings.every((l) => l.sample === true)).toBe(true);
    expect(sampleListings.every((l) => l.status === "published")).toBe(true);
  });

  it("all listings have valid slugs and images", () => {
    for (const listing of sampleListings) {
      expect(listing.slug).toBeTruthy();
      expect(listing.images.length).toBeGreaterThan(0);
      expect(listing.dailyRatePkr).toBeGreaterThan(0);
      expect(listing.depositPkr).toBeGreaterThan(0);
    }
  });
});

describe("category helpers", () => {
  it("getListingBySlug returns the right listing", () => {
    const listing = getListingBySlug("cordless-drill-12v-with-charger");
    expect(listing?.title).toBe("Cordless Drill 12V with Charger");
    expect(getListingBySlug("nonexistent")).toBeUndefined();
  });

  it("getListingsByCategory filters correctly", () => {
    const tools = getListingsByCategory("basic-tools");
    expect(tools.length).toBe(3);
    expect(tools.every((l) => l.categorySlug === "basic-tools")).toBe(true);

    const clothing = getListingsByCategory("clothing-care");
    expect(clothing.length).toBe(2);
  });

  it("getFeaturedListings returns only featured", () => {
    const featured = getFeaturedListings();
    expect(featured.every((l) => l.featured)).toBe(true);
    expect(featured.length).toBeGreaterThan(0);
  });

  it("getRelatedListings excludes current and prefers same category", () => {
    const current = getListingBySlug("cordless-drill-12v-with-charger")!;
    const related = getRelatedListings(current);
    expect(related.length).toBeLessThanOrEqual(3);
    expect(related.some((l) => l.id === current.id)).toBe(false);
  });
});

describe("availability", () => {
  it("getBlockedRanges converts offsets to dates", () => {
    const listing = getListingBySlug("cordless-drill-12v-with-charger")!;
    const ranges = getBlockedRanges(listing);
    expect(ranges.length).toBe(2);
    expect(ranges[0].reason).toBe("Reserved by the sample lender");
  });

  it("isRangeAvailable rejects past dates", () => {
    const listing = getListingBySlug("cordless-drill-12v-with-charger")!;
    const yesterday = addDaysIso(todayIso(), -1);
    expect(isRangeAvailable(listing, yesterday, yesterday)).toBe(false);
  });

  it("isRangeAvailable rejects reversed ranges", () => {
    const listing = getListingBySlug("cordless-drill-12v-with-charger")!;
    const tomorrow = addDaysIso(todayIso(), 1);
    const dayAfter = addDaysIso(todayIso(), 2);
    expect(isRangeAvailable(listing, dayAfter, tomorrow)).toBe(false);
  });

  it("isRangeAvailable rejects blocked windows", () => {
    const listing = getListingBySlug("cordless-drill-12v-with-charger")!;
    const ranges = getBlockedRanges(listing);
    const blockedStart = ranges[0].from;
    expect(isRangeAvailable(listing, blockedStart, blockedStart)).toBe(false);
  });

  it("getNextAvailableDate finds a free date", () => {
    const listing = getListingBySlug("cordless-drill-12v-with-charger")!;
    const next = getNextAvailableDate(listing, 2);
    expect(next).toBeTruthy();
    if (next) {
      const end = addDaysIso(next, 1);
      expect(isRangeAvailable(listing, next, end)).toBe(true);
    }
  });
});

describe("filterAndSortListings", () => {
  it("filters by category", () => {
    const results = filterAndSortListings({ category: "basic-tools" });
    expect(results.every((l) => l.categorySlug === "basic-tools")).toBe(true);
  });

  it("filters by city", () => {
    const results = filterAndSortListings({ city: "Islamabad" });
    expect(results.every((l) => l.city === "Islamabad")).toBe(true);
  });

  it("filters by price range", () => {
    const results = filterAndSortListings({
      minPricePkr: 500,
      maxPricePkr: 1000,
    });
    expect(
      results.every((l) => l.dailyRatePkr >= 500 && l.dailyRatePkr <= 1000),
    ).toBe(true);
  });

  it("filters by condition", () => {
    const results = filterAndSortListings({ condition: "Fair" });
    expect(results.every((l) => l.condition === "Fair")).toBe(true);
  });

  it("filters by delivery only", () => {
    const results = filterAndSortListings({ deliveryOnly: true });
    expect(results.every((l) => l.deliveryAvailable)).toBe(true);
  });

  it("filters by date range availability", () => {
    const tomorrow = addDaysIso(todayIso(), 1);
    const results = filterAndSortListings({ from: tomorrow, to: tomorrow });
    expect(results.every((l) => isRangeAvailable(l, tomorrow, tomorrow))).toBe(
      true,
    );
  });

  it("sorts by price ascending", () => {
    const results = filterAndSortListings({ sort: "price-asc" });
    for (let i = 1; i < results.length; i++) {
      expect(results[i - 1].dailyRatePkr).toBeLessThanOrEqual(
        results[i].dailyRatePkr,
      );
    }
  });

  it("sorts by price descending", () => {
    const results = filterAndSortListings({ sort: "price-desc" });
    for (let i = 1; i < results.length; i++) {
      expect(results[i - 1].dailyRatePkr).toBeGreaterThanOrEqual(
        results[i].dailyRatePkr,
      );
    }
  });

  it("sorts by newest", () => {
    const results = filterAndSortListings({ sort: "newest" });
    for (let i = 1; i < results.length; i++) {
      expect(
        results[i - 1].createdAt.localeCompare(results[i].createdAt),
      ).toBeGreaterThanOrEqual(0);
    }
  });

  it("default sort is relevance", () => {
    const results = filterAndSortListings({});
    // Featured should lead with no query
    expect(results[0]?.featured).toBe(true);
  });

  it("searches by keyword", () => {
    const results = searchListings({ q: "drill" });
    expect(results.length).toBeGreaterThan(0);
    expect(results.every((l) => l.title.toLowerCase().includes("drill"))).toBe(
      true,
    );
  });
});

describe("paginate", () => {
  it("paginates correctly", () => {
    const result = paginate(sampleListings, 1, LISTINGS_PAGE_SIZE);
    expect(result.items).toHaveLength(LISTINGS_PAGE_SIZE);
    expect(result.totalItems).toBe(10);
    expect(result.totalPages).toBe(2);
    expect(result.currentPage).toBe(1);
    expect(result.hasNext).toBe(true);
    expect(result.hasPrevious).toBe(false);
  });

  it("clamps page to valid range", () => {
    const result = paginate(sampleListings, 999);
    expect(result.currentPage).toBe(2);
  });

  it("handles empty items", () => {
    const result = paginate([], 1);
    expect(result.items).toHaveLength(0);
    expect(result.totalPages).toBe(1);
    expect(result.currentPage).toBe(1);
  });
});

describe("parseListingFilters", () => {
  it("parses valid params", () => {
    const result = parseListingFilters({
      q: "drill",
      category: "basic-tools",
      city: "Islamabad",
      minPrice: "100",
      maxPrice: "1000",
      condition: "Good",
      delivery: "1",
      from: "2026-12-20",
      to: "2026-12-25",
      sort: "price-asc",
      page: "2",
    });

    expect(result.filters.q).toBe("drill");
    expect(result.filters.category).toBe("basic-tools");
    expect(result.filters.city).toBe("Islamabad");
    expect(result.filters.minPricePkr).toBe(100);
    expect(result.filters.maxPricePkr).toBe(1000);
    expect(result.filters.condition).toBe("Good");
    expect(result.filters.deliveryOnly).toBe(true);
    expect(result.filters.from).toBe("2026-12-20");
    expect(result.filters.to).toBe("2026-12-25");
    expect(result.filters.sort).toBe("price-asc");
    expect(result.page).toBe(2);
  });

  it("rejects unknown category", () => {
    const result = parseListingFilters({ category: "nonexistent" });
    expect(result.filters.category).toBeUndefined();
  });

  it("swaps min/max price if reversed", () => {
    const result = parseListingFilters({ minPrice: "1000", maxPrice: "100" });
    expect(result.filters.minPricePkr).toBe(100);
    expect(result.filters.maxPricePkr).toBe(1000);
  });

  it("handles invalid dates", () => {
    const result = parseListingFilters({ from: "not-a-date", to: "2026-12-25" });
    expect(result.droppedInvalidDate).toBe(true);
    // When from is invalid but to is valid, from is filled from to
    expect(result.filters.from).toBe("2026-12-25");
    expect(result.filters.to).toBe("2026-12-25");
  });

  it("single date fills both from and to", () => {
    const result = parseListingFilters({ from: "2026-12-20" });
    expect(result.filters.from).toBe("2026-12-20");
    expect(result.filters.to).toBe("2026-12-20");
  });

  it("swaps reversed date range", () => {
    const result = parseListingFilters({ from: "2026-12-25", to: "2026-12-20" });
    expect(result.datesSwapped).toBe(true);
    expect(result.filters.from).toBe("2026-12-20");
    expect(result.filters.to).toBe("2026-12-25");
  });
});

describe("buildQueryString", () => {
  it("builds a query string from params", () => {
    const query = buildQueryString({
      q: "drill",
      page: 2,
      empty: undefined,
      falsy: false,
      nullVal: null,
    });
    expect(query).toBe("?q=drill&page=2");
  });

  it("returns empty string when no params", () => {
    expect(buildQueryString({})).toBe("");
    expect(buildQueryString({ empty: "" })).toBe("");
  });
});
