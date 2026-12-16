import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export const badgeVariants = cva(
  "inline-flex w-fit items-center gap-1.5 rounded-full font-sans font-bold leading-none tracking-[0.02em] whitespace-nowrap",
  {
    variants: {
      variant: {
        neutral: "bg-surface/70 text-cream border border-border/40",
        forest: "bg-clay text-cream",
        forestSoft: "bg-forest-soft/[0.15] text-sand border border-border/30",
        outline: "border border-clay/20 bg-transparent text-clay",
        outlineLight: "border border-border/30 bg-transparent text-sand/90",
        gold: "border border-gold/35 bg-gold/10 text-sand",
        goldSoft: "bg-gold/08 text-sand border border-gold/20",
        white: "bg-surface text-cream shadow-sm border border-border/60",
        sample: "bg-forest/90 text-cream backdrop-blur-[2px]",
      },
      size: {
        sm: "px-2.5 py-1 text-[0.66rem] uppercase tracking-[0.12em]",
        md: "px-3 py-1.5 text-[0.72rem]",
      },
    },
    defaultVariants: {
      variant: "neutral",
      size: "sm",
    },
  },
);

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, size }), className)} {...props} />;
}
