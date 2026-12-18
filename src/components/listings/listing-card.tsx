import Image from "next/image";
import Link from "next/link";
import { Check, Heart, MapPin, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatPKR } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Listing } from "@/types/marketplace";

export function ListingCard({
  listing,
  priority = false,
  className,
  availability,
}: {
  listing: Listing;
  priority?: boolean;
  className?: string;
  /** Only pass this when availability was actually evaluated for chosen dates. */
  availability?: { available: boolean };
}) {
  const href = `/rentals/${listing.slug}`;
  const signInHref = `/login?next=${encodeURIComponent(href)}`;
  const image = listing.images[0] ?? { src: "/images/products/placeholder.jpg", alt: `Photo of ${listing.title}` };

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden surface-card transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:shadow-card-hover",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-forest-soft/[0.10]">
        <Link
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          className="block h-full w-full relative"
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority={priority}
            sizes="(min-width: 1280px) 300px, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-3">
          <Badge variant="sample">Sample</Badge>
          <Link
            href={signInHref}
            aria-label={`Sign in to save ${listing.title} to favourites`}
            title="Sign in to save"
            className="pointer-events-auto inline-flex size-9 items-center justify-center rounded-full bg-clay text-cream shadow-sm transition-colors hover:bg-cocoa hover:text-cream"
          >
            <Heart className="size-[1.05rem]" aria-hidden="true" />
          </Link>
        </div>

        {availability ? (
          <div className="absolute inset-x-3 bottom-3">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.72rem] font-bold shadow-sm",
                availability.available ? "bg-clay text-cream" : "bg-cocoa text-cream",
              )}
            >
              {availability.available ? (
                <Check className="size-3.5" aria-hidden="true" />
              ) : (
                <X className="size-3.5" aria-hidden="true" />
              )}
              {availability.available ? "Free for your dates" : "Booked for your dates"}
            </span>
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[0.7rem] font-bold tracking-[0.12em] text-gold-soft uppercase">
            {listing.categoryName}
          </span>
          <span className="text-[0.76rem] font-semibold text-clay-soft">{listing.condition}</span>
        </div>

        <h3 className="mt-2 font-display text-[1.22rem] leading-[1.22] font-medium text-cream">
          <Link href={href} className="transition-colors hover:text-gold">
            {listing.title}
          </Link>
        </h3>

        <p className="mt-2 flex items-center gap-1.5 text-[0.82rem] text-clay-soft">
          <MapPin className="size-3.5 shrink-0 text-clay" aria-hidden="true" />
          {listing.area}, {listing.city}
        </p>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-border pt-4">
          <p className="leading-none">
            <span className="font-display text-[1.4rem] font-semibold text-cream">
              {formatPKR(listing.dailyRatePkr)}
            </span>
            <span className="ml-1 text-[0.8rem] font-medium text-sand/80">/ day</span>
          </p>
          <Link
            href={href}
            className="link-underline rounded-sm text-[0.82rem] font-bold text-clay-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}
