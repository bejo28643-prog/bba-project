import Link from "next/link";
import { PageEntrance, Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Privacy Policy",
  description: "BorrowBazar privacy policy — prototype draft for Capstone-II.",
  alternates: { canonical: "/privacy" },
};

const sections = [
  {
    title: "Information we collect",
    text: "BorrowBazar does not collect personal data in this prototype. Sample listings use seeded data only. In a live environment, user profiles would contain display names, locations and optional bio text — never exact home addresses or payment details on public view.",
  },
  {
    title: "How we use information",
    text: "Information is used solely to render the prototype interface and demonstrate intended user flows. No analytics, advertising or third‑party sharing occurs in this prototype.",
  },
  {
    title: "Data retention",
    text: "As this is a prototype, no data is persisted beyond the current session. Any live data handling would follow applicable privacy laws and user consent.",
  },
  {
    title: "Your rights",
    text: "In a live service, users could request access, correction or deletion of their personal data. This prototype does not process personal data, so no such mechanisms are exposed.",
  },
];

export default function PrivacyPage() {
  return (
    <section className="bg-forest py-20 sm:py-24 lg:py-28">
      <PageEntrance className="shell">
        <SectionHeading
          eyebrow="Privacy policy"
          title={<span className="section-title-underline">Prototype draft — Capstone-II</span>}
          description="This privacy policy describes how BorrowBazar would handle information in a live service. It is a prototype draft and does not constitute legal advice or a commercial commitment."
        />
      </PageEntrance>

      <Reveal staggerChildren={100} className="mt-14 lg:mt-18">
        <section className="grid gap-5 lg:grid-cols-2" aria-labelledby="privacy-heading">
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
                This privacy policy is a prototype draft for the Capstone-II project. It does not constitute legal advice or a commercial commitment.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/rentals" className={cn(buttonVariants({ variant: "primary", size: "md" }))}>
                  Back to rentals
                </Link>
                <Link href="/terms" className={cn(buttonVariants({ variant: "outlineLight", size: "md" }))}>
                  Terms of use
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </section>
  );
}
