"use client";

import { ShieldCheck } from "lucide-react";
import { formatPKR } from "@/lib/format";
import { cn } from "@/lib/utils";

interface DepositStatusProps {
  status: "held" | "refunded" | "partially-deducted" | "fully-deducted" | "none";
  amountPkr?: number;
  deductionPkr?: number;
}

/**
 * Deposit status indicator — shows whether a deposit is held, refunded, or
 * partially/fully deducted. Demo-labelled until Supabase backend is connected.
 */
export function DepositStatus({
  status,
  amountPkr,
  deductionPkr,
}: DepositStatusProps) {
  const configs: Record<string, { label: string; subLabel: string; color: string; bg: string }> = {
    held: {
      label: "Deposit held",
      subLabel: `Refundable deposit of ${formatPKR(amountPkr ?? 0)} is held separately`,
      color: "text-gold",
      bg: "bg-gold/10",
    },
    refunded: {
      label: "Deposit refunded",
      subLabel: `Full deposit of ${formatPKR(amountPkr ?? 0)} returned after check-in`,
      color: "text-clay-soft/70",
      bg: "bg-clay-soft/[0.08]",
    },
    "partially-deducted": {
      label: "Deposit partially deducted",
      subLabel: `${formatPKR(deductionPkr ?? 0)} deducted · ${formatPKR((amountPkr ?? 0) - (deductionPkr ?? 0))} refunded`,
      color: "text-clay-soft",
      bg: "bg-clay-soft/[0.10]",
    },
    "fully-deducted": {
      label: "Deposit fully deducted",
      subLabel: `Full deposit of ${formatPKR(amountPkr ?? 0)} deducted per verified review`,
      color: "text-muted-soft",
      bg: "bg-muted-soft/[0.08]",
    },
    none: {
      label: "No deposit",
      subLabel: "No deposit required for this booking",
      color: "text-muted-soft",
      bg: "bg-muted-soft/[0.08]",
    },
  };

  const config = configs[status];

  return (
    <div className={cn(
      "rounded-[12px] border border-border/30 p-4 sm:p-5",
      config.bg,
    )}>
      <div className="flex items-center justify-between mb-2">
        <span className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.72rem] font-bold uppercase",
          config.color,
        )}>
          <span className="size-1.5 rounded-full bg-current opacity-60" aria-hidden="true" />
          {config.label}
        </span>
        <ShieldCheck className="size-4 text-clay-soft/60" aria-hidden="true" />
      </div>
      <p className="text-[0.82rem] text-clay-soft/85">{config.subLabel}</p>

      {status === "held" && (
        <div className="mt-3 pt-3 border-t border-border/30">
          <p className="text-[0.74rem] leading-relaxed text-clay-soft/70">
            The deposit is held separately from the rental fee. It will be
            returned after the item is checked back in, minus any verified
            deduction from an issue review.
          </p>
        </div>
      )}
    </div>
  );
}
