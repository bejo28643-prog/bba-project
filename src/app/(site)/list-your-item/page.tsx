import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { PageEntrance, Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const steps = [
  {
    number: "01",
    title: "Describe your item",
    text: "Tell borrowers what it is, its category, condition and any existing damage or wear.",
  },
  {
    number: "02",
    title: "Set your price",
    text: "Choose your daily rate. The proposed guideline is 10%–25% of the item&apos;s retail value per day.",
  },
  {
    number: "03",
    title: "Set availability",
    text: "Block dates you cannot rent out. Sample listings have predefined unavailable windows.",
  },
  {
    number: "04",
    title: "Set a deposit",
    text: "Propose a refundable deposit based on the item&apos;s value, condition and risk.",
  },
];

export const metadata = {
  title: "List Your Item",
  description: "List your underused items on BorrowBazar — set your own daily rate, availability and proposed refundable deposit.",
  alternates: { canonical: "/list-your-item" },
};

export default function ListYourItemPage() {
  return (
    <section className="bg-forest py-20 sm:py-24 lg:py-28">
      <PageEntrance className="shell relative">
        <SectionHeading
          eyebrow="List your item"
          title={<span className="section-title-underline">Turn spare things into spare income.</span>}
          description="List everyday items you already own — tools, clothing-care appliances, household helpers and gathering essentials — and earn when neighbours borrow them."
        />
      </PageEntrance>

      <Reveal staggerChildren={100} className="mt-14 lg:mt-18">
        <ol className="grid gap-6 lg:grid-cols-4">
          {steps.map((step) => (
            <li key={step.number} className="border-t border-border pt-5">
              <span className="font-display text-[1.05rem] font-semibold tracking-[0.08em] text-sand">
                {step.number}
              </span>
              <h3 className="mt-2 font-display text-[1.4rem] leading-tight font-medium text-cream">
                {step.title}
              </h3>
              <p className="mt-2.5 text-[0.9rem] leading-relaxed text-clay-soft/85">{step.text}</p>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal className="mt-14 lg:mt-18">
        <section className="border-t border-border bg-surface py-12 lg:py-16 rounded-[24px] border border-border" aria-labelledby="notice-heading">
          <div className="shell text-center">
            <div className="rounded-[16px] border border-border bg-surface p-6 sm:p-8">
              <p className="font-display text-[1.35rem] leading-tight font-medium text-cream mb-3" id="notice-heading">
                Preview — nothing publishes live yet
              </p>
              <p className="text-[0.92rem] leading-relaxed text-sand/80">
                This is a preview form for the Capstone-II prototype. No item is published live and no
                booking system is connected. Sample data demonstrates the intended lender journey.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/rentals" className={cn(buttonVariants({ variant: "light", size: "md" }))}>
                  Browse sample rentals
                  <ArrowRight aria-hidden="true" />
                </Link>
                <Link href="/how-it-works" className={cn(buttonVariants({ variant: "outlineLight", size: "md" }))}>
                  <Plus aria-hidden="true" />
                  How it works
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </section>
  );
}
