import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] font-sans font-semibold transition-[background-color,border-color,color,transform,box-shadow] duration-200 ease-out select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:pointer-events-none disabled:opacity-55 active:translate-y-[1px] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-clay text-cream hover:bg-cocoa hover:shadow-[0_0_0_1px_rgba(246,241,231,0.15)] shadow-[0_0_0_1px_rgba(107,74,50,0.20)]",
        secondary:
          "border border-border/30 bg-transparent text-sand hover:border-border hover:bg-forest-soft/[0.10] hover:shadow-[0_0_0_1px_rgba(107,74,50,0.10)] shadow-[0_0_0_1px_rgba(107,74,50,0.08)]",
        light:
          "bg-surface text-cream hover:bg-surface-soft hover:text-sand shadow-[0_0_0_1px_rgba(107,74,50,0.10)]",
        outlineLight:
          "border border-border/35 bg-transparent text-sand hover:border-border/70 hover:bg-surface/10",
        ghost:
          "bg-transparent text-sand hover:border-border/70 hover:bg-forest-soft/[0.10]",
        link:
          "h-auto rounded-sm bg-transparent p-0 text-sand underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-[0.82rem] [&_svg]:size-4",
        md: "h-11 px-5 text-sm [&_svg]:size-[1.05rem]",
        lg: "h-12 px-6 text-[0.95rem] [&_svg]:size-[1.1rem]",
        icon: "size-10 p-0 [&_svg]:size-[1.1rem]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
