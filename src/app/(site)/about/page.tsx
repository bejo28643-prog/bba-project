import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageEntrance, Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "About BorrowBazar",
  description: "Learn about BorrowBazar, a peer-to-peer rental marketplace prototype for Islamabad and Rawalpindi. Capstone-II project with sample listings.",
  alternates: { canonical: "/about" },
};

const facts = [
  {
    label: "Prototype status",
    value: "Capstone-II",
    text: "BorrowBazar is a Capstone-II prototype demonstrating intended user flows, pricing model and trust features.",
  },
  {
    label: "Service area",
    value: "Islamabad & Rawalpindi",
    text: "All sample listings in the prototype are seeded from these two cities.",
  },
  {
    label: "Pricing model",
    value: "25% / 75%",
    text: "Proposed platform commission of 25% of the rental fee; lender receives 75%. Provisional and subject to finalisation.",
  },
  {
    label: "Live payments",
    value: "No",
    text: "No live payments, deposit holding, identity verification or delivery tracking are integrated.",
  },
];

const pillars = [
  {
    title: "Borrow what you need",
    text: "Everyday tools, clothing-care appliances, household helpers and gathering essentials — rent for a day, a weekend or an event instead of buying.",
  },
  {
    title: "Earn from what you own",
    text: "List items you already own, set your own daily rate and availability, and approve every booking request.",
  },
  {
    title: "Transparent pricing",
    text: "See the rental fee, proposed refundable deposit and any delivery charge before you commit. Nothing hidden.",
  },
  {
    title: "Safer local rentals",
    text: "Condition records, issue reporting with evidence, and a proposed review-before-deduction process protect both sides.",
  },
];

export default function AboutPage() {
  return (
    <section className="bg-forest py-20 sm:py-24 lg:py-28">
      <PageEntrance className="shell">
        <SectionHeading
          eyebrow="About BorrowBazar"
          title={<span className="section-title-underline">A local rental marketplace, built as a prototype</span>}
          description="BorrowBazar is a Capstone-II peer-to-peer rental marketplace for Islamabad and Rawalpindi. Everything you see is clearly labelled as sample or demo data."
        />
      </PageEntrance>

      <Reveal staggerChildren={100} className="mt-16 lg:mt-20">
        <section className="border-y border-border bg-surface py-12 lg:py-16" aria-labelledby="facts-heading">
          <div className="shell">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-[16px] border border-border bg-surface p-5 sm:p-6 shadow-card hover-lift group"
                >
                  <p className="text-[0.68rem] font-bold tracking-[0.12em] text-sand/80 group-hover:text-gold transition-colors">
                    {fact.label}
                  </p>
                  <p className="mt-2 font-display text-[1.7rem] leading-none font-semibold text-cream group-hover:text-sand transition-colors">
                    {fact.value}
                  </p>
                  <p className="mt-3 text-[0.84rem] leading-relaxed text-sand/80">
                    {fact.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal staggerChildren={120} className="mt-16 lg:mt-20">
        <section className="bg-forest py-12 lg:py-16" aria-labelledby="pillars-heading">
          <div className="shell">
            <SectionHeading
              eyebrow="What BorrowBazar is for"
              title={<span id="pillars-heading">Two sides of the same marketplace.</span>}
              description="One platform for borrowers who need things briefly and lenders who have things sitting unused."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-[16px] border border-border bg-surface p-6 shadow-card hover-lift group"
                >
                  <h3 className="font-display text-[1.4rem] leading-tight font-medium text-cream group-hover:text-gold transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-clay-soft">{pillar.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal className="mt-16 lg:mt-20">
        <section className="border-t border-border bg-surface py-12 lg:py-16 text-center" aria-labelledby="cta-heading">
          <div className="shell">
            <h2 id="cta-heading" className="font-display text-[2rem] leading-[1.08] font-medium text-cream sm:text-[2.4rem] mb-4">
              Ready to explore?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[0.98rem] leading-relaxed text-sand/80 mb-8">
              Browse the sample catalogue, list an item, or tell us what you were hoping to find.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/rentals" className={cn(buttonVariants({ variant: "primary", size: "lg" }))}>
                Browse sample rentals
                <ArrowRight aria-hidden="true" />
              </Link>
              <Link href="/how-it-works" className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}>
                How it works
              </Link>
            </div>
            <p className="mt-8 text-[0.78rem] leading-relaxed text-sand/70">
              2026 BorrowBazar Capstone Team. Proposed legal structure: Private Limited Company (registration not claimed). Prices shown in Pakistani Rupees (PKR).
            </p>
          </div>
        </section>
      </Reveal>
    </section>
  );
}
