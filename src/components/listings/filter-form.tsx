import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/form";
import { categories } from "@/data/sample-listings";
import { todayIso } from "@/lib/format";
import { CITIES, CONDITIONS, type ListingFilters } from "@/types/marketplace";

export function FilterForm({
  filters,
  idPrefix,
}: {
  filters: ListingFilters;
  idPrefix: string;
}) {
  const id = (name: string) => `${idPrefix}-${name}`;
  const today = todayIso();
  const dateFrom = filters.from ?? "";
  const dateTo = filters.to ?? "";

  return (
    <form action="/rentals" method="get" className="space-y-5">
      {filters.sort && filters.sort !== "relevance" ? (
        <input type="hidden" name="sort" value={filters.sort} />
      ) : null}

      <div>
        <Label htmlFor={id("q")}>Keyword</Label>
        <Input
          id={id("q")}
          name="q"
          type="search"
          maxLength={80}
          defaultValue={filters.q ?? ""}
          placeholder="e.g. drill, steamer, chairs"
        />
      </div>

      <div>
        <Label htmlFor={id("category")}>Category</Label>
        <Select id={id("category")} name="category" defaultValue={filters.category ?? ""}>
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.name}
            </option>
          ))}
        </Select>
      </div>

      <div>
        <Label htmlFor={id("city")}>City</Label>
        <Select id={id("city")} name="city" defaultValue={filters.city ?? ""}>
          <option value="">Islamabad &amp; Rawalpindi</option>
          {CITIES.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </Select>
      </div>

      <fieldset>
        <legend className="field-label">Daily rental price (PKR)</legend>
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label htmlFor={id("minPrice")} className="mb-1 block text-[0.72rem] font-semibold text-muted">
              Minimum
            </label>
            <Input
              id={id("minPrice")}
              name="minPrice"
              type="number"
              inputMode="numeric"
              min={0}
              step={50}
              placeholder="0"
              defaultValue={filters.minPricePkr ?? ""}
            />
          </div>
          <div>
            <label htmlFor={id("maxPrice")} className="mb-1 block text-[0.72rem] font-semibold text-muted">
              Maximum
            </label>
            <Input
              id={id("maxPrice")}
              name="maxPrice"
              type="number"
              inputMode="numeric"
              min={0}
              step={50}
              placeholder="Any"
              defaultValue={filters.maxPricePkr ?? ""}
            />
          </div>
        </div>
        <p className="mt-1.5 text-[0.74rem] leading-relaxed text-muted">
          Compared with each listing&apos;s daily rental rate.
        </p>
      </fieldset>

      <div>
        <Label htmlFor={id("condition")}>Condition</Label>
        <Select id={id("condition")} name="condition" defaultValue={filters.condition ?? ""}>
          <option value="">Any condition</option>
          {CONDITIONS.map((condition) => (
            <option key={condition} value={condition}>
              {condition}
            </option>
          ))}
        </Select>
      </div>

      <fieldset>
        <legend className="field-label">
          Availability <span className="font-medium text-muted">(optional)</span>
        </legend>
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label htmlFor={id("from")} className="mb-1 block text-[0.72rem] font-semibold text-muted">
              From
            </label>
            <Input id={id("from")} name="from" type="date" min={today} defaultValue={dateFrom} />
          </div>
          <div>
            <label htmlFor={id("to")} className="mb-1 block text-[0.72rem] font-semibold text-muted">
              To
            </label>
            <Input id={id("to")} name="to" type="date" min={today} defaultValue={dateTo} />
          </div>
        </div>
        <p className="mt-1.5 text-[0.74rem] leading-relaxed text-muted">
          Checked against the sample availability calendar. Dates must be provided together to
          filter; a single date is treated as one day.
        </p>
      </fieldset>

      <label
        htmlFor={id("delivery")}
        className="flex cursor-pointer items-start gap-2.5 rounded-[10px] border border-border bg-surface px-3.5 py-3"
      >
        <input
          id={id("delivery")}
          name="delivery"
          type="checkbox"
          value="1"
          defaultChecked={!!filters.deliveryOnly}
          className="mt-0.5 size-4 shrink-0 accent-[#B08A5B]"
        />
        <span>
          <span className="block text-[0.84rem] font-bold text-sand">Delivery available</span>
          <span className="mt-0.5 block text-[0.74rem] leading-relaxed text-clay-soft">
            Only listings that offer delivery at a separate charge.
          </span>
        </span>
      </label>

      <div className="space-y-2.5 border-t border-border pt-4">
        <Button type="submit" className="w-full">
          Apply filters
        </Button>
        <Link
          href="/rentals"
          className="flex items-center justify-center gap-1.5 rounded-md py-2 text-[0.82rem] font-bold text-sand/85 transition-colors hover:text-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          Clear all filters
        </Link>
      </div>
    </form>
  );
}
