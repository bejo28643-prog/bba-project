

/**
 * Unified data layer — Supabase with sample-data fallback.
 *
 * When Supabase env vars are configured, reads/writes real data.
 * When not configured, falls back to hardcoded sample data.
 */

import { categories, sampleListings } from "@/data/sample-listings";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Listing, ListingFilters, ListingImage } from "@/types/marketplace";
import { filterAndSortListings } from "@/lib/listings";

/** Get listings — from Supabase when configured, otherwise sample data. */
export async function getListings(
  filters?: ListingFilters,
): Promise<Listing[]> {
  const supabase = await createSupabaseServerClient();

  if (supabase) {
    let query = supabase
      .from("listings")
      .select("*")
      .eq("status", "published")
      .order("created_at", { ascending: false });

    if (filters?.category) query = query.eq("category_slug", filters.category);
    if (filters?.city) query = query.eq("city", filters.city);
    if (filters?.minPricePkr !== undefined)
      query = query.gte("daily_rate_pkr", filters.minPricePkr);
    if (filters?.maxPricePkr !== undefined)
      query = query.lte("daily_rate_pkr", filters.maxPricePkr);
    if (filters?.condition) query = query.eq("condition", filters.condition);
    if (filters?.deliveryOnly) query = query.eq("delivery_available", true);

    const { data, error } = await query;
    if (!error && data) {
      return (data as ListingRow[]).map((row) => mapDbRowToListing(row));
    }
  }

  return filterAndSortListings(filters ?? {}, sampleListings);
}

/** Get a single listing by slug. */
export async function getListingBySlugDb(
  slug: string,
): Promise<Listing | null> {
  const supabase = await createSupabaseServerClient();

  if (supabase) {
    const { data, error } = await supabase
      .from("listings")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .single();

    if (!error && data) return mapDbRowToListing(data as ListingRow);
  }

  const listing = sampleListings.find(
    (l) => l.slug === slug && l.status === "published",
  );
  return listing ?? null;
}

/** Get all listings for admin (including drafts/suspended). */
export async function getAllListingsAdmin(): Promise<Listing[]> {
  const supabase = await createSupabaseServerClient();

  if (supabase) {
    const { data, error } = await supabase
      .from("listings")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      return (data as ListingRow[]).map((row) => mapDbRowToListing(row));
    }
  }

  return sampleListings;
}

type ListingRow = {
  id: string;
  slug: string;
  title: string;
  category_slug: string;
  brand?: string | null;
  description: string;
  condition: Listing["condition"];
  condition_notes?: string | null;
  existing_damage?: string | null;
  rental_rules?: string[] | null;
  return_expectations?: string | null;
  retail_value_pkr?: number | null;
  daily_rate_pkr: number;
  deposit_pkr?: number | null;
  delivery_available?: boolean | null;
  delivery_fee_pkr?: number | null;
  return_fee_pkr?: number | null;
  pickup_note?: string | null;
  city: Listing["city"];
  area: string;
  min_rental_days?: number | null;
  max_rental_days?: number | null;
  status?: Listing["status"] | "draft" | "suspended" | null;
  owner_id?: string | null;
  image_url?: string | null;
  created_at?: string | null;
};

/** Create a new listing. */
export async function createListingDb(
  listing: {
    slug: string;
    title: string;
    categorySlug: string;
    brand?: string;
    description: string;
    condition: Listing["condition"];
    conditionNotes?: string;
    existingDamage?: string;
    rentalRules?: string[];
    returnExpectations?: string;
    retailValuePkr?: number;
    dailyRatePkr: number;
    depositPkr?: number;
    deliveryAvailable?: boolean;
    deliveryFeePkr?: number;
    returnFeePkr?: number;
    pickupNote?: string;
    city: Listing["city"];
    area: string;
    minRentalDays?: number;
    maxRentalDays?: number;
    status?: "published" | "draft" | "suspended";
    ownerId: string;
    ownerName: string;
    ownerArea: string;
    ownerCity: Listing["city"];
    imageUrl?: string;
  },
): Promise<Listing | null> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("listings")
    .insert([
      {
        slug: listing.slug,
        title: listing.title,
        category_slug: listing.categorySlug,
        brand: listing.brand ?? null,
        description: listing.description,
        condition: listing.condition,
        condition_notes: listing.conditionNotes ?? null,
        existing_damage: listing.existingDamage ?? null,
        rental_rules: listing.rentalRules ?? [],
        return_expectations: listing.returnExpectations ?? null,
        retail_value_pkr: listing.retailValuePkr ?? null,
        daily_rate_pkr: listing.dailyRatePkr,
        deposit_pkr: listing.depositPkr ?? 0,
        delivery_available: listing.deliveryAvailable ?? false,
        delivery_fee_pkr: listing.deliveryFeePkr ?? 0,
        return_fee_pkr: listing.returnFeePkr ?? 0,
        pickup_note: listing.pickupNote ?? null,
        city: listing.city,
        area: listing.area,
        min_rental_days: listing.minRentalDays ?? 1,
        max_rental_days: listing.maxRentalDays ?? 14,
        status: listing.status ?? "published",
        owner_id: listing.ownerId,
        image_url: listing.imageUrl ?? null,
      },
    ])
    .select()
    .single();

  if (error || !data) return null;
  return mapDbRowToListing(data as ListingRow);
}

