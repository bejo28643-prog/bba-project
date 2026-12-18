import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { AdminLayout } from "@/components/admin/admin-layout";
import { AdminActionButton } from "@/components/admin/admin-action-button";
import { requireAdmin } from "@/lib/auth/admin";
import { ADMIN_LISTINGS, type AdminListing } from "@/types/admin";
import { formatPKR } from "@/lib/format";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export async function generateMetadata(): Promise<{ title: string; description: string }> {
  return {
    title: "Admin Listings — BorrowBazar",
    description: "Listing moderation with admin role enforcement.",
  };
}

async function getListings(): Promise<{ rows: AdminListing[]; live: boolean }> {
  const ctx = await requireAdmin();
  if (!ctx.ok) return { rows: ADMIN_LISTINGS, live: false };

  const { data, error } = await ctx.admin
    .from("listings")
    .select("id, title, slug, owner_id, status, daily_rate_pkr, created_at")
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) return { rows: ADMIN_LISTINGS, live: false };

  const ownerIds = [...new Set(data.map((row) => row.owner_id).filter(Boolean))];
  const { data: profiles } = ownerIds.length
    ? await ctx.admin.from("profiles").select("id, display_name").in("id", ownerIds)
    : { data: [] };
  const names = new Map((profiles ?? []).map((p) => [p.id, p.display_name || "Owner"]));

  return {
    live: true,
    rows: data.map((row) => ({
      id: row.id,
      title: row.title,
      slug: row.slug,
      ownerName: names.get(row.owner_id) ?? "Owner",
      status: (["published", "draft", "suspended"].includes(String(row.status))
        ? row.status
        : "published") as AdminListing["status"],
      dailyRatePkr: Number(row.daily_rate_pkr ?? 0),
      createdAt: String(row.created_at ?? "").slice(0, 10),
    })),
  };
}

export default async function AdminListingsPage() {
  const { rows, live } = await getListings();

  return (
    <AdminLayout tab="listings">
      <div className="space-y-6">
        <Reveal className="mb-4">
          <SectionHeading
            eyebrow="Admin"
            title={<span className="section-title-underline">Listings</span>}
            description={live ? "Moderate live platform listings." : "Sample rows are shown. Live data requires an admin account and the applied schema."}
          />
        </Reveal>

        <div className="rounded-[16px] border border-border bg-surface shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left">
              <thead>
                <tr className="border-b border-border bg-surface/50 text-[0.75rem] font-bold tracking-[0.1em] uppercase text-clay-soft">
                  <th className="px-6 py-4">Title</th>
                  <th className="px-6 py-4">Owner</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Daily rate</th>
                  <th className="px-6 py-4">Created</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.map((listing) => (
                  <tr key={listing.id} className="hover:bg-surface-soft transition-colors">
                    <td className="px-6 py-4 font-medium text-cream">{listing.title}</td>
                    <td className="px-6 py-4 text-[0.84rem] text-clay-soft/80">{listing.ownerName}</td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.72rem] font-bold",
                        listing.status === "published"
                          ? "text-clay-soft/70 bg-clay/[0.08] border border-clay/20"
                          : listing.status === "draft"
                            ? "text-clay-soft/40 bg-clay/[0.04] border border-clay/20"
                            : "text-muted-soft bg-muted-soft/[0.08] border border-muted-soft/20",
                      )}>
                        {listing.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-medium text-cream">
                      {formatPKR(listing.dailyRatePkr)}
                    </td>
                    <td className="px-6 py-4 text-[0.84rem] text-clay-soft/80">{listing.createdAt}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex flex-wrap items-center justify-end gap-2">
                        <Link
                          href={`/rentals/${listing.slug}`}
                          className={cn(buttonVariants({ variant: "outlineLight", size: "sm" }), "text-center")}
                        >
                          View
                        </Link>
                        <AdminActionButton
                          recordId={live ? listing.id : null}
                          endpoint={`/api/admin/listings/${listing.id}`}
                          payload={{ status: listing.status === "suspended" ? "published" : "suspended" }}
                          label={listing.status === "suspended" ? "Activate" : "Suspend"}
                          busyLabel="Updating…"
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 rounded-[14px] border border-border/30 bg-surface/30 p-5 text-[0.82rem] leading-relaxed text-clay-soft/85">
          <span className="font-semibold text-sand">Data notice: </span>
          {live
            ? "Moderation actions require an admin profile and are recorded in the audit log."
            : "Sample rows are not actionable. Sign in with an admin profile after applying the schema to moderate real listings."}
        </div>
      </div>
    </AdminLayout>
  );
}
