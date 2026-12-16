import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal, PageEntrance } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const steps = [
  {
    number: "01",
    title: "Discover",
    text: "Search sample listings by keyword, category and city — Islamabad or Rawalpindi — or post a request for something not listed.",
    icon: "search",
  },
  {
    number: "02",
    title: "Compare",
    text: "Open an item to review condition notes, existing damage, rental rules, the daily rate and the proposed refundable deposit.",
    icon: "compare",
  },
  {
    number: "03",
    title: "Request",
    text: "Choose your dates and see an itemised estimate: rental fee, proposed deposit and any separate delivery or return charge.",
    icon: "request",
  },
  {
    number: "04",
    title: "Confirm",
    text: "The lender accepts or declines. Once accepted, payment and delivery steps are confirmed — clearly labelled as demo steps for now.",
    icon: "confirm",
  },
  {
    number: "05",
    title: "Use",
    text: "Collect or receive the item after a before-dispatch condition record. Report any problem on receipt through the platform.",
    icon: "use",
  },
  {
    number: "06",
    title: "Return",
    text: "Hand the item back for a return condition check. Eligible completed rentals can then be reviewed by both sides.",
    icon: "return",
  },
];

const iconPaths: Record<string, string> = {
  search: `<path d="M21 21l-6-6m2-4a7 7 0 11-14 0 7 7 0 0114 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  compare: `<path d="m15 18-3-3-3 3m9-3-3-3-3 3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 6h18M3 10h18M3 14h18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  request: `<path d="M22 10v6M20 4l8 8M20 12l8-8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M2 12h20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  confirm: `<polyline points="20 6 9 17 4 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 4H9c-5 0-5 5 0 10h11a5 5 0 005-5v-6z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  use: `<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0016.5 3c-1.76 0-3.05.99-3.59 2.5M8 14a3 3 0 013-3h12c3 0 6 3 6 3v5a3 3 0 01-3 3H6a3 3 0 01-3-3V8z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  return: `<path d="M5 19L9 12l2 2L9 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
};

export default function HowItWorksPage() {
  return (
    <section className="bg-forest py-20 sm:py-24 lg:py-28">
      <PageEntrance className="shell">
        <SectionHeading
          eyebrow="How BorrowBazar works"
          title={<span className="section-title-underline">From “I need it” to “returned”</span>}
          description="One simple journey for borrowers and lenders. The prototype demonstrates each step; payment, delivery and verification stages are labelled until real integrations exist."
        />
      </PageEntrance>

      <div className="shell mt-16 lg:mt-20">
        <Reveal className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-14">
          {steps.map((step, index) => {
            const delay = index * 120;
            const svg = iconPaths[step.icon];
            return (
              <Reveal
                key={step.number}
                delay={delay}
                className="col-span-1"
              >
                <div className="relative flex flex-col rounded-[24px] border border-border bg-surface p-8 sm:p-10 shadow-card hover-lift group">
                  <div
                    className="absolute -top-3 left-6 w-12 h-12 rounded-full bg-clay flex items-center justify-center shadow-[0_4px_12px_-2px_rgba(21,43,33,0.30)] group-hover:bg-cocoa transition-colors"
                  >
                    <span className="text-[1rem] font-semibold text-cream">{step.number}</span>
                  </div>
                  <div className="relative z-10 mt-8 flex h-14 w-14 items-center justify-center rounded-full bg-forest-soft/[0.15] text-sand mb-4 group-hover:bg-cocoa group-hover:text-cream transition-colors">
                    <svg className="size-5" aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />
                  </div>
                  <h3 className="font-display text-[1.35rem] leading-tight font-medium text-cream mb-3">
                    {step.title}
                  </h3>
                  <p className="text-[0.92rem] leading-relaxed text-clay-soft">
                    {step.text}
                  </p>
                  <div className="mt-6 pt-6 border-t border-border">
                    <Link
                      href="/rentals"
                      className="inline-flex items-center gap-1.5 rounded-md text-[0.82rem] font-bold text-clay underline decoration-clay/60 underline-offset-4 transition-colors hover:decoration-clay focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                    >
                      Start here
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </Reveal>

        <Reveal className="mt-20 lg:mt-24 flex flex-col items-center justify-center gap-6 rounded-[30px] border border-border bg-surface p-10 sm:p-14 shadow-card text-center">
          <h2 className="font-display text-[2rem] leading-[1.08] font-medium text-cream sm:text-[2.4rem]">
            Ready to borrow your first item?
          </h2>
          <p className="text-[0.98rem] leading-relaxed text-clay-soft max-w-xl">
            Browse the sample catalogue, pick dates, and send your first request. Everything is
            clearly labelled as demo data so you can explore safely.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/rentals"
              className={cn(buttonVariants({ variant: "primary", size: "lg" }))}
            >
              Browse sample rentals
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link
              href="/post-request"
              className={cn(buttonVariants({ variant: "outlineLight", size: "lg" }))}
            >
              Can&apos;t find it? Post a request
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
