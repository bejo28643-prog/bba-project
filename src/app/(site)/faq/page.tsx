import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { PageEntrance, Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "FAQs",
  description: "Frequently asked questions about BorrowBazar's proposed pricing, deposits, delivery and safety model.",
  alternates: { canonical: "/faq" },
};

const faqs = [
  {
    question: "How does BorrowBazar work?",
    answer: "Borrowers browse sample or live listings, select dates, and send a booking request to the lender. Once accepted, the item changes hands according to the agreed terms. Return the item by the due date for a condition check.",
  },
  {
    question: "Is BorrowBazar live and accepting real rentals?",
    answer: "No. This is a Capstone-II prototype. All listings, prices, availability and user records are sample data. Payments, deposits, delivery and verification are not live.",
  },
  {
    question: "What is the 25% / 75% split?",
    answer: "The proposed platform commission is 25% of the rental fee, and the lender receives 75%. The commission is calculated from the rental fee only — not from the deposit or delivery charges. This structure is provisional and subject to finalisation.",
  },
  {
    question: "Is the deposit refundable?",
    answer: "Yes — the deposit is proposed as refundable, held separately from rental revenue. Any deduction requires a reported issue, evidence and a recorded review before it is applied. It is never automatic and the deposit is never counted as commission.",
  },
  {
    question: "Are delivery charges included in the rental fee?",
    answer: "No. Delivery and return charges are shown separately on the quote. They are illustrative estimates intended to be passed to delivery providers. Pickup is always free of charge.",
  },
  {
    question: "What happens if an item is returned late?",
    answer: "The proposal includes a provisional late-return fee of Rs. 500 per hour after the agreed return time. This is provisional and subject to finalisation; it is not applied automatically in this prototype.",
  },
];

export default function FaqPage() {
  return (
    <section className="bg-forest py-20 sm:py-24 lg:py-28">
      <PageEntrance className="shell relative">
        <SectionHeading
          eyebrow="Frequently asked questions"
          title={<span className="section-title-underline">Everything you wanted to know.</span>}
          description="These answers describe the proposed model for the BorrowBazar prototype. No live claims are made."
        />
      </PageEntrance>

      <Reveal staggerChildren={100} className="mt-14 lg:mt-18">
        <section className="space-y-3" aria-labelledby="faq-heading">
          {faqs.map((item, index) => (
            <div
              key={index}
              className="rounded-[14px] border border-border bg-surface p-5 sm:p-6 shadow-card hover-lift group"
            >
              <div className="flex items-center justify-between gap-3 mb-3">
                <h3 className="font-display text-[1.15rem] font-medium text-cream group-hover:text-sand transition-colors">
                  {item.question}
                </h3>
                <ChevronDown className="size-4 text-clay/60 group-hover:text-clay transition-colors" aria-hidden="true" />
              </div>
              <p className="text-[0.92rem] leading-relaxed text-sand/80">{item.answer}</p>
            </div>
          ))}
        </section>
      </Reveal>

      <Reveal className="mt-14 lg:mt-18">
        <section className="border-t border-border bg-surface py-12 lg:py-16" aria-labelledby="notice-heading">
          <div className="shell text-center">
            <div className="rounded-[16px] border border-border bg-surface/50 p-6 sm:p-8">
              <p className="font-display text-[1.35rem] leading-tight font-medium text-cream mb-3" id="notice-heading">
                Prototype notice
              </p>
              <p className="text-[0.92rem] leading-relaxed text-sand/80">
                These answers describe the proposed model for the BorrowBazar prototype. No live claims are made.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/rentals" className={cn(buttonVariants({ variant: "light", size: "md" }))}>
                  Browse sample rentals
                  <ArrowRight aria-hidden="true" />
                </Link>
                <Link href="/safety" className={cn(buttonVariants({ variant: "outlineLight", size: "md" }))}>
                  Trust & safety approach
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </section>
  );
}
