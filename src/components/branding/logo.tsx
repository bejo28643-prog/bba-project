import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function LogoMark({
  className,
}: {
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center justify-center size-9 sm:size-10 shrink-0", className)}>
      <Image
        src="/logo.png"
        alt="BorrowBazar logo"
        width={40}
        height={40}
        className="size-8 sm:size-9 rounded-[9px] object-cover"
        priority
      />
    </span>
  );
}

export function Logo({
  className,
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href="/"
      aria-label="BorrowBazar — home"
      onClick={onNavigate}
      className={cn(
        "inline-flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold",
        className,
      )}
    >
      <LogoMark />
      <span className="font-display text-[1.55rem] leading-none font-semibold tracking-[-0.035em] sm:text-[1.7rem] text-cream">
        BorrowBazar
      </span>
    </Link>
  );
}
