"use client";

import { useRouter } from "next/navigation";
import { Star, Clock, ShieldCheck } from "lucide-react";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/browser";
import { formatShortDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Review } from "@/types/review";
import { ratingStars } from "@/types/review";

interface ReviewCardProps {
  review: Review;
  showReviewer?: boolean;
}

/**
 * Individual review card — displays a user's review of another user or listing.
 * Verified reviews are linked to completed bookings.
 */
export function ReviewCard({ review, showReviewer = true }: ReviewCardProps) {
  const { filled, empty } = ratingStars(review.rating);

  return (
    <div className="rounded-[14px] border border-border bg-surface p-5 sm:p-6 shadow-card">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-clay/[0.10] font-display text-[1rem] font-semibold text-cream">
            {showReviewer ? review.reviewerName.charAt(0) : "R"}
          </div>
          <div>
            <p className="font-medium text-cream">{showReviewer ? review.reviewerName : "A borrower"}</p>
            <p className="text-[0.78rem] text-clay-soft/70">{formatShortDate(review.createdAt.slice(0, 10))}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-[1.1rem]">
          {[...Array(filled)].map((_, i) => (
            <Star key={i} className="size-4 fill-gold text-gold" aria-hidden="true" />
          ))}
          {[...Array(empty)].map((_, i) => (
            <Star key={i} className="size-4 text-clay-soft/30" aria-hidden="true" />
          ))}
          <span className="ml-1 text-[0.78rem] font-semibold text-sand">{review.rating}</span>
        </div>
      </div>

      {review.title && (
        <h3 className="font-display text-[1rem] leading-tight font-medium text-cream mb-2">
          {review.title}
        </h3>
      )}

      <p className="text-[0.88rem] leading-relaxed text-clay-soft/85">
        {review.comment}
      </p>

      {review.verified && (
        <div className="mt-4 flex items-center gap-2 rounded-[8px] border border-clay/20 bg-clay/[0.08] px-3 py-1.5">
          <ShieldCheck className="size-3.5 text-gold-soft" aria-hidden="true" />
          <span className="text-[0.72rem] font-semibold text-sand">Verified review</span>
        </div>
      )}
    </div>
  );
}

interface ReviewFormProps {
  bookingId: string;
  listingId: string;
  revieweeName: string;
  revieweeId: string | null;
  hasReviewed: boolean;
  onSubmit?: (data: {
    rating: number;
    title: string;
    comment: string;
  }) => void;
  isLoading?: boolean;
}

/**
 * Review form — borrowers and lenders rate each other after a rental completes.
 * Demo-labelled until Supabase backend is connected.
 */
export function ReviewForm({
  bookingId,
  listingId,
  revieweeName,
  revieweeId,
  hasReviewed,
  onSubmit,
  isLoading = false,
}: ReviewFormProps) {
  const router = useRouter();
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    if (onSubmit) {
      onSubmit({ rating, title, comment });
      setSuccess(true);
      return;
    }
    if (!isSupabaseConfigured()) {
      setError("Supabase is not configured. Add your keys to .env.local and restart the dev server.");
      return;
    }
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setError("You must be signed in to leave a review.");
      return;
    }

    setIsSubmitting(true);
    const { error: insertError } = await supabase.from("reviews").insert({
      booking_id: bookingId,
      listing_id: listingId,
      reviewer_id: user.id,
      reviewee_id: revieweeId || null,
      rating,
      title: title || null,
      comment,
      verified: false,
    });
    setIsSubmitting(false);
    if (insertError) {
      setError(insertError.message);
      return;
    }
    setSuccess(true);
    router.refresh();
  };

  if (hasReviewed) {
    return (
      <div className="rounded-[14px] border border-dashed border-border bg-surface/30 p-6 text-center">
        <ShieldCheck className="size-10 mx-auto mb-4 text-clay-soft/40" aria-hidden="true" />
        <h3 className="font-display text-[1.25rem] leading-tight font-medium text-cream">
          Review submitted
        </h3>
        <p className="text-clay-soft/80">
          Thank you for reviewing your experience with {revieweeName}.
        </p>
      </div>
    );
  }

  if (success) {
    return (
      <div className="rounded-[14px] border border-clay/30 bg-clay/[0.10] p-6 text-center">
        <ShieldCheck className="size-10 mx-auto mb-4 text-clay-soft" aria-hidden="true" />
        <h3 className="font-display text-[1.25rem] leading-tight font-medium text-cream">
          Review submitted
        </h3>
        <p className="mt-2 text-clay-soft/80">
          Thank you for reviewing your experience with {revieweeName}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error ? (
        <div role="alert" className="rounded-[10px] border border-red-400/30 bg-red-400/10 px-4 py-3 text-[0.82rem] text-red-200">
          {error}
        </div>
      ) : null}
      <div className="rounded-[16px] border border-border bg-surface p-6 sm:p-8 shadow-card">
        <h2 className="font-display text-[1.35rem] leading-tight font-medium text-cream mb-6">
          Review your experience with {revieweeName}
        </h2>

        {/* Rating */}
        <div className="space-y-2">
          <label className="text-[0.82rem] font-semibold text-clay-soft/90">Your rating</label>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                aria-label={`${star} stars`}
                className={cn(
                  "size-9 transition-colors",
                  star <= rating ? "fill-gold text-gold" : "text-clay-soft/30",
                )}
              >
                <Star className="size-9" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[0.82rem] font-semibold text-clay-soft/90">Title (optional)</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Brief summary of your experience"
            className="field-control h-11 w-full rounded-[10px] border border-border bg-surface px-3.5 text-sm text-cream transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          />
        </div>

        <div className="space-y-2">
          <label className="text-[0.82rem] font-semibold text-clay-soft/90">Your review</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="What went well? Anything to improve? Be honest and constructive…"
            className="min-h-[140px] w-full rounded-[10px] border border-border bg-surface px-3.5 py-3 text-sm text-cream transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          />
        </div>

        <div className="pt-4 border-t border-border/30 flex gap-3">
          <button
            type="submit"
            disabled={!comment.trim() || isLoading || isSubmitting}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 rounded-[10px] bg-clay text-cream px-5 py-3 font-semibold hover:bg-cocoa transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:opacity-55 disabled:pointer-events-none",
              !comment.trim() && "border-gold/50",
              isLoading && "opacity-70",
            )}
          >
            <Clock className="size-4" aria-hidden="true" />
            {isSubmitting ? "Submitting…" : "Submit review"}
          </button>
        </div>
      </div>
    </form>
  );
}

import { useState } from "react";
