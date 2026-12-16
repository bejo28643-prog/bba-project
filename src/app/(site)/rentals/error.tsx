"use client";

import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";

export default function RentalsError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="bg-forest py-20 sm:py-28">
      <div className="shell">
        <div className="mx-auto max-w-xl rounded-[18px] border border-border bg-surface px-6 py-12 text-center shadow-card">
          <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-clay text-cream">
            <AlertTriangle className="size-6" aria-hidden="true" />
          </span>
          <h1 className="mt-5 font-display text-[2rem] leading-tight font-medium text-cream">
            We couldn&apos;t load the rentals.
          </h1>
          <p className="mx-auto mt-3 max-w-md text-[0.92rem] leading-relaxed text-clay-soft">
            Something went wrong while preparing the sample catalogue. Try again, or go back to the
            home page.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button onClick={() => reset()}>
              <RotateCcw aria-hidden="true" />
              Try again
            </Button>
            <Link href="/" className={buttonVariants({ variant: "secondary" })}>
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
