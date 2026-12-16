import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Reveal, PageEntrance } from "@/components/ui/reveal";
import { CategoryIcon } from "@/components/listings/category-icon";
import { ListingCard } from "@/components/listings/listing-card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { categories, sampleListings } from "@/data/sample-listings";
import { formatPKR } from "@/lib/format";
import { getCategoryBySlug, getListingsByCategory } from "@/lib/listings";

type CategoryPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Category not found" };

  return {
    title: `${category.name} rentals`,
    description: `${category.description} Browse sample ${category.name.toLowerCase()} listings on BorrowBazar.`,
    alternates: { canonical: `/categories/${category.slug}` },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const listings = getListingsByCategory(category.slug);
  const rates = listings.map((listing) => listing.dailyRatePkr);
  const lowest = rates.length > 0 ? Math.min(...rates) : null;
  const highest = rates.length > 0 ? Math.max(...rates) : null;
  const otherCategories = categories.filter((item) => item.slug !== category.slug);

  return (
    <>
      <PageEntrance className="">
        <section className="relative overflow-hidden border-b border-border bg-surface">
          <div
            className="bg-dot-grid pointer-events-none absolute -top-8 right-0 h-56 w-56 opacity-20 sm:h-72 sm:w-72"
            aria-hidden="true"
          />
          <div className="shell relative py-6 sm:py-10 lg:py-14">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-1.5 text-[0.78rem] text-clay-soft">
                <li>
                  <Link href="/" className="rounded-sm transition-colors hover:text-clay">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="size-3.5" />
                </li>
                <li>
                  <Link href="/rentals" className="rounded-sm transition-colors hover:text-clay">
                    Rentals
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="size-3.5" />
                </li>
                <li aria-current="page" className="font-semibold text-cream">
                  {category.name}
                </li>
              </ol>
            </nav>

            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-12 items-center justify-center rounded-[12px] bg-clay text-cream">
                    <CategoryIcon icon={category.icon} className="size-[1.35rem]" />
                  </span>
                  <p className="eyebrow text-gold-soft">
                    <span className="inline-block size-1.5 rounded-full bg-clay" aria-hidden="true" />
                    Category · sample catalogue
                  </p>
                </div>
                <h1 className="mt-5 font-display text-[2.5rem] leading-[1.04] font-medium text-cream sm:text-[3.2rem] lg:text-[3.75rem]">
                  {category.name}
                </h1>
                <p className="mt-4 text-[1.02rem] leading-relaxed text-clay-soft sm:text-[1.08rem]">
                  {category.description}
                </p>
                <p className="mt-3 text-[0.86rem] leading-relaxed text-clay-soft">
                  Sample items in this category: {category.exampleItems.join(", ")}.
                </p>
              </div>

              <dl className="grid w-full max-w-md grid-cols-3 gap-px overflow-hidden rounded-[16px] border border-border bg-surface shadow-card lg:w-auto lg:min-w-[380px]">
                <div className="bg-surface px-5 py-5">
                  <dt className="text-[0.68rem] font-bold tracking-[0.12em] text-clay-soft uppercase">
                    Sample items
                  </dt>
                  <dd className="mt-1.5 font-display text-[1.7rem] leading-none font-semibold text-cream">
                    {listings.length}
                  </dd>
                </div>
                <div className="bg-surface px-5 py-5 border-l border-border">
                  <dt className="text-[0.68rem] font-bold tracking-[0.12em] text-clay-soft uppercase">
                    From
                  </dt>
                  <dd className="mt-1.5 text-[1rem] leading-tight font-semibold text-sand">
                    {lowest !== null ? `${formatPKR(lowest)}` : "—"}
                    <span className="block text-[0.72rem] font-medium text-clay-soft">per day</span>
                  </dd>
                </div>
                <div className="bg-surface px-5 py-5 border-l border-border">
                  <dt className="text-[0.68rem] font-bold tracking-[0.12em] text-clay-soft uppercase">
                    Up to
                  </dt>
                  <dd className="mt-1.5 text-[1rem] leading-tight font-semibold text-sand">
                    {highest !== null ? `${formatPKR(highest)}` : "—"}
                    <span className="block text-[0.72rem] font-medium text-clay-soft">per day</span>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </PageEntrance>

      <section className="bg-forest py-10 lg:py-14">
        <div className="shell">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Reveal className="">
              <p className="text-[0.92rem] font-bold text-cream">
                {listings.length} sample {listings.length === 1 ? "listing" : "listings"} in{" "}
                {category.name}
              </p>
            </Reveal>
            <Link
              href={`/rentals?category=${category.slug}`}
              className="inline-flex items-center gap-1.5 rounded-md text-[0.86rem] font-bold text-clay underline decoration-clay/60 underline-offset-[5px] transition-colors hover:decoration-clay focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              Filter this category by dates or city
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {listings.length > 0 ? (
              listings.map((listing, index) => (
                <Reveal key={listing.id} delay={index * 80} className="">
                  <ListingCard listing={listing} priority={index < 3} />
                </Reveal>
              ))
            ) : (
              <div className="col-span-full rounded-[20px] border border-dashed border-clay/20 bg-surface px-8 py-16 text-center">
                <h2 className="font-display text-[1.7rem] font-medium text-cream mb-3">
                  Nothing here yet.
                </h2>
                <p className="mx-auto mt-2 max-w-md text-[0.9rem] leading-relaxed text-clay-soft">
                  There are no published sample listings in this category right now. Post a request
                  and describe what you need.
                </p>
                <Link href="/post-request" className={cn(buttonVariants({ variant: "primary" }), "mt-6")}>
                  Post a request
                </Link>
              </div>
            )}
          </div>

          <p className="mt-8 text-[0.78rem] leading-relaxed text-clay-soft">
            All items shown are seeded sample records for the BorrowBazar prototype. Prices are
            illustrative and do not represent offers from real owners.
          </p>
        </div>
      </section>

      <Reveal className="">
        <section className="border-t border-border bg-surface py-12 lg:py-16">
          <div className="shell">
            <h2 className="font-display text-[1.9rem] leading-tight font-medium text-cream mb-8">
              Explore other categories
            </h2>
            <div className="grid gap-4 sm:grid-cols-3 lg:gap-5">
              {otherCategories.map((item) => (
                <Link
                  key={item.slug}
                  href={`/categories/${item.slug}`}
                  className="group flex items-start gap-4 rounded-[20px] border border-border bg-surface p-6 shadow-card transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-clay/30 hover:shadow-card-hover"
                >
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-[12px] bg-forest-soft/[0.15] text-sand transition-colors group-hover:bg-cocoa group-hover:text-cream">
                    <CategoryIcon icon={item.icon} className="size-[1.35rem]" />
                  </span>
                  <span>
                    <span className="block font-display text-[1.35rem] leading-tight font-medium text-cream">
                      {item.name}
                    </span>
                    <span className="mt-2 block text-[0.88rem] leading-relaxed text-clay-soft">
                      {item.description}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
            <p className="mt-6 text-[0.84rem] text-clay-soft">
              {sampleListings.length} sample listings across {categories.length} categories in
              Islamabad and Rawalpindi.
            </p>
          </div>
        </section>
      </Reveal>
    </>
  );
}
