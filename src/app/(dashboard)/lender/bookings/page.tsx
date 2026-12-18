import Link from "next/link";
import { Calendar } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { formatPKR, formatShortDate } from "@/lib/format";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { BookingDecisionButtons } from "@/components/bookings/booking-decision-buttons";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { getCurrentUser } from "@/lib/data";
import { cn } from "@/lib/utils";

type BookingStatus = "pending" | "accepted" | "completed" | "cancelled";

interface BookingView {
  id: string;
  listingTitle: string;
  listingSlug: string;
  borrowerName: string;
  startDate: string;
  endDate: string;
  totalPkr: number;
  status: BookingStatus;
  createdAt: string;
  isSample: boolean;
}

/**
 * Clearly labelled fallback catalogue for when the database tables are not
 * present. These rows are never presented as real requests.
 */
const demoBookings: BookingView[] = [
  {
    id: "bk-demo-001",
    listingTitle: "Cordless Drill 12V with Charger",
    listingSlug: "cordless-drill-12v-with-charger",
    borrowerName: "Ali Ahmed",
    startDate: "2026-12-20",
    endDate: "2026-12-22",
    totalPkr: 2700,
    status: "pending",
    createdAt: "2026-12-15",
    isSample: true,
  },
  {
    id: "bk-demo-002",
    listingTitle: "Picnic Set with Basket & Blanket",
    listingSlug: "picnic-set-with-basket-and-blanket",
    borrowerName: "Fatima Noor",
    startDate: "2026-12-10",
    endDate: "2026-12-12",
    totalPkr: 3600,
    status: "completed",
    createdAt: "2026-12-08",
    isSample: true,
  },
  {
    id: "bk-demo-003",
    listingTitle: "Steam Iron 2000W",
    listingSlug: "steam-iron-2000w",
    borrowerName: "Usman Tariq",
    startDate: "2026-12-18",
    endDate: "2026-12-19",
    totalPkr: 600,
    status: "accepted",
    createdAt: "2026-12-14",
    isSample: true,
  },
  {
    id: "bk-demo-004",
    listingTitle: "Folding Step Stool",
    listingSlug: "folding-step-stool",
    borrowerName: "Ayesha Mahmood",
    startDate: "2026-12-05",
    endDate: "2026-12-06",
    totalPkr: 600,
    status: "cancelled",
    createdAt: "2026-12-03",
    isSample: true,
  },
];

export const metadata = {
  title: "Bookings — BorrowBazar",
  description: "Manage your BorrowBazar booking requests.",
  alternates: { canonical: "/lender/bookings" },
};

async function getBookings(): Promise<BookingView[]> {
  const admin = createSupabaseAdminClient();
  const user = await getCurrentUser();
  if (!admin || !user) return demoBookings;

  const { data: listings, error: listingError } = await admin
    .from("listings")
    .select("id, title, slug")
    .eq("owner_id", user.id);

  if (listingError || !listings || listings.length === 0) return demoBookings;

  const listingIds = listings.map((listing) => listing.id);
  const { data: bookings, error: bookingError } = await admin
    .from("bookings")
    .select("*")
    .in("listing_id", listingIds)
    .order("created_at", { ascending: false });

  if (bookingError || !bookings) return demoBookings;

  const borrowerIds = [...new Set(bookings.map((b) => b.borrower_id).filter(Boolean))];
  let names = new Map<string, string>();
  if (borrowerIds.length > 0) {
    const { data: profiles } = await admin
      .from("profiles")
      .select("id, display_name")
      .in("id", borrowerIds);
    names = new Map((profiles ?? []).map((p) => [p.id, p.display_name || "Borrower"]));
  }

  return bookings.map((booking) => {
    const listing = listings.find((l) => l.id === booking.listing_id);
    return {
      id: booking.id,
      listingTitle: listing?.title ?? "Listing unavailable",
      listingSlug: listing?.slug ?? "",
      borrowerName: names.get(booking.borrower_id) ?? "Borrower",
      startDate: booking.start_date,
      endDate: booking.end_date,
      totalPkr: Number(booking.estimated_total_pkr ?? 0),
      status: booking.status as BookingStatus,
      createdAt: String(booking.created_at ?? "").slice(0, 10),
      isSample: false,
    };
  });
}

