import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  action,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  action?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        align === "center" && "md:flex-col md:items-center md:text-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow ? (
          <p className={cn("eyebrow mb-4", "text-gold-soft")}>
            <span className="inline-block size-1.5 rounded-full bg-gold" aria-hidden="true" />
            {eyebrow}
          </p>
        ) : null}
        <h2
          className={cn(
            "font-display text-[2rem] leading-[1.08] font-medium sm:text-[2.35rem] lg:text-[2.65rem]",
            "text-cream",
          )}
        >
          {title}
        </h2>
        {description ? (
          <p className={cn("mt-4 text-[0.98rem] leading-relaxed", "text-cream/80")}>
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
