import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal, PageEntrance } from "@/components/ui/reveal";
import { CategoryGrid } from "@/components/home/category-grid";
import { CtaBand } from "@/components/home/cta-band";
import { HeroSearch } from "@/components/home/hero-search";
import { HomeHero } from "@/components/home/hero";
import { StepsSection } from "@/components/home/steps-section";
import { TrustSection } from "@/components/home/trust-section";
import { ValueSection } from "@/components/home/value-section";
import { ListingCard } from "@/components/listings/listing-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { getFeaturedListings, sampleListings } from "@/lib/listings";

export default function HomePage() {
  const featured = getFeaturedListings();

  return (
    <>
      <PageEntrance className="">
        <HomeHero />
      </PageEntrance>

      <div className="relative z-10 -mt-16 pb-4 sm:-mt-20">
        <div className="shell">
          <Reveal className="">
            <HeroSearch />
          </Reveal>
        </div>
      </div>

      <Reveal delay={80} className="">
        <CategoryGrid />
      </Reveal>

      <section className="border-y border-border bg-surface py-16 sm:py-20 lg:py-24" aria-labelledby="featured-heading">
        <div className="shell">
          <SectionHeading
            eyebrow="Sample catalogue"
            title={<span id="featured-heading">A few things you could borrow this week.</span>}
            description="Seeded demo listings so you can explore the BorrowBazar journey end to end. Photos, names, condition notes and prices are illustrative sample data."
            action={
              <Link
                href="/rentals"
                className="inline-flex items-center gap-1.5 rounded-md text-[0.88rem] font-bold text-clay underline decoration-clay/60 underline-offset-[5px] transition-colors hover:decoration-clay focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                View all {sampleListings.length} sample rentals
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {featured.map((listing, index) => (
              <Reveal key={listing.id} delay={index * 90} className="">
                <ListingCard listing={listing} priority={index < 2} />
              </Reveal>
            ))}
          </div>

          <p className="mt-6 text-[0.78rem] leading-relaxed text-clay-soft">
            <span className="font-bold text-sand">Note:</span> BorrowBazar does not have live
            listings, ratings or customer reviews yet. Every item here is a sample record created
            for the Capstone-II prototype.
          </p>
        </div>
      </section>

      <Reveal delay={160} className="">
        <StepsSection />
      </Reveal>

      <Reveal delay={240} className="">
        <ValueSection />
      </Reveal>

      <Reveal delay={320} className="">
        <TrustSection />
      </Reveal>

      <Reveal delay={400} className="">
        <CtaBand />
      </Reveal>
    </>
  );
}
