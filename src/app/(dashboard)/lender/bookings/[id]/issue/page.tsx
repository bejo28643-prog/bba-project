import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { IssueReport } from "@/components/issues/issue-report";
import { getIssuesForBooking, issueStatusConfig } from "@/lib/issues";
import { sampleIssues } from "@/types/issue";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type IssuePageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<{ title: string; description: string }> {
  const { id } = await params;
  return {
    title: `Report Issue â€” ${id} Â· BorrowBazar`,
    description: `Report a problem with booking ${id}. Sample data â€” BorrowBazar prototype.`,
  };
}

export default async function IssuePage({ params }: IssuePageProps) {
  const { id } = await params;

  const issues = getIssuesForBooking(id, sampleIssues);
  const latestIssue = issues.length > 0 ? issues[0] : undefined;

  const bookingMap: Record<string, { listingTitle: string; borrowerName: string }> = {
    "bk-demo-001": { listingTitle: "Cordless Drill 12V with Charger", borrowerName: "Ali Ahmed" },
    "bk-demo-002": { listingTitle: "Picnic Set with Basket & Blanket", borrowerName: "Fatima Noor" },
    "bk-demo-003": { listingTitle: "Steam Iron 2000W", borrowerName: "Usman Tariq" },
    "bk-demo-004": { listingTitle: "Folding Step Stool", borrowerName: "Ayesha Mahmood" },
  };

  const booking = bookingMap[id];

  if (!booking) notFound();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <Reveal className="mb-4">
          <SectionHeading
            eyebrow="Report an issue"
            title={<span className="section-title-underline">{booking.listingTitle}</span>}
            description={`Report a problem with this booking involving ${booking.borrowerName}. Sample data â€” BorrowBazar prototype.`}
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[1fr_420px] lg:gap-10">
          <div>
            <div className="rounded-[16px] border border-border bg-surface p-6 sm:p-8 shadow-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="text-[0.8rem] text-clay-soft/80">
                  <p className="font-medium text-cream">{booking.listingTitle}</p>
                  <p className="text-[0.78rem] text-clay-soft/70">
                    Borrower: {booking.borrowerName}
                  </p>
                </div>
              </div>

              <IssueReport
                bookingId={id}
                existingIssue={latestIssue}
              />
            </div>

            {issues.length > 1 && (
              <div className="mt-6 rounded-[14px] border border-border/30 bg-surface/30 p-5 text-[0.82rem] leading-relaxed text-clay-soft/85">
                <p className="font-semibold text-sand mb-2">All issues for this booking</p>
                {issues.map((issue) => {
                  const config = issueStatusConfig(issue.status);
                  return (
                    <div key={issue.id} className="flex items-center justify-between gap-3 py-2 border-b border-border/40 last:border-0">
                      <div>
                        <p className="text-[0.8rem] font-medium text-sand">{issue.title}</p>
                        <p className="text-[0.74rem] text-clay-soft/70">{issue.description}</p>
                      </div>
                      <span className={cn(
                        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 border rounded text-[0.72rem] font-bold",
                        config.color,
                        config.bg,
                      )}>
                        {config.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-6 rounded-[14px] border border-border/30 bg-surface/30 p-5 text-[0.82rem] leading-relaxed text-clay-soft/85">
              <span className="font-semibold text-sand">Prototype notice: </span>
              Issue reports are not saved yet. When Supabase credentials are
              configured, reports will be reviewed by the platform team before
              any deposit deduction is applied.
            </div>
          </div>

          <aside className="space-y-5">
            <div className="rounded-[16px] border border-border bg-surface p-5 sm:p-6 shadow-card">
              <h3 className="font-display text-[1.25rem] leading-tight font-medium text-cream mb-4">
                Before you report
              </h3>
              <ul className="list-disc list-inside space-y-3 text-[0.82rem] text-clay-soft/80">
                <li>Include clear photos as evidence where possible</li>
                <li>Describe what happened, when, and what you observed</li>
                <li>A proposed deposit deduction requires evidence and review</li>
                <li>Deductions are never automatic â€” a reviewer must approve them</li>
                <li>Both lender and borrower can report issues</li>
              </ul>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <Link
                href="/lender/bookings"
                className={cn(buttonVariants({ variant: "outlineLight", size: "md" }), "w-full text-center")}
              >
                <ChevronLeft className="size-4 mr-2" aria-hidden="true" />
                Back to bookings
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </DashboardLayout>
  );
}

