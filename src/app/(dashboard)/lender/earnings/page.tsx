import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { formatPKR } from "@/lib/format";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { cn } from "@/lib/utils";

/**
 * Demo sample data â€” Phase 4 preview. Clearly labelled as sample data.
 * No real earnings exist yet.
 */
const demoEarnings = {
  totalPkr: 0,
  thisMonthPkr: 0,
  pendingPkr: 0,
  paidOutPkr: 0,
  commissionDeductedPkr: 0,
};

const demoRecentPayouts = [
  { date: "2026-12-10", item: "Cordless Drill 12V", amount: 0, status: "pending" },
  { date: "2026-11-25", item: "Picnic Set", amount: 0, status: "paid" },
];

export const metadata = {
  title: "Earnings â€” BorrowBazar",
  description: "View your illustrative earnings on BorrowBazar. Capstone-II prototype preview.",
  alternates: { canonical: "/lender/earnings" },
};

export default function EarningsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <Reveal className="mb-4">
          <SectionHeading
            eyebrow="Earnings"
            title={<span className="section-title-underline">Your earnings</span>}
            description="Illustrative earnings summary. No payouts are processed yet â€” payments are not live in this prototype."
          />
        </Reveal>

        {/* Earnings cards */}
        <Reveal delay={60} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            label="Total earnings (illustrative)"
            value={formatPKR(demoEarnings.totalPkr)}
            change="All time"
          />
          <StatCard
            label="This month"
            value={formatPKR(demoEarnings.thisMonthPkr)}
            change="Since 1 Dec 2026"
          />
          <StatCard
            label="Platform commission (25%)"
            value={formatPKR(demoEarnings.commissionDeductedPkr)}
            change="Deducted from rental fees"
          />
        </Reveal>

        {/* Recent payouts */}
        <Reveal delay={120} className="rounded-[16px] border border-border bg-surface shadow-card overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border bg-surface/50 text-[0.75rem] font-bold tracking-[0.1em] uppercase text-clay-soft">
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Item</th>
                <th className="px-6 py-4 text-right">Amount</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {demoRecentPayouts.map((payout) => (
                <tr key={payout.date} className="hover:bg-surface-soft transition-colors">
                  <td className="px-6 py-4 text-clay-soft/90">{payout.date}</td>
                  <td className="px-6 py-4 text-cream">{payout.item}</td>
                  <td className="px-6 py-4 text-right font-medium text-cream">
                    {formatPKR(payout.amount)}
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.72rem] font-bold uppercase",
                      payout.status === "paid"
                        ? "bg-clay/[0.10] text-sand border border-clay/20"
                        : "bg-clay/[0.10] text-clay-soft/70 border border-clay/20",
                    )}>
                      <span className="size-1.5 rounded-full bg-current opacity-60" aria-hidden="true" />
                      {payout.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        <div className="mt-6 rounded-[14px] border border-border/30 bg-surface/30 p-5 text-[0.82rem] leading-relaxed text-clay-soft/85">
          <span className="font-semibold text-sand">Prototype notice: </span>
          Earnings are not tracked yet. The proposed 25% commission / 75% lender
          share model is shown on the <Link href="/pricing" className="text-sand underline decoration-clay/60 hover:text-cream hover:decoration-clay">pricing page</Link>.
          No money changes hands in this prototype.
        </div>
      </div>
    </DashboardLayout>
  );
}

function StatCard({
  label,
  value,
  change,
}: {
  label: string;
  value: string;
  change: string;
}) {
  return (
    <div className="rounded-[16px] border border-border bg-surface p-5 sm:p-6 shadow-card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[0.72rem] font-bold tracking-[0.12em] text-clay-soft/70 uppercase">
            {label}
          </p>
          <p className="mt-1 font-display text-[1.75rem] leading-none font-semibold text-cream">
            {value}
          </p>
          <p className="mt-1 text-[0.78rem] text-clay-soft/70">{change}</p>
        </div>
        <div className="flex size-9 items-center justify-center rounded-[10px] border border-border/30 text-clay-soft">
          <span className="size-5" />
        </div>
      </div>
    </div>
  );
}

