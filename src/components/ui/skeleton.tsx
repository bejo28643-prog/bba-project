import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("animate-pulse rounded-md", "bg-[color-mix(in_srgb,var(--color-clay)_50%,var(--color-forest-deep))]", className)}
    />
  );
}
