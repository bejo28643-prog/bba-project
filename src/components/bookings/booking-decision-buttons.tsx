"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

interface BookingDecisionButtonsProps {
  bookingId: string;
}

/** Real lender accept/decline actions with visible loading and error states. */
export function BookingDecisionButtons({ bookingId }: BookingDecisionButtonsProps) {
  const router = useRouter();
  const [busy, setBusy] = useState<"accepted" | "cancelled" | null>(null);
  const [error, setError] = useState<string | null>(null);

  const decide = async (status: "accepted" | "cancelled") => {
    setError(null);
    setBusy(status);

    try {
      const response = await fetch(`/api/bookings/${bookingId}/status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        setError(result.error ?? "The request could not be updated.");
        return;
      }

      router.refresh();
    } catch {
      setError("The request could not be updated. Check your connection and try again.");
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => decide("accepted")}
          disabled={busy !== null}
          className="px-3 py-1.5 rounded-[8px] bg-clay text-cream text-[0.78rem] font-medium hover:bg-cocoa transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {busy === "accepted" ? "Accepting…" : "Accept"}
        </button>
        <button
          type="button"
          onClick={() => decide("cancelled")}
          disabled={busy !== null}
          className="px-3 py-1.5 rounded-[8px] border border-border/30 text-clay-soft text-[0.78rem] font-medium hover:bg-clay/[0.08] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {busy === "cancelled" ? "Declining…" : "Decline"}
        </button>
      </div>
      {error ? (
        <p role="alert" className="text-[0.72rem] leading-relaxed text-red-200">
          {error}
        </p>
      ) : null}
    </div>
  );
}
