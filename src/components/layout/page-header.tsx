import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden border-b border-border bg-surface", className)}>
      <div
        className="bg-dot-grid pointer-events-none absolute -top-8 right-0 h-56 w-56 opacity-40 sm:h-72 sm:w-72"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -bottom-32 size-[22rem] rounded-full border border-clay/20 sm:size-[28rem]"
        aria-hidden="true"
      />
      <div
        className={cn(
          "shell relative py-10 sm:py-14 lg:py-16",
          align === "center" && "flex flex-col items-center text-center",
        )}
      >
        <div className={cn("max-w-3xl", align === "center" && "mx-auto")}>
          <p className="eyebrow text-gold-soft">
            <span className="inline-block size-1.5 rounded-full bg-clay" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="mt-4 font-display text-[2.5rem] leading-[1.04] font-medium text-cream sm:text-[3.2rem] lg:text-[3.75rem]">
            {title}
          </h1>
          {description ? (
            <p className="mt-5 max-w-2xl text-[1.02rem] leading-relaxed text-sand/85 sm:text-[1.08rem]">
              {description}
            </p>
          ) : null}
        </div>
        {children ? <div className={cn("mt-7", align === "center" && "flex justify-center")}>{children}</div> : null}
      </div>
    </section>
  );
}