/** Update a listing. */
export async function updateListingDb(
  slug: string,
  updates: Partial<Listing> & { imageUrl?: string },
): Promise<Listing | null> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("listings")
    .update({
      title: updates.title ?? undefined,
      category_slug: updates.categorySlug ?? undefined,
      brand: updates.brand ?? undefined,
      description: updates.description ?? undefined,
      condition: updates.condition ?? undefined,
      condition_notes: updates.conditionNotes ?? undefined,
      existing_damage: updates.existingDamage ?? undefined,
      rental_rules: updates.rentalRules ?? undefined,
      return_expectations: updates.returnExpectations ?? undefined,
      retail_value_pkr: updates.retailValuePkr ?? undefined,
      daily_rate_pkr: updates.dailyRatePkr ?? undefined,
      deposit_pkr: updates.depositPkr ?? undefined,
      delivery_available: updates.deliveryAvailable ?? undefined,
      delivery_fee_pkr: updates.deliveryFeePkr ?? undefined,
      return_fee_pkr: updates.returnFeePkr ?? undefined,
      pickup_note: updates.pickupNote ?? undefined,
      city: updates.city ?? undefined,
      area: updates.area ?? undefined,
      min_rental_days: updates.minRentalDays ?? undefined,
      max_rental_days: updates.maxRentalDays ?? undefined,
      status: updates.status ?? undefined,
      image_url: updates.imageUrl ?? undefined,
    })
    .eq("slug", slug)
    .select()
    .single();

  if (error || !data) return null;
  return mapDbRowToListing(data as ListingRow);
}

/** Delete a listing. */
export async function deleteListingDb(slug: string): Promise<boolean> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return false;
  const { error } = await supabase.from("listings").delete().eq("slug", slug);
  return !error;
}

/* ------------------------------------------------------------------ */
/*  Helper: map DB row to Listing type                                */
/* ------------------------------------------------------------------ */

function mapDbRowToListing(row: ListingRow): Listing {
  const images: ListingImage[] = row.image_url
    ? [{ src: row.image_url, alt: row.title }]
    : [{ src: "/images/products/placeholder.jpg", alt: `Photo of ${row.title}` }];

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    categorySlug: row.category_slug,
    categoryName:
      categories.find((c) => c.slug === row.category_slug)?.name ?? "Unknown",
    brand: row.brand ?? undefined,
    description: row.description,
    condition: row.condition,
    conditionNotes: row.condition_notes ?? "",
    existingDamage: row.existing_damage ?? "",
    rentalRules: row.rental_rules ?? [],
    returnExpectations: row.return_expectations ?? "",
    retailValuePkr: row.retail_value_pkr ?? undefined,
    dailyRatePkr: row.daily_rate_pkr,
    depositPkr: row.deposit_pkr ?? 0,
    deliveryAvailable: row.delivery_available ?? false,
    deliveryFeePkr: row.delivery_fee_pkr ?? 0,
    returnFeePkr: row.return_fee_pkr ?? 0,
    pickupNote: row.pickup_note ?? "",
    city: row.city,
    area: row.area,
    minRentalDays: row.min_rental_days ?? 1,
    maxRentalDays: row.max_rental_days ?? 14,
    images,
    createdAt: row.created_at ?? new Date().toISOString().slice(0, 10),
    featured: false,
    sample: false,
    ownerId: row.owner_id ?? null,
    status: (row.status === 'published' ? 'published' : 'published') as 'published',
    owner: {
      displayName: "Owner",
      city: (row.city ?? "Islamabad") as Listing["city"],
      area: row.area ?? "",
      bio: "",
    },
    unavailableWindows: [],
  };
}

/** Look up a persisted booking by id (server-side, service role). */
export async function getBookingById(id: string) {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
    return null;
  }
  const admin = createSupabaseAdminClient();
  if (!admin) return null;

  const { data, error } = await admin
    .from("bookings")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error || !data) return null;
  return data as Record<string, unknown>;
}

/** Get the current authenticated user (server-side). */
export async function getCurrentUser() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

/** Check if Supabase is configured. */
export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim(),
  );
}



