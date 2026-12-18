/**
 * BorrowBazar admin types — Phase 7.
 *
 * All data here is demo-labelled sample data until a Supabase backend is
 * connected. No real admin actions exist yet.
 */

export type AdminTab = "overview" | "users" | "listings" | "issues";

export interface AdminStat {
  label: string;
  value: string;
  change: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "lender" | "borrower" | "member" | "admin";
  status: "active" | "suspended" | "pending";
  joinedAt: string;
  listingsCount: number;
}

export interface AdminListing {
  id: string;
  title: string;
  slug: string;
  ownerName: string;
  status: "published" | "draft" | "suspended";
  dailyRatePkr: number;
  createdAt: string;
}

export interface AdminIssue {
  id: string;
  bookingId: string;
  title: string;
  reportedBy: string;
  status: "open" | "under-review" | "resolved" | "rejected";
  reportedAt: string;
}

export const ADMIN_STATS: AdminStat[] = [
  { label: "Total users", value: "12", change: "+3 this month" },
  { label: "Active listings", value: "24", change: "+5 this month" },
  { label: "Pending bookings", value: "4", change: "–1 this month" },
  { label: "Open issues", value: "2", change: "0 this month" },
];

export const ADMIN_USERS: AdminUser[] = [
  {
    id: "user-001",
    name: "Sana Khalid",
    email: "sana.khalid@example.com",
    role: "lender",
    status: "active",
    joinedAt: "2026-11-01",
    listingsCount: 4,
  },
  {
    id: "user-002",
    name: "Ali Ahmed",
    email: "ali.ahmed@example.com",
    role: "borrower",
    status: "active",
    joinedAt: "2026-11-05",
    listingsCount: 0,
  },
  {
    id: "user-003",
    name: "Hamza Raza",
    email: "hamza.raza@example.com",
    role: "lender",
    status: "active",
    joinedAt: "2026-11-10",
    listingsCount: 3,
  },
  {
    id: "user-004",
    name: "Fatima Noor",
    email: "fatima.noor@example.com",
    role: "borrower",
    status: "pending",
    joinedAt: "2026-11-15",
    listingsCount: 0,
  },
];

export const ADMIN_LISTINGS: AdminListing[] = [
  {
    id: "lst-001",
    title: "Cordless Drill 12V with Charger",
    slug: "cordless-drill-12v-with-charger",
    ownerName: "Sana Khalid",
    status: "published",
    dailyRatePkr: 900,
    createdAt: "2026-11-28",
  },
  {
    id: "lst-002",
    title: "Picnic Set with Basket & Blanket",
    slug: "picnic-set-with-basket-and-blanket",
    ownerName: "Hamza Raza",
    status: "published",
    dailyRatePkr: 1200,
    createdAt: "2026-11-30",
  },
  {
    id: "lst-003",
    title: "Steam Iron 2000W",
    slug: "steam-iron-2000w",
    ownerName: "Sana Khalid",
    status: "draft",
    dailyRatePkr: 300,
    createdAt: "2026-12-01",
  },
];

export const ADMIN_ISSUES: AdminIssue[] = [
  {
    id: "issue-001",
    bookingId: "bk-demo-001",
    title: "Drill chuck feels loose",
    reportedBy: "Ali Ahmed",
    status: "open",
    reportedAt: "2026-12-23",
  },
  {
    id: "issue-002",
    bookingId: "bk-demo-002",
    title: "Picnic set returned one day late",
    reportedBy: "Hamza Raza",
    status: "under-review",
    reportedAt: "2026-12-14",
  },
];
