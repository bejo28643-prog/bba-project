"use client";

import { useRef } from "react";
import { SlidersHorizontal, X } from "lucide-react";

export function MobileFilters({ activeCount, children }: { activeCount: number; children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-haspopup="dialog"
        className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-clay/25 px-3.5 text-[0.84rem] font-bold text-clay transition-colors hover:bg-forest-soft/[0.10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <SlidersHorizontal className="size-4" aria-hidden="true" />
        Filters
        {activeCount > 0 ? (
          <span className="inline-flex size-5 items-center justify-center rounded-full bg-clay text-[0.68rem] font-bold text-cream">
            {activeCount}
          </span>
        ) : null}
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Filter rentals"
        className="bb-drawer bb-drawer-left inset-0 h-dvh w-screen"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        <div className="bb-drawer-panel fixed inset-y-0 left-0 flex h-dvh w-[min(22rem,92vw)] flex-col bg-surface shadow-2xl">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <h2 className="font-display text-[1.35rem] font-medium text-cream">Filter rentals</h2>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close filters"
              className="inline-flex size-9 items-center justify-center rounded-[10px] border border-clay/15 text-clay transition-colors hover:bg-forest-soft/[0.10]"
            >
              <X className="size-4.5" aria-hidden="true" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-5">{children}</div>
        </div>
      </dialog>
    </div>
  );
}
