import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ConditionReport } from "@/components/conditions/condition-report";
import { formatShortDate } from "@/lib/format";
import { getConditionRecordsForBooking } from "@/lib/conditions";
import { sampleConditionRecords } from "@/types/condition";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ConditionPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<{ title: string; description: string }> {
  const { id } = await params;
  return {
    title: `Condition Report â€” ${id} Â· BorrowBazar`,
    description: `Record item condition for booking ${id}. Sample data â€” BorrowBazar prototype.`,
  };
}

export default async function ConditionPage({ params }: ConditionPageProps) {
  const { id } = await params;

  const records = getConditionRecordsForBooking(id, sampleConditionRecords);
  const latestRecord = records.length > 0 ? records[0] : undefined;

  const bookingMap: Record<string, { listingTitle: string; borrowerName: string; stage: "dispatch" | "receipt" | "return" }> = {
    "bk-demo-001": { listingTitle: "Cordless Drill 12V with Charger", borrowerName: "Ali Ahmed", stage: "return" },
    "bk-demo-002": { listingTitle: "Picnic Set with Basket & Blanket", borrowerName: "Fatima Noor", stage: "receipt" },
  };

  const booking = bookingMap[id];

  if (!booking) notFound();

  const stage = latestRecord ? (latestRecord.stage as "dispatch" | "receipt" | "return") : booking.stage;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <Reveal className="mb-4">
          <SectionHeading
            eyebrow="Condition report"
            title={<span className="section-title-underline">{booking.listingTitle}</span>}
            description={`Record the item's condition for this booking with ${booking.borrowerName}. Sample data â€” BorrowBazar prototype.`}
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

              <ConditionReport
                bookingId={id}
                stage={stage}
                existingRecord={latestRecord}
                isLoading={false}
              />

              {records.length > 1 && (
                <div className="mt-6 rounded-[14px] border border-border/30 bg-surface/30 p-5 text-[0.82rem] leading-relaxed text-clay-soft/85">
                  <p className="font-semibold text-sand mb-2">All condition records</p>
                  {records.map((r) => (
                    <div key={r.id} className="flex items-center justify-between gap-3 py-2 border-b border-border/40 last:border-0">
                      <div>
                        <p className="text-[0.8rem] font-medium text-sand">{r.stage}</p>
                        <p className="text-[0.74rem] text-clay-soft/70">{formatShortDate(r.recordedAt.slice(0, 10))}</p>
                      </div>
                      <span className="text-[0.74rem] text-clay-soft/80">{r.photos.length} photo{r.photos.length === 1 ? "" : "s"}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-6 rounded-[14px] border border-border/30 bg-surface/30 p-5 text-[0.82rem] leading-relaxed text-clay-soft/85">
              <span className="font-semibold text-sand">Prototype notice: </span>
              Condition reports are not saved yet. When Supabase credentials are
              configured, photos and notes will be stored as a shared record
              between lender and borrower.
            </div>
          </div>

          <aside className="space-y-5">
            <div className="rounded-[16px] border border-border bg-surface p-5 sm:p-6 shadow-card">
              <h3 className="font-display text-[1.25rem] leading-tight font-medium text-cream mb-4">
                Why condition reports
              </h3>
              <ul className="list-disc list-inside space-y-3 text-[0.82rem] text-clay-soft/80">
                <li>Create a shared record of the item&apos;s condition at each stage</li>
                <li>Protect both lender and borrower from disputed damage claims</li>
                <li>Support fair deposit deductions when issues arise</li>
                <li>Photos and notes are timestamped and attributed</li>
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

