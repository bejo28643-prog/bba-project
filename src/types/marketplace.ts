export const CITIES = ["Islamabad", "Rawalpindi"] as const;
export type City = (typeof CITIES)[number];

export const CONDITIONS = ["Like new", "Good", "Fair"] as const;
export type ListingCondition = (typeof CONDITIONS)[number];

export const CATEGORY_ICONS = ["wrench", "shirt", "home", "tent"] as const;
export type CategoryIcon = (typeof CATEGORY_ICONS)[number];

export const LISTING_SORTS = ["relevance", "price-asc", "price-desc", "newest"] as const;
export type ListingSort = (typeof LISTING_SORTS)[number];

export interface Category {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: CategoryIcon;
  exampleItems: string[];
}

export interface ListingImage {
  src: string;
  alt: string;
}

/**
 * Demo availability windows are stored as day offsets from "today" so the
 * sample catalogue never goes stale. Negative/positive offsets are inclusive.
 */
export interface UnavailableWindow {
  startOffsetDays: number;
  endOffsetDays: number;
  reason: string;
}

/** Only public lender fields belong on a listing. Never expose contact details. */
export interface PublicLender {
  displayName: string;
  city: City;
  area: string;
  bio: string;
}

export interface Listing {
  id: string;
  slug: string;
  title: string;
  categorySlug: string;
  categoryName: string;
  brand?: string;
  description: string;
  condition: ListingCondition;
  conditionNotes: string;
  existingDamage: string;
  rentalRules: string[];
  returnExpectations: string;
  retailValuePkr?: number;
  dailyRatePkr: number;
  depositPkr: number;
  deliveryAvailable: boolean;
  /** Illustrative one-way delivery estimate; shown separately from rental fee. */
  deliveryFeePkr: number;
  /** Illustrative return estimate; shown separately from rental fee. */
  returnFeePkr: number;
  pickupNote: string;
  city: City;
  area: string;
  minRentalDays: number;
  maxRentalDays: number;
  images: ListingImage[];
  createdAt: string;
  featured: boolean;
  /** True only for the seeded prototype catalogue; false for database rows. */
  sample: boolean;
  /** Present for database-backed listings; absent for seeded samples. */
  ownerId?: string | null;
  status: "published";
  owner: PublicLender;
  unavailableWindows: UnavailableWindow[];
}

export interface ListingFilters {
  q?: string;
  category?: string;
  city?: string;
  minPricePkr?: number;
  maxPricePkr?: number;
  condition?: string;
  deliveryOnly?: boolean;
  from?: string;
  to?: string;
  sort?: ListingSort;
}

export interface SearchCriteria {
  q?: string;
  category?: string;
  city?: string;
  from?: string;
  to?: string;
}

export interface CategoryPricingExample {
  label: string;
  value: string;
}
