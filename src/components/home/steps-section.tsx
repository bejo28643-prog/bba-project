import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const steps = [
  {
    number: "01",
    title: "Discover",
    text: "Search sample listings by keyword, category and city — Islamabad or Rawalpindi — or post a request for something not listed.",
  },
  {
    number: "02",
    title: "Compare",
    text: "Open an item to review condition notes, existing damage, rental rules, the daily rate and the proposed refundable deposit.",
  },
  {
    number: "03",
    title: "Request",
    text: "Choose your dates and see an itemised estimate: rental fee, proposed deposit and any separate delivery or return charge.",
  },
  {
    number: "04",
    title: "Confirm",
    text: "The lender accepts or declines. Once accepted, payment and delivery steps are confirmed — clearly labelled as demo steps for now.",
  },
  {
    number: "05",
    title: "Use",
    text: "Collect or receive the item after a before-dispatch condition record. Report any problem on receipt through the platform.",
  },
  {
    number: "06",
    title: "Return",
    text: "Hand the item back for a return condition check. Eligible completed rentals can then be reviewed by both sides.",
  },
];

export function StepsSection() {
  return (
    <section className="relative overflow-hidden bg-forest text-cream py-16 sm:py-20 lg:py-24">
      <div className="bg-rule-grid pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full border border-clay/20" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-24 -left-24 size-72 rounded-full border border-clay/15" aria-hidden="true" />

      <div className="shell relative">
        <SectionHeading
          align="center"
          eyebrow="How BorrowBazar works"
          title="From “I need it” to “returned” in six clear steps."
          description="One simple journey for borrowers and lenders. The prototype demonstrates each step; payment, delivery and verification stages are labelled until real integrations exist."
        />

        <Reveal staggerChildren={120} className="">
          <ol className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12">
            {steps.map((step) => (
              <li key={step.number} className="border-t border-border/30 pt-5">
                <span className="font-display text-[1.05rem] font-semibold tracking-[0.08em] text-clay">
                  {step.number}
                </span>
                <h3 className="mt-2 font-display text-[1.5rem] leading-tight font-medium text-cream">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[0.9rem] leading-relaxed text-clay-soft/80">{step.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-2 rounded-md text-[0.88rem] font-bold text-clay underline decoration-clay/60 underline-offset-[5px] transition-colors hover:decoration-clay focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            See the full borrower and lender journeys
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