export default async function BookingsPage() {
  const bookings = await getBookings();
  const pendingCount = bookings.filter((booking) => booking.status === "pending" && !booking.isSample).length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <Reveal className="mb-4">
          <SectionHeading
            eyebrow="Bookings"
            title={<span className="section-title-underline">Booking requests</span>}
            description="Review and respond to requests from borrowers. Sample rows are labelled and cannot be actioned."
          />
        </Reveal>

        <Reveal delay={60} className="flex gap-3">
          <div className="flex-1 flex items-center gap-2.5 rounded-[12px] border border-gold/30 bg-gold/10 px-5 py-3 text-[0.86rem] font-medium text-clay-soft">
            <span className="inline-flex size-7 items-center justify-center rounded-full bg-gold text-forest">
              {pendingCount}
            </span>
            Pending live request{pendingCount === 1 ? "" : "s"}
          </div>
        </Reveal>

        <Reveal delay={120} className="rounded-[16px] border border-border bg-surface shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left">
              <thead>
                <tr className="border-b border-border bg-surface/50 text-[0.75rem] font-bold tracking-[0.1em] uppercase text-clay-soft">
                  <th className="px-6 py-4">Item</th>
                  <th className="px-6 py-4">Borrower</th>
                  <th className="px-6 py-4">Dates</th>
                  <th className="px-6 py-4 text-right">Total</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {bookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-surface-soft transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-cream">{booking.listingTitle}</p>
                        <p className="text-[0.8rem] text-clay-soft/70">
                          {booking.isSample ? "Sample request" : `/rentals/${booking.listingSlug}`}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-clay-soft/90">{booking.borrowerName}</td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm text-cream">{formatShortDate(booking.startDate)}</p>
                        <p className="text-[0.8rem] text-clay-soft/70">
                          to {formatShortDate(booking.endDate)}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right font-medium text-cream">
                      {formatPKR(booking.totalPkr)}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.72rem] font-bold uppercase",
                          booking.status === "accepted"
                            ? "bg-clay/[0.10] text-sand border border-clay/20"
                            : booking.status === "completed"
                              ? "bg-clay/[0.10] text-clay-soft/70 border border-clay/20"
                              : booking.status === "cancelled"
                                ? "bg-clay/[0.10] text-muted-soft border border-clay/20"
                                : "bg-gold/10 text-gold border border-gold/20",
                        )}
                      >
                        <span className="size-1.5 rounded-full bg-current opacity-60" aria-hidden="true" />
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {booking.status === "pending" ? (
                        booking.isSample ? (
                          <span className="text-[0.78rem] text-clay-soft/60">Sample only</span>
                        ) : (
                          <BookingDecisionButtons bookingId={booking.id} />
                        )
                      ) : booking.status === "completed" ? (
                        <div className="flex flex-col gap-2">
                          <Link
                            href={`/lender/bookings/${booking.id}/condition`}
                            className="text-[0.78rem] font-medium text-sand underline decoration-clay/60 underline-offset-4 transition-colors hover:text-cream hover:decoration-clay focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                          >
                            Condition report
                          </Link>
                          <Link
                            href={`/lender/bookings/${booking.id}/review`}
                            className="text-[0.78rem] font-medium text-gold underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold hover:decoration-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                          >
                            Leave review
                          </Link>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-2">
                          <Link
                            href={`/lender/bookings/${booking.id}/issue`}
                            className="text-[0.78rem] font-medium text-sand underline decoration-clay/60 underline-offset-4 transition-colors hover:text-cream hover:decoration-clay focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                          >
                            Report issue
                          </Link>
                          {booking.listingSlug ? (
                            <Link
                              href={`/rentals/${booking.listingSlug}`}
                              className="text-[0.78rem] font-medium text-sand underline decoration-clay/60 underline-offset-4 transition-colors hover:text-cream hover:decoration-clay focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                            >
                              View listing
                            </Link>
                          ) : null}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {bookings.length === 0 && (
          <Reveal className="rounded-[16px] border border-dashed border-border bg-surface/30 p-16 text-center">
            <Calendar className="size-12 mx-auto mb-4 text-clay-soft/40" aria-hidden="true" />
            <h3 className="font-display text-[1.25rem] leading-tight font-medium text-cream">
              No bookings yet
            </h3>
            <p className="mt-2 text-clay-soft/80">
              When borrowers request your items, they&apos;ll appear here.
            </p>
          </Reveal>
        )}

        <Reveal className="mt-6 rounded-[14px] border border-border/30 bg-surface/30 p-5 text-[0.82rem] leading-relaxed text-clay-soft/85">
          <span className="font-semibold text-sand">Data notice: </span>
          Live requests load from Supabase when the schema has been applied. Sample rows are
          labelled and cannot be accepted or declined.
        </Reveal>
      </div>
    </DashboardLayout>
  );
}
