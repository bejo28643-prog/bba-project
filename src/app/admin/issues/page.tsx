import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { AdminLayout } from "@/components/admin/admin-layout";
import { AdminActionButton } from "@/components/admin/admin-action-button";
import { requireAdmin } from "@/lib/auth/admin";
import { issueStatusConfig } from "@/lib/issues";
import { ADMIN_ISSUES, type AdminIssue } from "@/types/admin";
import { cn } from "@/lib/utils";

export async function generateMetadata(): Promise<{ title: string; description: string }> {
  return {
    title: "Admin Issues — BorrowBazar",
    description: "Issue review queue with admin role enforcement.",
  };
}

async function getIssues(): Promise<{ rows: AdminIssue[]; live: boolean }> {
  const ctx = await requireAdmin();
  if (!ctx.ok) return { rows: ADMIN_ISSUES, live: false };

  const { data, error } = await ctx.admin
    .from("issues")
    .select("id, booking_id, title, reported_by, status, created_at")
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) return { rows: ADMIN_ISSUES, live: false };

  const reporterIds = [...new Set(data.map((row) => row.reported_by).filter(Boolean))];
  const { data: profiles } = reporterIds.length
    ? await ctx.admin.from("profiles").select("id, display_name").in("id", reporterIds)
    : { data: [] };
  const names = new Map((profiles ?? []).map((p) => [p.id, p.display_name || "Reporter"]));

  return {
    live: true,
    rows: data.map((row) => ({
      id: row.id,
      bookingId: row.booking_id ?? "—",
      title: row.title || "Untitled issue",
      reportedBy: names.get(row.reported_by) ?? "Reporter",
      status: (["open", "under-review", "resolved", "rejected"].includes(String(row.status))
        ? row.status
        : "open") as AdminIssue["status"],
      reportedAt: String(row.created_at ?? "").slice(0, 10),
    })),
  };
}

export default async function AdminIssuesPage() {
  const { rows, live } = await getIssues();

  return (
    <AdminLayout tab="issues">
      <div className="space-y-6">
        <Reveal className="mb-4">
          <SectionHeading
            eyebrow="Admin"
            title={<span className="section-title-underline">Issues</span>}
            description={live ? "Review live reported issues." : "Sample rows are shown. Live data requires an admin account and the applied schema."}
          />
        </Reveal>

        <div className="rounded-[16px] border border-border bg-surface shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left">
              <thead>
                <tr className="border-b border-border bg-surface/50 text-[0.75rem] font-bold tracking-[0.1em] uppercase text-clay-soft">
                  <th className="px-6 py-4">Title</th>
                  <th className="px-6 py-4">Booking</th>
                  <th className="px-6 py-4">Reported by</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Reported</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.map((issue) => {
                  const config = issueStatusConfig(issue.status);
                  const nextStatus =
                    issue.status === "open" ? "under-review" : "resolved";
                  const actionLabel =
                    issue.status === "open"
                      ? "Start review"
                      : issue.status === "under-review"
                        ? "Resolve"
                        : "Reopen";
                  return (
                    <tr key={issue.id} className="hover:bg-surface-soft transition-colors">
                      <td className="px-6 py-4 font-medium text-cream">{issue.title}</td>
                      <td className="px-6 py-4 text-[0.84rem] text-clay-soft/80">{issue.bookingId}</td>
                      <td className="px-6 py-4 text-[0.84rem] text-clay-soft/80">{issue.reportedBy}</td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.72rem] font-bold",
                          config.color,
                          config.bg,
                        )}>
                          {config.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-[0.84rem] text-clay-soft/80">{issue.reportedAt}</td>
                      <td className="px-6 py-4 text-right">
                        <AdminActionButton
                          recordId={live ? issue.id : null}
                          endpoint={`/api/admin/issues/${issue.id}`}
                          payload={{ status: nextStatus }}
                          label={actionLabel}
                          busyLabel="Updating…"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 rounded-[14px] border border-border/30 bg-surface/30 p-5 text-[0.82rem] leading-relaxed text-clay-soft/85">
          <span className="font-semibold text-sand">Data notice: </span>
          {live
            ? "Reviews are recorded in the audit log. No deposit deduction is applied automatically."
            : "Sample rows are not actionable. Sign in with an admin profile after applying the schema to review real issues."}
        </div>
      </div>
    </AdminLayout>
  );
}
