import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CtaBand() {
  return (
    <section className="bg-forest py-16 sm:py-20 lg:py-24">
      <div className="shell">
        <div className="relative overflow-hidden rounded-[24px] bg-surface px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14 shadow-card">
          <div
            className="bg-dot-grid pointer-events-none absolute top-0 right-0 h-48 w-48 opacity-50"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-20 -bottom-28 size-80 rounded-full border border-clay/20"
            aria-hidden="true"
          />

          <div className="relative grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow text-gold-soft">
                <span className="inline-block size-1.5 rounded-full bg-clay" aria-hidden="true" />
                Start with what you have
              </p>
              <h2 className="mt-4 font-display text-[2.2rem] leading-[1.04] font-medium text-cream sm:text-[2.7rem] lg:text-[3rem]">
                One person&apos;s spare drill is another person&apos;s finished shelf.
              </h2>
              <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-clay-soft">
                Join the prototype as a borrower, a lender, or both. Explore the sample catalogue
                or tell us what you were hoping to find.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
              <Link href="/register" className={cn(buttonVariants({ variant: "primary", size: "lg" }))}>
                Create an account
                <ArrowRight aria-hidden="true" />
              </Link>
              <Link href="/post-request" className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}>
                <Plus aria-hidden="true" />
                Post a request
              </Link>
              <Link
                href="/rentals"
                className="mt-1 w-fit self-center rounded-md text-[0.84rem] font-bold text-clay underline decoration-clay/40 underline-offset-4 transition-colors hover:decoration-clay focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold lg:self-start"
              >
                Or browse all rentals
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
