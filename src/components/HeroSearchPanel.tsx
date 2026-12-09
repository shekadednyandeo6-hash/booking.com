import { Calendar, ChevronDown, Search, Sparkles, User, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  CAR_RENTAL_SUGGESTIONS,
  CATEGORY_PLACEHOLDERS,
  SMART_SEARCH_SUGGESTIONS,
} from "../data/destinations";
import type {
  AiSearchResponse,
  CurrencyCode,
  DateRange,
  GuestsConfig,
  NavCategory,
} from "../types/booking";
import { AiTripFinderDropdown } from "./AiTripFinderDropdown";
import { DateRangePopover, formatDateRangeLabel } from "./DateRangePopover";
import { formatGuestsLabel, GuestsPopover } from "./GuestsPopover";

interface HeroSearchPanelProps {
  activeCategory: NavCategory;
  currency: CurrencyCode;
  query: string;
  onQueryChange: (val: string) => void;
  dateRange: DateRange;
  onDateRangeChange: (next: DateRange) => void;
  guests: GuestsConfig;
  onGuestsChange: (next: GuestsConfig) => void;
  onSearch: (overrideQuery?: string) => void;
  isSearching: boolean;
  searchError: string | null;
  searchResults: AiSearchResponse | null;
  onClearResults: () => void;
}

