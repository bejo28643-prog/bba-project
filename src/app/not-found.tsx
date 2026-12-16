import Link from "next/link";
import { Info } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFoundPage() {
  return (
    <section className="bg-forest py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <div className="max-w-3xl mx-auto text-center">
          <div className="relative sm:absolute sm:top-1/2 sm:left-1/2 sm:translate-x-1/2 sm:translate-y-1/2 sm:w-1/2 sm:h-1/2 sm:rounded-2xl sm:bg-clay sm:opacity-60" aria-hidden="true">
            <Info className="mx-auto size-24 text-clay mb-6" aria-hidden="true" />
          </div>
          <h1 className="font-display text-[2.5rem] leading-[1.02] font-medium text-cream mb-4">
            This page is not found.
          </h1>
          <p className="text-[1.12rem] leading-relaxed text-clay-soft">
            The page you&apos;re looking for doesn&apos;t exist or has been moved. Return{" "}
            <Link href="/" className="font-semibold text-clay hover:underline underline decoration-clay/60 underline-offset-4">
              to home
            </Link>{" "}
            or{" "}
            <Link
              href="/rentals"
              className="font-semibold text-clay hover:underline underline decoration-clay/60 underline-offset-4"
            >
              browse rentals
            </Link>
            .
          </p>
          <Link href="/rentals" className={cn(buttonVariants({ variant: "primary" }))}>
            Go to rentals
          </Link>
        </div>
      </div>
    </section>
  );
}
