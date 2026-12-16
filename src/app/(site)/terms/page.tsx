import Link from "next/link";
import { PageEntrance, Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Terms of Use",
  description: "BorrowBazar terms of use — prototype draft for Capstone-II.",
  alternates: { canonical: "/terms" },
};

const sections = [
  {
    title: "Acceptance",
    text: "By accessing or using BorrowBazar, you agree to these Terms of Use, our Privacy Policy and all applicable laws and regulations. If you disagree with any part of these terms, you may not use this site.",
  },
  {
    title: "User conduct",
    text: "Users may not post inaccurate or misleading listings, harass other users, or attempt to bypass the platform&apos;s booking and payment systems. All sample data in this prototype is clearly labelled.",
  },
  {
    title: "Intellectual property",
    text: "All content and design on BorrowBazar is the property of the Capstone team unless otherwise noted. Sample listings and logos are for prototype demonstration only.",
  },
  {
    title: "Limitation of liability",
    text: "BorrowBazar is a prototype. No live transactions, deposits or deliveries are processed. The platform is provided &ldquo;as is&rdquo; without warranties of any kind. Users interact at their own risk.",
  },
];

export default function TermsPage() {
  return (
    <section className="bg-forest py-20 sm:py-24 lg:py-28">
      <PageEntrance className="shell">
        <SectionHeading
          eyebrow="Terms of use"
          title={<span className="section-title-underline">Prototype draft — Capstone-II</span>}
          description="These terms describe the intended use of BorrowBazar. They are a prototype draft and do not constitute legal advice or an offer of service."
        />
      </PageEntrance>

      <Reveal staggerChildren={100} className="mt-14 lg:mt-18">
        <section className="grid gap-5 lg:grid-cols-2" aria-labelledby="terms-heading">
          {sections.map((section) => (
            <div
              key={section.title}
              className="rounded-[16px] border border-border bg-surface p-5 sm:p-6 shadow-card hover-lift group"
            >
              <h3 className="font-display text-[1.3rem] leading-tight font-medium text-cream group-hover:text-sand transition-colors" id={section.title.toLowerCase().replace(/\s+/g, "-")}>
                {section.title}
              </h3>
              <p className="mt-3 text-[0.92rem] leading-relaxed text-sand/85 group-hover:text-sand transition-colors">
                {section.text}
              </p>
            </div>
          ))}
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
                These terms are a prototype draft for the Capstone-II project. They do not constitute legal advice or an offer of service.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/rentals" className={cn(buttonVariants({ variant: "primary", size: "md" }))}>
                  Back to rentals
                </Link>
                <Link href="/privacy" className={cn(buttonVariants({ variant: "outlineLight", size: "md" }))}>
                  Privacy policy
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </section>
  );
}
