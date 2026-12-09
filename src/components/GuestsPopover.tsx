import { Minus, Plus } from "lucide-react";
import type { GuestsConfig } from "../types/booking";

interface GuestsPopoverProps {
  value: GuestsConfig;
  onChange: (next: GuestsConfig) => void;
  onClose: () => void;
}

export function formatGuestsLabel(guests: GuestsConfig): string {
  const adultWord = guests.adults === 1 ? "adult" : "adults";
  const childWord = guests.children === 1 ? "child" : "children";
  const base = `${guests.adults} ${adultWord} · ${guests.children} ${childWord}`;
  if (guests.rooms > 1) {
    return `${base} · ${guests.rooms} rooms`;
  }
  return base;
}

export function GuestsPopover({ value, onChange, onClose }: GuestsPopoverProps) {
  const rows: Array<{
    key: keyof GuestsConfig;
    label: string;
    sublabel: string;
    min: number;
    max: number;
  }> = [
    { key: "adults", label: "Adults", sublabel: "Ages 18 or above", min: 1, max: 16 },
    { key: "children", label: "Children", sublabel: "Ages 0 – 17", min: 0, max: 10 },
    { key: "rooms", label: "Rooms", sublabel: "Units needed", min: 1, max: 8 },
  ];

  const updateCount = (key: keyof GuestsConfig, delta: number, min: number, max: number) => {
    const nextVal = Math.min(max, Math.max(min, value[key] + delta));
    onChange({ ...value, [key]: nextVal });
  };

  return (
    <div
      role="dialog"
      aria-label="Configure guests and rooms"
      className="w-[300px] rounded-[12px] border border-[#E5E7EB] bg-white p-4 shadow-[0_12px_32px_rgba(0,22,60,0.16)]"
    >
      <div className="space-y-3.5">
        {rows.map((row) => {
          const current = value[row.key];
          return (
            <div key={row.key} className="flex items-center justify-between gap-4">
              <div>
                <div className="text-[14px] font-semibold text-[#172B6D]">{row.label}</div>
                <div className="text-[12px] text-[#6B7280]">{row.sublabel}</div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label={`Decrease ${row.label}`}
                  disabled={current <= row.min}
                  onClick={() => updateCount(row.key, -1, row.min, row.max)}
                  className="flex h-9 w-9 items-center justify-center rounded-[6px] border border-[#E5E7EB] text-[#006CE4] transition-colors hover:bg-[#F5F7FA] disabled:border-[#E5E7EB] disabled:text-[#D1D5DB] disabled:cursor-not-allowed"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-5 text-center text-[15px] font-semibold tabular-nums text-[#262626]">
                  {current}
                </span>
                <button
                  type="button"
                  aria-label={`Increase ${row.label}`}
                  disabled={current >= row.max}
                  onClick={() => updateCount(row.key, 1, row.min, row.max)}
                  className="flex h-9 w-9 items-center justify-center rounded-[6px] border border-[#E5E7EB] text-[#006CE4] transition-colors hover:bg-[#F5F7FA] disabled:border-[#E5E7EB] disabled:text-[#D1D5DB] disabled:cursor-not-allowed"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onClose}
        className="mt-4 w-full rounded-[6px] border border-[#006CE4] bg-white py-2 text-[14px] font-semibold text-[#006CE4] transition-colors hover:bg-[#EBF3FF]"
      >
        Done
      </button>
    </div>
  );
}
