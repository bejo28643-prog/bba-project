import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, Star } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ReviewCard, ReviewForm } from "@/components/reviews/review-card";
import { getReviewsForBooking, hasUserReviewedBooking } from "@/lib/reviews";
import { sampleReviews, averageRating } from "@/types/review";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ReviewPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<{ title: string; description: string }> {
  const { id } = await params;
  return {
    title: `Leave a Review â€” ${id} Â· BorrowBazar`,
    description: `Review your rental experience for booking ${id}. Sample data â€” BorrowBazar prototype.`,
  };
}

export default async function ReviewPage({ params }: ReviewPageProps) {
  const { id } = await params;

  const reviews = getReviewsForBooking(id, sampleReviews);
  const hasReviewed = hasUserReviewedBooking(id, "user-current", sampleReviews);

  const bookingMap: Record<string, { listingId: string; listingTitle: string; otherPartyName: string; rating?: number }> = {
    "bk-demo-001": { listingId: "lst-demo-001", listingTitle: "Cordless Drill 12V with Charger", otherPartyName: "Ali Ahmed" },
    "bk-demo-002": { listingId: "lst-demo-002", listingTitle: "Picnic Set with Basket & Blanket", otherPartyName: "Fatima Noor" },
    "bk-demo-003": { listingId: "lst-demo-003", listingTitle: "Steam Iron 2000W", otherPartyName: "Usman Tariq" },
    "bk-demo-004": { listingId: "lst-demo-004", listingTitle: "Folding Step Stool", otherPartyName: "Ayesha Mahmood" },
  };

  const booking = bookingMap[id];

  if (!booking) notFound();

  const avgRating = reviews.length > 0 ? averageRating(reviews) : 0;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <Reveal className="mb-4">
          <SectionHeading
            eyebrow="Leave a review"
            title={<span className="section-title-underline">{booking.listingTitle}</span>}
            description={`Review your experience with ${booking.otherPartyName}. Sample data â€” BorrowBazar prototype.`}
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[1fr_420px] lg:gap-10">
          <div>
            {/* Average rating */}
            {reviews.length > 0 && (
              <div className="rounded-[16px] border border-border bg-surface p-6 sm:p-8 shadow-card mb-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-end gap-1">
                    <span className="font-display text-[3rem] leading-none font-semibold text-clay-soft">
                      {avgRating.toFixed(1)}
                    </span>
                    <span className="text-[1.1rem] font-semibold text-gold">/ 5</span>
                  </div>
                  <div className="flex items-center gap-1 text-[1.1rem]">
                    {[...Array(Math.round(avgRating))].map((_, i) => (
                      <Star key={i} className="size-4 fill-gold text-gold" aria-hidden="true" />
                    ))}
                    {[...Array(5 - Math.round(avgRating))].map((_, i) => (
                      <Star key={i} className="size-4 text-clay-soft/30" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="text-[0.8rem] text-clay-soft/70">
                    {reviews.length} review{reviews.length === 1 ? "" : "s"}
                  </span>
                </div>
                <div className="flex gap-4">
                  {reviews.map((review) => (
                    <ReviewCard key={review.id} review={review} showReviewer />
                  ))}
                </div>
              </div>
            )}

            {/* Review form */}
            <ReviewForm
              bookingId={id}
              listingId={booking.listingId}
              revieweeName={booking.otherPartyName}
              revieweeId={null}
              hasReviewed={hasReviewed}
            />
          </div>

          <aside className="space-y-5">
            <div className="rounded-[16px] border border-border bg-surface p-5 sm:p-6 shadow-card">
              <h3 className="font-display text-[1.25rem] leading-tight font-medium text-cream mb-4">
                About reviews
              </h3>
              <ul className="list-disc list-inside space-y-3 text-[0.82rem] text-clay-soft/80">
                <li>Reviews are linked to completed bookings and marked as verified</li>
                <li>Each user can review a booking only once</li>
                <li>Reviews appear on the listing and the reviewee&apos;s profile</li>
                <li>Be honest and constructive â€” reviews build community trust</li>
              </ul>
            </div>

            <div className="mt-6 rounded-[14px] border border-border/30 bg-surface/30 p-5 text-[0.82rem] leading-relaxed text-clay-soft/85">
              <span className="font-semibold text-sand">Prototype notice: </span>
              Reviews are not saved yet. When Supabase credentials are
              configured, reviews will be linked to real bookings and users.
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

