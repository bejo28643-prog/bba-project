"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PostRequestFormProps {
  minDate: string;
}

/** Saves a borrower request through the server route, with honest status UI. */
export function PostRequestForm({ minDate }: PostRequestFormProps) {
  const [itemName, setItemName] = useState("");
  const [neededFrom, setNeededFrom] = useState("");
  const [neededTo, setNeededTo] = useState("");
  const [city, setCity] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [needsSignIn, setNeedsSignIn] = useState(false);
  const [requestId, setRequestId] = useState<string | null>(null);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setNeedsSignIn(false);
    setSubmitting(true);

    try {
      const response = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemName, neededFrom, neededTo, city }),
      });
      const result = (await response.json()) as { error?: string; requestId?: string };

      if (!response.ok || !result.requestId) {
        setNeedsSignIn(response.status === 401);
        setError(result.error ?? "Your request could not be saved.");
        return;
      }

      setRequestId(result.requestId);
      setItemName("");
      setNeededFrom("");
      setNeededTo("");
      setCity("");
    } catch {
      setError("Your request could not be saved. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (requestId) {
    return (
      <div role="status" className="rounded-[14px] border border-clay/30 bg-clay/[0.10] p-6 text-center">
        <CheckCircle className="size-10 mx-auto mb-4 text-clay-soft" aria-hidden="true" />
        <h2 className="font-display text-[1.35rem] leading-tight font-medium text-cream">
          Request saved
        </h2>
        <p className="mt-2 text-[0.88rem] leading-relaxed text-clay-soft/85">
          Reference: <span className="font-medium text-cream">{requestId}</span>. Lenders will see
          open requests when the request board is connected.
        </p>
        <button
          type="button"
          onClick={() => setRequestId(null)}
          className={cn(buttonVariants({ variant: "outlineLight", size: "sm" }), "mt-5")}
        >
          Post another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mt-8 grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
      {error ? (
        <div role="alert" className="sm:col-span-2 lg:col-span-3 rounded-[10px] border border-red-400/30 bg-red-400/10 px-4 py-3 text-[0.82rem] leading-relaxed text-red-200">
          {error}
          {needsSignIn ? (
            <>
              {" "}
              <Link href="/login?redirectTo=/post-request" className="font-semibold underline underline-offset-2">
                Sign in to continue
              </Link>
            </>
          ) : null}
        </div>
      ) : null}

      <div>
        <label htmlFor="request-item" className="block text-[0.84rem] font-semibold text-sand mb-1.5">
          What do you need?
        </label>
        <input
          id="request-item"
          type="text"
          value={itemName}
          onChange={(event) => setItemName(event.target.value)}
          placeholder="e.g. cordless drill, garment steamer, folding table"
          maxLength={200}
          required
          className="field-control h-11"
        />
      </div>

      <div className="sm:col-span-2 lg:col-span-1">
        <label htmlFor="request-from" className="block text-[0.84rem] font-semibold text-sand mb-1.5">
          When do you need it?
        </label>
        <div className="grid grid-cols-2 gap-2">
          <input
            id="request-from"
            type="date"
            value={neededFrom}
            onChange={(event) => setNeededFrom(event.target.value)}
            min={minDate}
            className="field-control h-11"
          />
          <input
            id="request-to"
            aria-label="End date"
            type="date"
            value={neededTo}
            onChange={(event) => setNeededTo(event.target.value)}
            min={neededFrom || minDate}
            className="field-control h-11"
          />
        </div>
      </div>

      <div className="sm:col-span-2 lg:col-span-1">
        <label htmlFor="request-city" className="block text-[0.84rem] font-semibold text-sand mb-1.5">
          Preferred location?
        </label>
        <select
          id="request-city"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          className="field-control h-11"
        >
          <option value="">Any</option>
          <option value="Islamabad">Islamabad</option>
          <option value="Rawalpindi">Rawalpindi</option>
        </select>
      </div>

      <div className="sm:col-span-2 lg:col-span-3">
        <button
          type="submit"
          disabled={submitting}
          className={cn(buttonVariants({ variant: "primary", size: "lg" }), "w-full disabled:opacity-60 disabled:cursor-not-allowed")}
        >
          {submitting ? "Saving request…" : "Post my request"}
        </button>
      </div>
    </form>
  );
}
