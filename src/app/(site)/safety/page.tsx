import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageEntrance, Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const safeguards = [
  {
    title: "Condition records",
    text: "Photos and notes at dispatch, receipt and return create a shared record of the item&apos;s state before and after a rental.",
  },
  {
    title: "Refundable deposit (proposed)",
    text: "A separate deposit, based on value, condition and risk, is designed to cover verified claims. It is never counted as rental revenue or commission.",
  },
  {
    title: "Issue reporting & review",
    text: "Either side can report a problem with evidence. A proposed deposit deduction must be reviewed before it is recorded — never applied automatically.",
  },
  {
    title: "Clear rental terms",
    text: "Daily rate, duration, return expectations and the proposed late-return fee are shown before a booking request is submitted.",
  },
  {
    title: "Delivery shown separately",
    text: "Where delivery is offered, its charge is shown separately from the rental fee. BorrowBazar does not yet integrate live courier tracking.",
  },
];

export const metadata = {
  title: "Trust & Safety",
  description: "BorrowBazar's proposed trust and safety approach — condition records, refundable deposits, issue reporting and clear rental terms.",
  alternates: { canonical: "/safety" },
};

export default function SafetyPage() {
  return (
    <section className="bg-forest py-20 sm:py-24 lg:py-28">
      <PageEntrance className="shell relative">
        <SectionHeading
          eyebrow="Trust & safety"
          title={<span className="section-title-underline">Built to make a local rental feel safer.</span>}
          description="These are proposed safeguards for the BorrowBazar model. They describe how the platform is designed to work — they are not claims of live insurance, identity verification or guarantees."
        />
      </PageEntrance>

      <Reveal staggerChildren={100} className="mt-14 lg:mt-18">
        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8" aria-labelledby="safeguards-heading">
          {safeguards.map((item) => (
            <div
              key={item.title}
              className="rounded-[16px] border border-border bg-surface p-5 sm:p-6 shadow-card hover-lift group"
            >
              <h3 className="font-display text-[1.3rem] leading-tight font-medium text-cream group-hover:text-sand transition-colors">
                {item.title}
              </h3>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-sand/80 group-hover:text-sand transition-colors">
                {item.text}
              </p>
            </div>
          ))}
        </section>
      </Reveal>

      <Reveal className="mt-14 lg:mt-18">
        <section className="border-t border-border bg-surface py-12 lg:py-16" aria-labelledby="promise-heading">
          <div className="shell">
            <div className="relative flex flex-col gap-4 rounded-[16px] bg-surface/30 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-2xl text-[0.84rem] leading-relaxed text-sand/80">
                <span className="font-bold text-sand">Plain-language promise: </span>
                no &ldquo;100% safe&rdquo;, no &ldquo;fully insured&rdquo;, no guaranteed delivery and no instant refunds. Read
                what is proposed and what is not yet live.
              </p>
              <Link
                href="/faq"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-md text-[0.84rem] font-bold text-sand underline decoration-clay/60 underline-offset-4 transition-colors hover:decoration-clay focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                Read FAQs
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-4 text-[0.78rem] leading-relaxed text-clay-soft">
              All safeguards described above are part of the proposed model for the BorrowBazar prototype.
              Insurance, identity checks and live payments are not integrated.
            </p>
            <div className="mt-8 flex gap-3 justify-center">
              <Link href="/rentals" className={cn(buttonVariants({ variant: "light", size: "md" }))}>
                Browse sample rentals
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </section>
  );
}
