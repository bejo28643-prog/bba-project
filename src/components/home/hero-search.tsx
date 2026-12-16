import Link from "next/link";
import { Search } from "lucide-react";
import { Input, Label, Select } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { categories, sampleListings } from "@/data/sample-listings";
import { todayIso } from "@/lib/format";

export function HeroSearch() {
  const today = todayIso();

  return (
    <section aria-label="Search rental listings">
      <form
        action="/rentals"
        method="get"
        className="rounded-[20px] border border-border bg-surface p-5 shadow-card sm:p-6"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_0.9fr_0.9fr_auto] lg:items-end lg:gap-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Label htmlFor="hero-q">What do you need?</Label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-text-muted"
                aria-hidden="true"
              />
              <Input
                id="hero-q"
                name="q"
                type="search"
                maxLength={80}
                placeholder="Drill, steamer, picnic set…"
                className="h-11 pl-10"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="hero-category">Category</Label>
            <Select id="hero-category" name="category" defaultValue="" className="h-11">
              <option value="">All categories</option>
              {categories.map((category) => (
                <option key={category.slug} value={category.slug}>
                  {category.name}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <Label htmlFor="hero-city">Location</Label>
            <Select id="hero-city" name="city" defaultValue="" className="h-11">
              <option value="">Islamabad &amp; Rawalpindi</option>
              <option value="Islamabad">Islamabad</option>
              <option value="Rawalpindi">Rawalpindi</option>
            </Select>
          </div>

          <div>
            <Label htmlFor="hero-from">
              From <span className="font-medium text-muted">(optional)</span>
            </Label>
            <Input id="hero-from" name="from" type="date" min={today} className="h-11" />
          </div>

          <div>
            <Label htmlFor="hero-to">
              To <span className="font-medium text-muted">(optional)</span>
            </Label>
            <Input id="hero-to" name="to" type="date" min={today} className="h-11" />
          </div>

          <Button type="submit" size="md" className="h-11 px-6 sm:col-span-2 lg:col-span-1">
            <Search aria-hidden="true" />
            Search
          </Button>
        </div>

        <div className="mt-4 flex flex-col gap-1.5 border-t border-border-soft pt-3.5 text-[0.78rem] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            Searching {sampleListings.length} sample listings. Dates are optional — use them to
            check sample availability.
          </p>
          <Link
            href="/post-request"
            className="link-underline w-fit rounded-sm font-bold text-clay focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            Can&apos;t find it? Post a request
          </Link>
        </div>
      </form>
    </section>
  );
}
