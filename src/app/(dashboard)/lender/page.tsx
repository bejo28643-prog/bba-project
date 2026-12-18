import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Clock, MapPin, CreditCard } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { formatPKR } from "@/lib/format";
import { cn } from "@/lib/utils";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { getAllListingsAdmin } from "@/lib/data";

export const metadata = {
  title: "Lender Dashboard â€” BorrowBazar",
  description: "Manage your listings, view earnings and track bookings on BorrowBazar.",
  alternates: { canonical: "/lender" },
};

export default async function LenderDashboardPage() {
  const allListings = await getAllListingsAdmin();
  const myListings = allListings.filter(
    (l) => (l.status as string) === "published" || (l.status as string) === "draft",
  );
  const publishedCount = myListings.filter((l) => l.status === "published").length;
  const draftCount = myListings.filter((l) => (l.status as string) === "draft").length;

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <Reveal className="mb-2">
          <SectionHeading
            eyebrow="Lender dashboard"
            title={<span className="section-title-underline">Your rental centre</span>}
            description="Manage your listings, track earnings and respond to booking requests."
          />
        </Reveal>

        <Reveal delay={60}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              label="Total listings"
              value={myListings.length.toString()}
              icon={<MapPin className="size-5" />}
              change="Your items"
            />
            <StatCard
              label="Published"
              value={publishedCount.toString()}
              icon={<CreditCard className="size-5" />}
              change="Ready to rent"
            />
            <StatCard
              label="Drafts"
              value={draftCount.toString()}
              icon={<Clock className="size-5" />}
              change="Not yet listed"
            />
            <StatCard
              label="Illustrative earnings"
              value="Rs. 0"
              icon={<CreditCard className="size-5" />}
              change="Not yet live"
            />
          </div>
        </Reveal>

        <Reveal delay={120} className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[1.5rem] leading-tight font-medium text-cream">
              Your listings
            </h2>
            <Link
              href="/lender/listings/create"
              className={cn(buttonVariants({ variant: "primary", size: "md" }))}
            >
              + List a new item
            </Link>
          </div>

          {myListings.length === 0 ? (
            <div className="rounded-[16px] border border-dashed border-border bg-surface/30 p-16 text-center">
              <p className="text-clay-soft">You haven&apos;t listed any items yet.</p>
              <Link
                href="/lender/listings/create"
                className={cn(buttonVariants({ variant: "primary", size: "md" }), "mt-4")}
              >
                + List your first item
              </Link>
            </div>
          ) : (
            <div className="rounded-[16px] border border-border bg-surface shadow-card overflow-hidden">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border bg-surface/50 text-[0.75rem] font-bold tracking-[0.1em] uppercase text-clay-soft">
                    <th className="px-6 py-4">Listing</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4 text-right">Daily rate</th>
                    <th className="px-6 py-4 text-right">Deposit</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {myListings.map((listing) => (
                    <tr key={listing.id} className="hover:bg-surface-soft transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          {listing.images[0]?.src ? (
                            <Image
                              src={listing.images[0].src}
                              alt=""
                              className="size-10 rounded-[8px] object-cover"
                              loading="lazy"
                              width={40}
                              height={40}
                            />
                          ) : null}
                          <div>
                            <p className="font-medium text-cream">{listing.title}</p>
                            <p className="text-[0.8rem] text-clay-soft">
                              {listing.area}, {listing.city}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-clay-soft/90">
                        {listing.categoryName}
                      </td>
                      <td className="px-6 py-4 text-right font-medium text-cream">
                        {formatPKR(listing.dailyRatePkr)}
                      </td>
                      <td className="px-6 py-4 text-right text-clay-soft/80">
                        {formatPKR(listing.depositPkr)}
                      </td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.72rem] font-bold uppercase",
                          listing.status === "published"
                            ? "bg-clay/[0.10] text-sand border border-clay/20"
                            : "bg-clay/[0.04] text-clay-soft/40 border border-clay/20",
                        )}>
                          {listing.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Link
                          href={`/lender/listings/${listing.slug}/edit`}
                          className="inline-flex items-center gap-1 text-[0.78rem] font-medium text-sand underline decoration-clay/60 underline-offset-4 transition-colors hover:text-cream hover:decoration-clay focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                        >
                          Edit <ChevronRight className="size-3.5" aria-hidden="true" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Reveal>

        <Reveal className="mt-6 rounded-[14px] border border-border/30 bg-surface/30 p-5 text-[0.82rem] leading-relaxed text-clay-soft/85">
          <span className="font-semibold text-sand">Preview mode: </span>
          Earnings and bookings are not connected yet. When Supabase is configured,
          your real listings, bookings and earnings will appear here.
        </Reveal>
      </div>
    </DashboardLayout>
  );
}

function StatCard({
  label,
  value,
  change,
  icon,
}: {
  label: string;
  value: string;
  change: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-[14px] border border-border bg-surface p-5 sm:p-6 shadow-card">
      <div className="flex items-center justify-between mb-2">
        <p className="text-[0.8rem] font-bold tracking-[0.1em] uppercase text-clay-soft/60">
          {label}
        </p>
        <span className="inline-flex size-9 items-center justify-center rounded-[9px] bg-clay/[0.10] text-clay-soft">
          {icon}
        </span>
      </div>
      <p className="font-display text-[1.5rem] leading-tight font-medium text-cream">
        {value}
      </p>
      <p className="mt-1 text-[0.78rem] text-clay-soft/70">{change}</p>
    </div>
  );
}


