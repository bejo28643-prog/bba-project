import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const safeguards = [
  {
    icon: "shield",
    title: "Condition records",
    text: "Photos and notes at dispatch, receipt and return create a shared record of the item's state before and after a rental.",
  },
  {
    icon: "wallet",
    title: "Refundable deposit (proposed)",
    text: "A separate deposit, based on value, condition and risk, is designed to cover verified claims. It is never counted as rental revenue or commission.",
  },
  {
    icon: "flag",
    title: "Issue reporting & review",
    text: "Either side can report a problem with evidence. A proposed deposit deduction must be reviewed before it is recorded — never applied automatically.",
  },
  {
    icon: "clock",
    title: "Clear rental terms",
    text: "Daily rate, duration, return expectations and the proposed late-return fee are shown before a booking request is submitted.",
  },
  {
    icon: "truck",
    title: "Delivery shown separately",
    text: "Where delivery is offered, its charge is shown separately from the rental fee. BorrowBazar does not yet integrate live courier tracking.",
  },
];

const iconSvg: Record<string, string> = {
  shield: `<path d="M12 2l3 7 6 4 1 8-8 3-8-3 1-8 6-4 3-7z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  wallet: `<rect x="2" y="6" width="20" height="12" rx="2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 4h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 20h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  flag: `<path d="M14 21v-8a4 4 0 0 0-4-4h-5a4 4 0 0 0-4 4v0" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 18v0" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  clock: `<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polyline points="12 6 12 12 16 14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  truck: `<path d="M3 8V5a1 1 0 0 1 1-1h3.59l1.17-1.17a1 1 0 0 1 1.414 0L9 5.41 11 7.41l1.42 1.42a1 1 0 0 0 1.414 0L15 11.59 17 13.59a1 1 0 0 0 1.414 0l1.42-1.42A1 1 0 0 1 19 12v2a1 1 0 0 1-1 1H3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M1 8h4M15 8h4M3 16h18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
};

export function TrustSection() {
  return (
    <section className="border-y border-border bg-surface py-16 sm:py-20 lg:py-24" aria-labelledby="trust-heading">
      <div className="shell">
        <SectionHeading
          eyebrow="Trust, by design"
          title={<span id="trust-heading">Built to make a local rental feel safer.</span>}
          description="These are proposed safeguards for the BorrowBazar model. They describe how the platform is designed to work — they are not claims of live insurance, identity verification or guarantees."
        />

        <Reveal staggerChildren={100} className="">
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {safeguards.map((item) => {
              const svg = iconSvg[item.icon];
              return (
                <div
                  key={item.title}
                  className="rounded-[16px] border border-border bg-surface p-5 sm:p-6 shadow-card"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-[12px] bg-forest-soft/[0.15] text-sand">
                    <svg className="size-[1.15rem]" aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />
                  </span>
                  <h3 className="mt-4 font-display text-[1.25rem] leading-tight font-medium text-cream">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.88rem] leading-relaxed text-clay-soft/85">{item.text}</p>
                </div>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-8 flex flex-col gap-4 rounded-[16px] bg-surface/30 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-[0.84rem] leading-relaxed text-clay-soft/85">
            <span className="font-bold">Plain-language promise: </span>
            no &ldquo;100% safe&rdquo;, no &ldquo;fully insured&rdquo;, no guaranteed delivery and no instant refunds. Read
            what is proposed and what is not yet live.
          </p>
          <Link
            href="/safety"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md text-[0.84rem] font-bold text-sand underline decoration-clay/60 underline-offset-4 transition-colors hover:decoration-clay focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            Trust &amp; safety approach
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
