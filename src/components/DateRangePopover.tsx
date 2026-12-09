import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import type { DateRange } from "../types/booking";

interface DateRangePopoverProps {
  value: DateRange;
  onChange: (next: DateRange) => void;
  onClose: () => void;
}

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isSameDay(a: Date | null, b: Date | null): boolean {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function getDaysInMonth(year: number, month: number): Date[] {
  const days: Date[] = [];
  const total = new Date(year, month + 1, 0).getDate();
  for (let d = 1; d <= total; d++) {
    days.push(new Date(year, month, d));
  }
  return days;
}

function getMondayOffset(year: number, month: number): number {
  const day = new Date(year, month, 1).getDay();
  return day === 0 ? 6 : day - 1;
}

export function formatDateRangeLabel(range: DateRange): string {
  if (!range.checkIn && !range.checkOut) {
    return "Check-in – Check-out";
  }
  const fmt = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
  });
  if (range.checkIn && !range.checkOut) {
    return `${fmt.format(range.checkIn)} – Check-out`;
  }
  if (range.checkIn && range.checkOut) {
    return `${fmt.format(range.checkIn)} – ${fmt.format(range.checkOut)}`;
  }
  return "Check-in – Check-out";
}

export function DateRangePopover({ value, onChange, onClose }: DateRangePopoverProps) {
  const today = startOfDay(new Date());
  const [baseMonth, setBaseMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));

  const nextMonth = new Date(baseMonth.getFullYear(), baseMonth.getMonth() + 1, 1);

  const handleDayClick = (day: Date) => {
    if (day < today) return;
    if (!value.checkIn || (value.checkIn && value.checkOut)) {
      onChange({ checkIn: day, checkOut: null });
      return;
    }
    if (day <= value.checkIn) {
      onChange({ checkIn: day, checkOut: null });
    } else {
      onChange({ checkIn: value.checkIn, checkOut: day });
    }
  };

  const applyPreset = (offsetDays: number, nights: number) => {
    const start = new Date(today);
    start.setDate(start.getDate() + offsetDays);
    const end = new Date(start);
    end.setDate(end.getDate() + nights);
    onChange({ checkIn: start, checkOut: end });
  };

  const renderMonth = (monthDate: Date, showOnMobileOnly?: boolean) => {
    const year = monthDate.getFullYear();
    const month = monthDate.getMonth();
    const days = getDaysInMonth(year, month);
    const leadingBlanks = getMondayOffset(year, month);
    const monthTitle = new Intl.DateTimeFormat("en-US", {
      month: "long",
      year: "numeric",
    }).format(monthDate);

    return (
      <div className={showOnMobileOnly ? "hidden sm:block" : "block"}>
        <div className="mb-3 text-center text-[14px] font-semibold text-[#172B6D]">
          {monthTitle}
        </div>
        <div className="grid grid-cols-7 gap-y-1 text-center">
          {WEEKDAYS.map((wd) => (
            <div key={wd} className="pb-1 text-[11px] font-medium text-[#6B7280]">
              {wd}
            </div>
          ))}
          {Array.from({ length: leadingBlanks }).map((_, i) => (
            <div key={`blank-${i}`} />
          ))}
          {days.map((day) => {
            const isPast = day < today;
            const isStart = isSameDay(day, value.checkIn);
            const isEnd = isSameDay(day, value.checkOut);
            const isInRange =
              value.checkIn &&
              value.checkOut &&
              day > value.checkIn &&
              day < value.checkOut;

            return (
              <button
                key={day.toISOString()}
                type="button"
                disabled={isPast}
                onClick={() => handleDayClick(day)}
                className={[
                  "h-9 w-9 mx-auto text-[13px] font-medium tabular-nums transition-colors flex items-center justify-center rounded-[6px]",
                  isPast
                    ? "text-[#D1D5DB] cursor-not-allowed"
                    : isStart || isEnd
                    ? "bg-[#006CE4] text-white font-semibold"
                    : isInRange
                    ? "bg-[#EBF3FF] text-[#172B6D] rounded-none"
                    : "text-[#262626] hover:bg-[#F5F7FA]",
                ].join(" ")}
              >
                {day.getDate()}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const canGoPrev =
    baseMonth.getFullYear() > today.getFullYear() ||
    baseMonth.getMonth() > today.getMonth();

  return (
    <div
      role="dialog"
      aria-label="Select check-in and check-out dates"
      className="w-[310px] sm:w-[580px] rounded-[12px] border border-[#E5E7EB] bg-white p-4 sm:p-5 shadow-[0_12px_32px_rgba(0,22,60,0.16)]"
    >
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          disabled={!canGoPrev}
          onClick={() =>
            setBaseMonth(new Date(baseMonth.getFullYear(), baseMonth.getMonth() - 1, 1))
          }
          aria-label="Previous month"
          className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-[#E5E7EB] text-[#262626] hover:bg-[#F5F7FA] disabled:opacity-35 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="text-[12px] font-medium text-[#6B7280]">
          Select check-in & check-out
        </span>
        <button
          type="button"
          onClick={() =>
            setBaseMonth(new Date(baseMonth.getFullYear(), baseMonth.getMonth() + 1, 1))
          }
          aria-label="Next month"
          className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-[#E5E7EB] text-[#262626] hover:bg-[#F5F7FA]"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {renderMonth(baseMonth, false)}
        {renderMonth(nextMonth, true)}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E7EB] pt-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => applyPreset(2, 2)}
            className="rounded-[6px] border border-[#E5E7EB] px-2.5 py-1 text-[12px] font-medium text-[#262626] hover:bg-[#F5F7FA]"
          >
            2 nights
          </button>
          <button
            type="button"
            onClick={() => applyPreset(5, 4)}
            className="rounded-[6px] border border-[#E5E7EB] px-2.5 py-1 text-[12px] font-medium text-[#262626] hover:bg-[#F5F7FA]"
          >
            4 nights
          </button>
          <button
            type="button"
            onClick={() => onChange({ checkIn: null, checkOut: null })}
            className="px-2 py-1 text-[12px] font-medium text-[#006CE4] hover:underline"
          >
            Clear
          </button>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-[6px] bg-[#006CE4] px-4 py-1.5 text-[13px] font-semibold text-white hover:bg-[#0057B8]"
        >
          Done
        </button>
      </div>
    </div>
  );
}
