"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

interface AdminActionButtonProps {
  recordId?: string | null;
  endpoint: string;
  payload: Record<string, unknown>;
  label: string;
  busyLabel?: string;
}

/** Shared admin moderation button. Sample rows render a non-actionable label. */
export function AdminActionButton({
  recordId,
  endpoint,
  payload,
  label,
  busyLabel = "Saving…",
}: AdminActionButtonProps) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!recordId) {
    return <span className="text-[0.78rem] text-clay-soft/60">Sample only</span>;
  }

  const act = async () => {
    setError(null);
    setBusy(true);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(result.error ?? "The action could not be completed.");
        return;
      }
      router.refresh();
    } catch {
      setError("The action could not be completed. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={act}
        disabled={busy}
        className="px-3 py-1.5 rounded-[8px] border border-border/30 text-clay-soft text-[0.78rem] font-medium hover:bg-clay/[0.08] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {busy ? busyLabel : label}
      </button>
      {error ? (
        <p role="alert" className="text-[0.72rem] leading-relaxed text-red-200">
          {error}
        </p>
      ) : null}
    </div>
  );
}