export function HeroSearchPanel({
  activeCategory,
  currency,
  query,
  onQueryChange,
  dateRange,
  onDateRangeChange,
  guests,
  onGuestsChange,
  onSearch,
  isSearching,
  searchError,
  searchResults,
  onClearResults,
}: HeroSearchPanelProps) {
  const [activePopover, setActivePopover] = useState<"suggestions" | "dates" | "guests" | null>(
    null
  );
  const panelRef = useRef<HTMLDivElement>(null);
  const isCarRental = activeCategory === "Car rental";
  const suggestions = isCarRental ? CAR_RENTAL_SUGGESTIONS : SMART_SEARCH_SUGGESTIONS;
  const dateLabel =
    isCarRental && !dateRange.checkIn && !dateRange.checkOut
      ? "Pick-up – Drop-off"
      : formatDateRangeLabel(dateRange);

  const hasFinderOpen = isSearching || Boolean(searchError) || Boolean(searchResults);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setActivePopover(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActivePopover(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActivePopover(null);
    onSearch();
  };

  return (
    <div ref={panelRef} className="relative z-30 mx-auto max-w-[1140px]">
      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label={isCarRental ? "Smart AI car rental search" : "Smart AI stay search"}
        className="rounded-[20px] lg:rounded-full border border-white/80 bg-white p-1.5 sm:p-2 shadow-[0_12px_32px_rgba(0,22,60,0.18)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,0.92fr)_minmax(0,0.95fr)_auto] items-stretch divide-y divide-[#E5E7EB] lg:divide-y-0 lg:divide-x">
          {/* 1. Smart AI Search Input (Sparkles | Input) */}
          <div className="relative flex items-center gap-3 px-4 sm:px-5 py-2.5 lg:py-2">
            <Sparkles
              className="h-5 w-5 text-[#1A56FF] fill-[#1A56FF] shrink-0"
              aria-hidden="true"
            />
            <span className="hidden sm:block h-5 w-px bg-[#E5E7EB] shrink-0" aria-hidden="true" />
            <div className="min-w-0 flex-1 flex items-center gap-2">
              <input
                id="hero-smart-search-input"
                type="text"
                value={query}
                onFocus={() => {
                  if (!hasFinderOpen) {
                    setActivePopover("suggestions");
                  }
                }}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder={CATEGORY_PLACEHOLDERS[activeCategory]}
                aria-label="Smart AI search destination or trip vibe"
                className="w-full bg-transparent text-[15px] text-[#111827] placeholder:text-[#6B7280] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => onQueryChange("")}
                  aria-label="Clear search"
                  className="flex h-6 w-6 items-center justify-center rounded-full text-[#6B7280] hover:bg-[#F5F7FA] hover:text-[#262626] shrink-0"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Quick Smart AI Suggestions Popover (when results aren't open yet) */}
            {activePopover === "suggestions" && !hasFinderOpen && (
              <div
                role="listbox"
                aria-label="Smart AI search ideas"
                className="absolute left-0 top-[calc(100%+12px)] z-40 w-[310px] sm:w-[440px] rounded-[14px] border border-[#E5E7EB] bg-white p-3 shadow-[0_14px_34px_rgba(0,22,60,0.18)]"
              >
                <div className="mb-2 flex items-center justify-between px-2">
                  <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#172B6D]">
                    <Sparkles className="h-3.5 w-3.5 text-[#006CE4]" />
                    <span>
                      {isCarRental
                        ? "Smart AI car search — try a route or vehicle type"
                        : "Smart AI search — try a trip vibe or destination"}
                    </span>
                  </div>
                </div>
                <div className="space-y-1">
                  {suggestions.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        onQueryChange(item.query);
                        setActivePopover(null);
                        onSearch(item.query);
                      }}
                      className="flex w-full items-center justify-between gap-3 rounded-[8px] px-2.5 py-2 text-left transition-colors hover:bg-[#F5F7FA]"
                    >
                      <div className="min-w-0">
                        <div className="text-[13px] font-semibold text-[#172B6D]">
                          {item.label}
                        </div>
                        <div className="truncate text-[12px] text-[#6B7280]">{item.query}</div>
                      </div>
                      <span className="text-[12px] font-semibold text-[#006CE4] shrink-0">
                        Try
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 2. Date Selection */}
          <div className="relative flex items-center">
            <button
              type="button"
              onClick={() => setActivePopover(activePopover === "dates" ? null : "dates")}
              aria-expanded={activePopover === "dates"}
              className="flex w-full items-center justify-between gap-2 rounded-full px-4 py-3 text-left transition-colors hover:bg-[#F5F7FA] focus-visible:outline-2 focus-visible:outline-[#006CE4]"
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <Calendar
                  className="h-[18px] w-[18px] text-[#1F2937] shrink-0"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                <span className="truncate text-[14.5px] font-medium tabular-nums text-[#1F2937]">
                  {dateLabel}
                </span>
              </span>
              <ChevronDown
                className={[
                  "h-4 w-4 text-[#1F2937] shrink-0 transition-transform duration-150",
                  activePopover === "dates" ? "rotate-180" : "",
                ].join(" ")}
                aria-hidden="true"
              />
            </button>

            {activePopover === "dates" && (
              <div className="absolute left-0 top-[calc(100%+12px)] z-50">
                <DateRangePopover
                  value={dateRange}
                  onChange={onDateRangeChange}
                  onClose={() => setActivePopover(null)}
                />
              </div>
            )}
          </div>

          {/* 3. Guests */}
          <div className="relative flex items-center">
            <button
              type="button"
              onClick={() => setActivePopover(activePopover === "guests" ? null : "guests")}
              aria-expanded={activePopover === "guests"}
              className="flex w-full items-center justify-between gap-2 rounded-full px-4 py-3 text-left transition-colors hover:bg-[#F5F7FA] focus-visible:outline-2 focus-visible:outline-[#006CE4]"
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <User
                  className="h-[18px] w-[18px] text-[#1F2937] shrink-0"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                <span className="truncate text-[14.5px] font-medium tabular-nums text-[#1F2937]">
                  {formatGuestsLabel(guests)}
                </span>
              </span>
              <ChevronDown
                className={[
                  "h-4 w-4 text-[#1F2937] shrink-0 transition-transform duration-150",
                  activePopover === "guests" ? "rotate-180" : "",
                ].join(" ")}
                aria-hidden="true"
              />
            </button>

            {activePopover === "guests" && (
              <div className="absolute right-0 lg:left-0 top-[calc(100%+12px)] z-50">
                <GuestsPopover
                  value={guests}
                  onChange={onGuestsChange}
                  onClose={() => setActivePopover(null)}
                />
              </div>
            )}
          </div>

          {/* 4. Search Button */}
          <div className="pt-2 lg:pt-0 lg:pl-2 flex items-center">
            <button
              type="submit"
              disabled={isSearching}
              className="flex h-[48px] sm:h-[50px] w-full lg:w-auto items-center justify-center gap-2 rounded-full bg-[#006CE4] px-7 text-[15.5px] font-semibold text-white transition-colors hover:bg-[#0057B8] active:bg-[#004A9F] disabled:opacity-75 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#172B6D] focus-visible:outline-offset-2"
            >
              <Search className="h-[18px] w-[18px] shrink-0" strokeWidth={2.2} aria-hidden="true" />
              <span>{isSearching ? "Searching..." : "Search"}</span>
            </button>
          </div>
        </div>
      </form>

      {/* Floating AI Trip Finder Dropdown Card Directly Attached Below Search Bar */}
      {hasFinderOpen && (
        <div className="relative lg:absolute lg:inset-x-0 lg:top-[calc(100%+6px)] z-40">
          <AiTripFinderDropdown
            isSearching={isSearching}
            error={searchError}
            data={searchResults}
            currency={currency}
            dateRange={dateRange}
            onRetry={() => onSearch()}
            onClose={onClearResults}
          />
        </div>
      )}
    </div>
  );
}
