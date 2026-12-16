"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { ArrowDownWideNarrow } from "lucide-react";
import { LISTING_SORTS, type ListingSort } from "@/types/marketplace";

const sortLabels: Record<ListingSort, string> = {
  relevance: "Relevance",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  newest: "Newest first",
};

export function SortSelect({ value }: { value: ListingSort }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  function handleChange(nextSort: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (nextSort === "relevance") {
      params.delete("sort");
    } else {
      params.set("sort", nextSort);
    }
    params.delete("page");
    const query = params.toString();
    startTransition(() => {
      router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
    });
  }

  return (
    <div className="flex items-center gap-2">
      <ArrowDownWideNarrow className="hidden size-4 text-clay sm:block" aria-hidden="true" />
      <label htmlFor="sort-listings" className="hidden text-[0.8rem] font-semibold whitespace-nowrap text-sand md:block">
        Sort by
      </label>
      <select
        id="sort-listings"
        value={value}
        onChange={(event) => handleChange(event.target.value)}
        aria-busy={isPending}
        className="field-control field-select h-10 w-[10.5rem] py-0 text-[0.82rem] font-semibold sm:w-[11.5rem] sm:text-[0.84rem]"
      >
        {LISTING_SORTS.map((sort) => (
          <option key={sort} value={sort}>
            {sortLabels[sort]}
          </option>
        ))}
      </select>
    </div>
  );
}

export function SortSelectFallback() {
  return (
    <div className="flex items-center gap-2" aria-hidden="true">
      <div className="h-10 w-[11.5rem] animate-pulse rounded-[10px] border border-border bg-surface" />
    </div>
  );
}
