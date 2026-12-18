/**
 * BorrowBazar dashboard types — Phase 4.
 *
 * All data here is demo-labelled sample data until a Supabase backend is
 * connected. No real user accounts, bookings or earnings exist yet.
 */

export type ListingStatus = "published" | "draft" | "paused";

export interface DashboardListing {
  id: string;
  slug: string;
  title: string;
  categoryName: string;
  dailyRatePkr: number;
  depositPkr: number;
  status: ListingStatus;
  createdAt: string;
  image?: string;
  city?: string;
}

export interface DashboardStats {
  totalListings: number;
  publishedListings: number;
  draftListings: number;
  pausedListings: number;
  illustrativeEarningsPkr: number;
  activeBookings: number;
}

export interface DashboardNavItem {
  href: string;
  label: string;
  icon: string;
}

export interface BookingActivity {
  id: string;
  listingTitle: string;
  listingSlug: string;
  borrowerName: string;
  startDate: string;
  endDate: string;
  totalPkr: number;
  status: "pending" | "accepted" | "completed" | "cancelled";
  createdAt: string;
}
