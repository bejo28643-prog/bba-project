"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useState, useCallback, useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { addDaysIso, formatShortDate, todayIso } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { CalendarDay } from "@/types/booking";

interface DatePickerProps {
  startDate: string | null;
  endDate: string | null;
  onDateSelect?: (date: string) => void;
  blockedDates: string[];
  /** Server-supplied "today" so SSR and hydration never use different clocks. */
  today?: string;
  initialMonth?: string;
  minDate?: string;
  maxDate?: string;
  className?: string;
}

/**
 * Simple calendar date picker for selecting a rental date range.
 * Blocks past dates and listing-unavailable windows.
 */
export function DatePicker({
  startDate,
  endDate,
  onDateSelect,
  blockedDates,
  today = todayIso(),
  initialMonth,
  minDate = today,
  maxDate,
  className,
}: DatePickerProps) {
  const [viewMonth, setViewMonth] = useState(initialMonth ?? today.slice(0, 7));
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const year = Number(viewMonth.slice(0, 4));
  const month = Number(viewMonth.slice(5, 7));
  const firstDay = new Date(Date.UTC(year, month, 1));
  const lastDay = new Date(Date.UTC(year, month + 1, 0));
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = firstDay.getUTCDay();

  const blockedSet = useMemo(() => new Set(blockedDates), [blockedDates]);

  const isSelected = useCallback(
    (date: string): "start" | "end" | "range" | null => {
      if (startDate && endDate && date >= startDate && date <= endDate) {
        if (date === startDate) return "start";
        if (date === endDate) return "end";
        return "range";
      }
      if (date === startDate) return "start";
      if (date === endDate) return "end";
      return null;
    },
    [startDate, endDate],
  );

  const isBlocked = useCallback(
    (date: string): boolean => {
      if (date < minDate) return true;
      if (maxDate && date > maxDate) return true;
      return blockedSet.has(date);
    },
    [blockedSet, minDate, maxDate],
  );

  const days: CalendarDay[] = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    const d = addDaysIso(firstDay.toISOString().slice(0, 10), -i);
    days.push({
      date: d,
      label: "",
      available: false,
      today: false,
      selected: false,
      rangeStart: false,
      rangeEnd: false,
    });
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const date = `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const selection = isSelected(date);
    days.push({
      date,
      label: String(day),
      available: !isBlocked(date),
      reason: isBlocked(date) && date < minDate ? "Past date" : undefined,
      today: date === today,
      selected: selection === "start" || selection === "end" || selection === "range",
      rangeStart: selection === "start",
      rangeEnd: selection === "end",
    });
  }

  const prevMonth = addDaysIso(`${year}-${String(month).padStart(2, "0")}-01`, -1).slice(0, 7);
  const nextMonth = addDaysIso(`${year}-${String(month).padStart(2, "0")}-01`, 32).slice(0, 7);

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  const monthName = `${monthNames[month - 1]} ${year}`;

  const handleDateSelect = useCallback(
    (date: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (!startDate) {
        params.set("start", date);
        router.push(`${pathname}?${params.toString()}`);
      } else if (!endDate) {
        const newEnd = date > startDate ? date : startDate;
        const newStart = date > startDate ? startDate : date;
        params.set("start", newStart);
        params.set("end", newEnd);
        router.push(`${pathname}?${params.toString()}`);
      } else {
        params.set("start", date);
        router.push(`${pathname}?${params.toString()}`);
      }
      onDateSelect?.(date);
    },
    [startDate, endDate, pathname, searchParams, router, onDateSelect],
  );

  return (
    <div className={cn("bg-surface rounded-[14px] border border-border shadow-card p-6", className)}>
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={() => setViewMonth(prevMonth)}
          aria-label="Previous month"
          className="inline-flex size-9 items-center justify-center rounded-[10px] border border-border/30 text-sand transition-colors hover:bg-clay/[0.08]"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
        </button>
        <h3 className="font-display text-[1.15rem] font-medium text-cream">{monthName}</h3>
        <button
          type="button"
          onClick={() => setViewMonth(nextMonth)}
          aria-label="Next month"
          className="inline-flex size-9 items-center justify-center rounded-[10px] border border-border/30 text-sand transition-colors hover:bg-clay/[0.08]"
        >
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-[0.7rem] font-bold tracking-[0.1em] uppercase text-clay-soft/60 mb-2">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="text-center">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => {
          if (!day.label) {
            return <div key={index} className="aspect-[1]" />;
          }

          const selected = isSelected(day.date);
          const isRange = selected === "range";
          const isStart = selected === "start";
          const isEnd = selected === "end";

          const baseClasses = cn(
            "relative aspect-[1] rounded-[10px] flex items-center justify-center text-[0.78rem] transition-colors",
            "hover:bg-clay/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
          );

          let classes = baseClasses;
          if (day.available) {
            if (isStart || isEnd) {
              classes = cn(classes, "bg-clay text-cream font-semibold shadow-card");
            } else if (isRange) {
              classes = cn(classes, "bg-clay/[0.15] text-sand");
            } else {
              classes = cn(classes, "text-sand hover:text-clay-soft");
            }
          } else {
            classes = cn(classes, "text-clay-soft/30 cursor-not-allowed");
          }

          return (
            <button
              key={index}
              type="button"
              onClick={() => {
                if (day.available) handleDateSelect(day.date);
              }}
              aria-label={formatShortDate(day.date)}
              aria-pressed={isStart || isEnd}
              aria-current={day.today ? "date" : undefined}
              disabled={!day.available}
              className={classes}
            >
              <span className="size-full flex items-center justify-center">{day.label}</span>
              {day.today && day.available && (
                <span className="absolute -top-1 -right-1 size-2 rounded-full bg-gold" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {startDate && endDate
          ? `Rental range selected: ${formatShortDate(startDate)} to ${formatShortDate(endDate)}`
          : startDate
            ? `Start date selected: ${formatShortDate(startDate)}. Choose an end date.`
            : "No dates selected."}
      </p>

      {startDate && endDate && (
        <div className="mt-4 pt-3 border-t border-border/30">
          <p className="text-[0.82rem] text-clay-soft/90">
            {formatShortDate(startDate)} to {formatShortDate(endDate)}
          </p>
        </div>
      )}
    </div>
  );
}
