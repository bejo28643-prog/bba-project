import Link from "next/link";
import { ArrowRight, MapPin, Mail, Phone } from "lucide-react";
import { PageEntrance, Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Contact",
  description: "Get in touch with BorrowBazar. Capstone-II prototype preview — no live contact form configured.",
  alternates: { canonical: "/contact" },
};

const contactItems = [
  {
    icon: Mail,
    label: "Email (preview)",
    value: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "Not configured",
    note:
      process.env.NEXT_PUBLIC_CONTACT_EMAIL
        ? "mailto link — no live inbox yet"
        : "Set NEXT_PUBLIC_CONTACT_EMAIL in your environment to enable.",
  },
  {
    icon: MapPin,
    label: "Service area",
    value: "Islamabad & Rawalpindi, Pakistan",
    note: "All sample listings in the prototype are from these two cities.",
  },
  {
    icon: Phone,
    label: "Hours (preview)",
    value: "Prototype: always “open”",
    note: "No live support. Set operating hours in production.",
  },
];

export default function ContactPage() {
  return (
    <section className="bg-forest py-20 sm:py-24 lg:py-28">
      <PageEntrance className="shell">
        <SectionHeading
          eyebrow="Get in touch"
          title={<span className="section-title-underline">Prototype contact page</span>}
          description="BorrowBazar is a Capstone-II prototype. No live contact form or inbox is configured — this page demonstrates the intended user flow."
        />
      </PageEntrance>

      <Reveal staggerChildren={100} className="mt-14 lg:mt-18">
        <section className="grid gap-6 lg:grid-cols-3" aria-labelledby="contact-heading">
          {contactItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-[16px] border border-border bg-surface p-5 sm:p-6 shadow-card hover-lift group"
              >
                <span className="inline-flex size-10 items-center justify-center rounded-[12px] bg-forest-soft/[0.15] text-sand group-hover:bg-cocoa group-hover:text-cream transition-colors">
                  <Icon className="size-[1.15rem]" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-[1.25rem] leading-tight font-medium text-cream group-hover:text-sand transition-colors">
                  {item.label}
                </h3>
                <p className="mt-2.5 text-[0.9rem] leading-relaxed text-sand/80">
                  {item.value}
                </p>
                <p className="mt-2 text-[0.8rem] leading-relaxed text-clay-soft group-hover:text-sand transition-colors">
                  {item.note}
                </p>
              </div>
            );
          })}
        </section>
      </Reveal>

      <Reveal className="mt-14 lg:mt-18">
        <section className="border-t border-border bg-surface py-12 lg:py-16" aria-labelledby="notice-heading">
          <div className="shell">
            <div className="rounded-[16px] border border-dashed border-clay/20 bg-surface p-6 sm:p-8 text-center">
              <p className="font-display text-[1.35rem] leading-tight font-medium text-cream mb-3" id="notice-heading">
                Prototype notice
              </p>
              <p className="text-[0.92rem] leading-relaxed text-clay-soft">
                This contact flow is a prototype gate — no messages are stored or forwarded. If you
                need to reach the Capstone team, use the configured email (if any) or visit the
                rentals page to explore the catalogue.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/rentals" className={cn(buttonVariants({ variant: "primary", size: "md" }))}>
                  Browse sample rentals
                  <ArrowRight aria-hidden="true" />
                </Link>
                <Link href="/faq" className={cn(buttonVariants({ variant: "outlineLight", size: "md" }))}>
                  Read FAQs
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </section>
  );
}
