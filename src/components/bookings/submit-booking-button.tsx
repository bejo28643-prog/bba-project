"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CheckCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SubmitBookingButtonProps {
  listingSlug: string;
  startDate: string;
  endDate: string;
  className?: string;
}

/**
 * Sends a booking request to the server route. The route recalculates the
 * quote and checks availability; this component only presents the result.
 */
export function SubmitBookingButton({
  listingSlug,
  startDate,
  endDate,
  className,
}: SubmitBookingButtonProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [needsSignIn, setNeedsSignIn] = useState(false);

  const submit = async () => {
    setError(null);
    setNeedsSignIn(false);
    setSubmitting(true);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ listingSlug, startDate, endDate }),
      });
      const result = (await response.json()) as { error?: string; bookingId?: string };

      if (!response.ok || !result.bookingId) {
        setNeedsSignIn(response.status === 401);
        setError(result.error ?? "The booking request could not be sent.");
        return;
      }

      router.push(
        `/rentals/${listingSlug}/book/success?start=${startDate}&end=${endDate}&booking=${result.bookingId}`,
      );
      router.refresh();
    } catch {
      setError("The booking request could not be sent. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={submit}
        disabled={submitting}
        className={cn(
          buttonVariants({ variant: "primary", size: "lg" }),
          "w-full text-center disabled:opacity-60 disabled:cursor-not-allowed",
          className,
        )}
      >
        {submitting ? (
          "Sending request…"
        ) : (
          <>
            <CheckCircle className="size-5 mr-2" aria-hidden="true" />
            Submit booking request
          </>
        )}
      </button>

      {error ? (
        <div role="alert" className="rounded-[10px] border border-red-400/30 bg-red-400/10 px-4 py-3 text-[0.8rem] leading-relaxed text-red-200">
          {error}
          {needsSignIn ? (
            <>
              {" "}
              <Link
                href={`/login?redirectTo=/rentals/${listingSlug}/book/confirm?start=${startDate}&end=${endDate}`}
                className="font-semibold underline underline-offset-2"
              >
                Sign in to continue
              </Link>
            </>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
