import Link from "next/link";
import { MapPin } from "lucide-react";
import { PageEntrance } from "@/components/ui/reveal";
import { Logo } from "@/components/branding/logo";
import { footerNav, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-forest text-cream">
      <div className="bg-rule-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <PageEntrance className="">
        <div className="shell relative py-14 lg:py-16">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_1.6fr] lg:gap-16">
            <div className="max-w-md">
              <Logo />
              <p className="mt-5 font-display text-[1.45rem] leading-snug text-cream">
                {siteConfig.tagline}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-sand/85">
                A smarter way to access useful products for a short time and help underused
                belongings earn locally.
              </p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-border px-3.5 py-1.5 text-[0.76rem] font-semibold text-clay-soft">
                <MapPin className="size-3.5 text-clay" aria-hidden="true" />
                {siteConfig.serviceAreaLabel}, Pakistan
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              {footerNav.map((group) => (
                <div key={group.title}>
                  <h3 className="font-sans text-[0.72rem] font-bold tracking-[0.16em] text-gold-soft uppercase">
                    {group.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="rounded-sm text-[0.88rem] text-clay-soft transition-colors hover:text-clay focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 rounded-[14px] border border-border/30 bg-forest-soft/[0.15] px-4 py-4 text-[0.8rem] leading-relaxed text-clay-soft/85 sm:px-5">
            <span className="font-semibold text-sand">Prototype notice: </span>
            BorrowBazar is a Capstone-II website prototype, not a commercially launched service.
            Payments, deposit holding, identity verification and live delivery tracking are not
            integrated. Sample listings and demo records are labelled throughout the site.
          </div>

          <div className="mt-6 flex flex-col gap-2 text-[0.76rem] text-clay-soft/70 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 BorrowBazar. Proposed legal structure: Private Limited Company (registration not claimed).</p>
            <p>Prices shown in Pakistani Rupees (PKR).</p>
          </div>
        </div>
      </PageEntrance>
    </footer>
  );
}
