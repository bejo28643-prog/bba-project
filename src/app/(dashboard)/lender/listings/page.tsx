import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Plus } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { formatPKR } from "@/lib/format";
import { cn } from "@/lib/utils";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { DeleteListingButton } from "@/components/dashboard/delete-listing-button";
import { getAllListingsAdmin } from "@/lib/data";

export const metadata = {
  title: "My Listings â€” BorrowBazar",
  description: "Manage your BorrowBazar listings.",
  alternates: { canonical: "/lender/listings" },
};

export default async function MyListingsPage() {
  const allListings = await getAllListingsAdmin();
  const myListings = allListings.filter(
    (l) => l.status === "published" || l.status === "draft",
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <Reveal className="mb-4">
          <SectionHeading
            eyebrow="My listings"
            title={<span className="section-title-underline">Manage your items</span>}
            description="View, edit, publish or pause your rental listings."
          />
        </Reveal>

        <Reveal delay={60} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-clay-soft/80">
            {myListings.length} listing{myListings.length === 1 ? "" : "s"}
          </p>
          <Link
            href="/lender/listings/create"
            className={cn(buttonVariants({ variant: "primary", size: "md" }))}
          >
            <Plus className="size-4 mr-2" aria-hidden="true" />
            List a new item
          </Link>
        </Reveal>

        <Reveal delay={120} className="rounded-[16px] border border-border bg-surface shadow-card overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border bg-surface/50 text-[0.75rem] font-bold tracking-[0.1em] uppercase text-clay-soft">
                <th className="px-6 py-4">Listing</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4 text-right">Daily rate</th>
                <th className="px-6 py-4 text-right">Deposit</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {myListings.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-clay-soft/70">
                    You haven&apos;t listed any items yet.
                  </td>
                </tr>
              ) : (
                myListings.map((listing) => (
                  <tr key={listing.id} className="hover:bg-surface-soft transition-colors group">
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
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/lender/listings/${listing.slug}/edit`}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[8px] bg-clay text-cream text-[0.78rem] font-medium hover:bg-cocoa transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                        >
                          Edit <ChevronRight className="size-3.5" aria-hidden="true" />
                        </Link>
                        <DeleteListingButton
                          slug={listing.slug}
                          title={listing.title}
                        />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </Reveal>

        <div className="mt-6 rounded-[14px] border border-border/30 bg-surface/30 p-5 text-[0.82rem] leading-relaxed text-clay-soft/85">
          <span className="font-semibold text-sand">Supabase mode: </span>
          Listings are read from and saved to your connected Supabase database.
        </div>
      </div>
    </DashboardLayout>
  );
}

