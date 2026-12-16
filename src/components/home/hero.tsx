import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatPKR } from "@/lib/format";
import { getListingBySlug } from "@/lib/listings";

export function HomeHero() {
  const table = getListingBySlug("folding-utility-table-4-seater")!;
  const drill = getListingBySlug("cordless-drill-12v-with-charger")!;
  const iron = getListingBySlug("steam-iron-2000w")!;

  return (
    <section className="relative overflow-hidden bg-forest">
      <div
        className="pointer-events-none absolute -top-32 right-[-10rem] size-[40rem] rounded-full bg-forest-soft/[0.25] sm:right-[-6rem] lg:size-[48rem]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-20 left-[-8rem] size-64 rounded-full border border-gold/20 sm:left-[-4rem] sm:size-80"
        aria-hidden="true"
      />

      <div className="shell relative grid items-center gap-10 pt-8 pb-24 sm:pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pt-16 lg:pb-32">
        <div className="relative z-10 max-w-[38rem]">
          <p className="eyebrow text-gold-soft">
            <span className="inline-block size-1.5 rounded-full bg-clay" aria-hidden="true" />
            Local rental marketplace · Islamabad &amp; Rawalpindi
          </p>

          <h1 className="mt-6 font-display text-[3rem] leading-[0.96] font-medium tracking-[-0.03em] text-cream sm:text-[4rem] lg:text-[4.75rem]">
            Why buy when you can{" "}
            <em className="relative inline-block font-medium text-gold italic">
              borrow?
              <svg
                className="absolute -bottom-1 left-0 h-2 w-full text-gold/60"
                viewBox="0 0 220 12"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M3 8.5C46 3.5 130 2 217 6.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </em>
          </h1>

          <p className="mt-8 max-w-[34rem] text-[1.08rem] leading-relaxed font-medium text-sand sm:text-[1.16rem]">
            Find what you need. Rent from people nearby. Earn from things you own.
          </p>
          <p className="mt-4 max-w-[34rem] text-[0.97rem] leading-relaxed text-clay-soft">
            Everyday tools, clothing care and gathering essentials for the time you need them —
            without buying things you will only use once.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href="/rentals" className={cn(buttonVariants({ variant: "primary", size: "lg" }))}>
              Explore rentals
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="/list-your-item" className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}>
              List your item
            </Link>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-2.5">
            {[
              "Refundable deposit (proposed)",
              "Condition records",
              "Issue reporting",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-[0.8rem] font-semibold text-sand">
                <span className="inline-flex size-4 items-center justify-center rounded-full bg-clay text-cream">
                  <Check className="size-2.5" strokeWidth={3} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
          <div
            className="pointer-events-none absolute -top-4 -right-4 bottom-8 left-10 hidden rounded-[24px] border border-gold/40 sm:block"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-4">
            <figure className="relative col-span-2 h-[280px] overflow-hidden rounded-[20px] bg-surface shadow-card sm:col-span-3 sm:row-span-2 sm:h-[432px]">
              <Image
                src={table.images[0].src}
                alt={table.images[0].alt}
                fill
                priority
                sizes="(min-width: 1024px) 330px, (min-width: 640px) 55vw, 90vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/20 to-transparent"
                aria-hidden="true"
              />
              <Badge variant="sample" className="absolute top-4 left-4">
                Sample listing
              </Badge>
              <figcaption className="absolute inset-x-0 bottom-0 p-4 text-cream sm:p-6">
                <p className="text-[0.68rem] font-bold tracking-[0.14em] text-clay uppercase">
                  {table.categoryName}
                </p>
                <p className="mt-1 font-display text-[1.35rem] leading-tight font-medium sm:text-[1.6rem]">
                  {table.title}
                </p>
                <p className="mt-2 text-[0.8rem] font-medium text-sand/85">
                  {formatPKR(table.dailyRatePkr)} / day · {table.area}
                </p>
              </figcaption>
            </figure>

            <figure className="relative h-[132px] overflow-hidden rounded-[18px] bg-surface shadow-card sm:col-span-2 sm:h-[207px]">
              <Image
                src={drill.images[0].src}
                alt={drill.images[0].alt}
                fill
                priority
                sizes="(min-width: 1024px) 220px, (min-width: 640px) 35vw, 45vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/10 to-transparent"
                aria-hidden="true"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-3 text-cream sm:p-4">
                <p className="font-display text-[1rem] leading-tight font-medium sm:text-[1.15rem]">
                  {drill.title}
                </p>
                <p className="mt-1 text-[0.72rem] font-medium text-sand/85 sm:text-[0.78rem]">
                  {formatPKR(drill.dailyRatePkr)} / day
                </p>
              </figcaption>
            </figure>

            <figure className="relative h-[132px] overflow-hidden rounded-[18px] bg-surface shadow-card sm:col-span-2 sm:h-[207px]">
              <Image
                src={iron.images[0].src}
                alt={iron.images[0].alt}
                fill
                sizes="(min-width: 1024px) 220px, (min-width: 640px) 35vw, 45vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/10 to-transparent"
                aria-hidden="true"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-3 text-cream sm:p-4">
                <p className="font-display text-[1rem] leading-tight font-medium sm:text-[1.15rem]">
                  {iron.title}
                </p>
                <p className="mt-1 text-[0.72rem] font-medium text-sand/85 sm:text-[0.78rem]">
                  {formatPKR(iron.dailyRatePkr)} / day
                </p>
              </figcaption>
            </figure>
          </div>

          <div className="absolute -bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2.5 rounded-[14px] border border-border bg-surface px-4 py-3 shadow-card sm:left-auto sm:right-6 sm:translate-x-0">
            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-forest-soft/[0.25] text-sand">
              <ShieldCheck className="size-4" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block text-[0.78rem] font-bold text-sand">Sample catalogue</span>
              <span className="block text-[0.7rem] font-medium whitespace-nowrap text-clay-soft">
                Demo items, not live listings
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
