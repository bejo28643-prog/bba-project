import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { AdminLayout } from "@/components/admin/admin-layout";
import { requireAdmin } from "@/lib/auth/admin";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export async function generateMetadata(): Promise<{ title: string; description: string }> {
  return {
    title: "Admin Dashboard — BorrowBazar",
    description: "Platform oversight with admin role enforcement.",
  };
}

type Stat = { label: string; value: string | number };

async function getStats(): Promise<{ stats: Stat[]; live: boolean }> {
  const labels = ["Total users", "Published listings", "Open issues", "Pending bookings"];
  const ctx = await requireAdmin();
  if (!ctx.ok) {
    return { stats: labels.map((label) => ({ label, value: "—" })), live: false };
  }

  const count = async (table: string, filter?: { column: string; value: string }) => {
    let query = ctx.admin.from(table).select("id", { count: "exact", head: true });
    if (filter) query = query.eq(filter.column, filter.value);
    const { count: value, error } = await query;
    return error ? "—" : (value ?? 0);
  };

  const [users, listings, issues, bookings] = await Promise.all([
    count("profiles"),
    count("listings", { column: "status", value: "published" }),
    count("issues", { column: "status", value: "open" }),
    count("bookings", { column: "status", value: "pending" }),
  ]);

  return {
    live: true,
    stats: [
      { label: labels[0], value: users },
      { label: labels[1], value: listings },
      { label: labels[2], value: issues },
      { label: labels[3], value: bookings },
    ],
  };
}

export default async function AdminOverviewPage() {
  const { stats, live } = await getStats();

  return (
    <AdminLayout tab="overview">
      <div className="space-y-6">
        <Reveal className="mb-4">
          <SectionHeading
            eyebrow="Admin"
            title={<span className="section-title-underline">Overview</span>}
            description={live ? "Live platform counts." : "Live counts require an admin profile and the applied schema."}
          />
        </Reveal>

        <Reveal delay={60} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-[14px] border border-border bg-surface p-5 sm:p-6 shadow-card"
            >
              <p className="text-[0.8rem] font-bold tracking-[0.1em] uppercase text-clay-soft/60 mb-2">
                {stat.label}
              </p>
              <p className="font-display text-[1.5rem] leading-tight font-medium text-cream">
                {stat.value}
              </p>
            </div>
          ))}
        </Reveal>

        <Reveal delay={120} className="rounded-[16px] border border-border bg-surface shadow-card overflow-hidden">
          <div className="border-b border-border bg-surface/50 px-6 py-4">
            <h2 className="font-display text-[1.25rem] leading-tight font-medium text-cream">
              Quick actions
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3 p-6">
            <Link href="/admin/users" className={cn(buttonVariants({ variant: "outlineLight", size: "md" }), "w-full text-center")}>
              Manage users
            </Link>
            <Link href="/admin/listings" className={cn(buttonVariants({ variant: "outlineLight", size: "md" }), "w-full text-center")}>
              Moderate listings
            </Link>
            <Link href="/admin/issues" className={cn(buttonVariants({ variant: "outlineLight", size: "md" }), "w-full text-center")}>
              Review issues
            </Link>
          </div>
        </Reveal>

        <div className="mt-6 rounded-[14px] border border-border/30 bg-surface/30 p-5 text-[0.82rem] leading-relaxed text-clay-soft/85">
          <span className="font-semibold text-sand">Data notice: </span>
          {live
            ? "Moderation actions are recorded in the audit log. No deposit deduction is automatic."
            : "Counts are hidden until the schema is applied and an admin profile is signed in."}
        </div>
      </div>
    </AdminLayout>
  );
}
