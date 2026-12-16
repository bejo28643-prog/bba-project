import { Skeleton } from "@/components/ui/skeleton";

export default function RentalsLoading() {
  return (
    <>
      <section className="border-b border-border bg-surface">
        <div className="shell py-12 sm:py-16 lg:py-20">
          <div className="h-3 w-32 animate-pulse rounded-full bg-clay" />
          <div className="mt-5 h-12 w-full max-w-xl animate-pulse rounded-[12px] bg-clay sm:h-14" />
          <div className="mt-5 h-4 w-full max-w-2xl animate-pulse rounded-full bg-clay/80" />
          <div className="mt-2.5 h-4 w-2/3 max-w-xl animate-pulse rounded-full bg-clay/80" />
        </div>
      </section>

      <div className="shell grid gap-8 py-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:py-12" aria-busy="true" aria-label="Loading rentals">
        <div className="hidden lg:block">
          <div className="rounded-[14px] border border-border bg-surface p-5 shadow-card">
            <div className="h-6 w-24 animate-pulse rounded-full bg-clay" />
            <div className="mt-6 space-y-5">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index}>
                  <Skeleton className="h-3 w-20" />
                  <Skeleton className="mt-2 h-11 w-full" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between gap-4">
            <div>
              <Skeleton className="h-4 w-56" />
              <Skeleton className="mt-2 h-3 w-40" />
            </div>
            <Skeleton className="h-10 w-40" />
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="overflow-hidden rounded-[14px] border border-border bg-surface shadow-card">
                <Skeleton className="aspect-[4/3] w-full rounded-none" />
                <div className="p-5">
                  <Skeleton className="h-3 w-24" />
                  <Skeleton className="mt-3 h-6 w-4/5" />
                  <Skeleton className="mt-3 h-3 w-1/2" />
                  <div className="mt-5 flex items-center justify-between border-t border-border/80 pt-4">
                    <Skeleton className="h-6 w-24" />
                    <Skeleton className="h-3 w-16" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
