import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Heart,
  MapPin,
  Sparkles,
  Star,
  Wifi,
  X,
} from "lucide-react";
import { useState } from "react";
import { CURRENCIES, resolveDestinationPhoto } from "../data/destinations";
import type { AiSearchResponse, CurrencyCode, DateRange, StayResult } from "../types/booking";

interface AiTripFinderDropdownProps {
  isSearching: boolean;
  error: string | null;
  data: AiSearchResponse | null;
  currency: CurrencyCode;
  dateRange: DateRange;
  onRetry: () => void;
  onClose: () => void;
}

function getNightsCount(range: DateRange): number {
  if (range.checkIn && range.checkOut) {
    const diff = Math.round(
      (range.checkOut.getTime() - range.checkIn.getTime()) / (1000 * 60 * 60 * 24)
    );
    if (diff > 0) return diff;
  }
  return 3;
}

export function AiTripFinderDropdown({
  isSearching,
  error,
  data,
  currency,
  dateRange,
  onRetry,
  onClose,
}: AiTripFinderDropdownProps) {
  const [showItinerary, setShowItinerary] = useState(false);
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [selectedStay, setSelectedStay] = useState<StayResult | null>(null);

  if (!isSearching && !error && !data) {
    return null;
  }

  const currencySymbol = CURRENCIES.find((c) => c.code === currency)?.symbol ?? "₹";
  const nights = getNightsCount(dateRange);

  const itinerarySteps =
    data?.quickItinerary && data.quickItinerary.length > 0
      ? data.quickItinerary.slice(0, 3)
      : [
          { dayLabel: "Day 1", activity: "Stay in North Goa" },
          { dayLabel: "Day 2", activity: "Explore Beaches" },
          { dayLabel: "Day 3", activity: "Enjoy Local Food" },
        ];

  const avgNightPrice =
    data && data.results.length > 0
      ? Math.round(
          data.results.reduce((sum, item) => sum + item.pricePerNight, 0) / data.results.length
        )
      : 5800;

  return (
    <div
      role="region"
      aria-live="polite"
      aria-label="AI Trip Finder results"
      className="mx-auto mt-2 w-full max-w-[980px] rounded-[20px] border border-[#E5E7EB] bg-white p-4 sm:p-5 shadow-[0_20px_50px_rgba(0,22,60,0.22)] text-[#262626]"
    >
      {/* Header Row */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <Sparkles className="h-5 w-5 text-[#1A56FF] fill-[#1A56FF]" aria-hidden="true" />
          <span className="text-[16px] font-bold text-[#0F2A7A]">AI Trip Finder</span>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#D6E4FF] bg-[#EDF3FF] px-2.5 py-0.5 text-[11px] font-medium text-[#1D5AE0]">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            <span>Powered by AI</span>
          </span>
        </div>

        <div className="flex items-center gap-3">
          {data && (
            <button
              type="button"
              onClick={() => setShowItinerary((prev) => !prev)}
              className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#1D5AE0] hover:underline"
            >
              <span>{showItinerary ? "Hide itinerary" : "See more"}</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI Trip Finder"
            className="flex h-7 w-7 items-center justify-center rounded-full text-[#6B7280] hover:bg-[#F5F7FA] hover:text-[#262626]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Loading State */}
      {isSearching && (
        <div className="mt-4 space-y-4">
          <div className="h-[88px] rounded-[14px] bg-[#F2F6FF] animate-pulse" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3].map((idx) => (
              <div key={idx} className="h-[220px] rounded-[14px] bg-[#F5F7FA] animate-pulse" />
            ))}
          </div>
        </div>
      )}

      {/* Error State */}
      {!isSearching && error && (
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-[14px] border border-[#FCA5A5] bg-[#FEF2F2] p-4">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="h-5 w-5 text-[#DC2626] mt-0.5 shrink-0" />
            <p className="text-[14px] text-[#7F1D1D]">{error}</p>
          </div>
          <button
            type="button"
            onClick={onRetry}
            className="rounded-full bg-[#006CE4] px-4 py-1.5 text-[13px] font-semibold text-white hover:bg-[#0057B8] shrink-0"
          >
            Retry
          </button>
        </div>
      )}

      {/* Loaded AI Trip Finder Content */}
      {!isSearching && !error && data && (
        <div className="mt-3.5">
          {/* Light-Blue Trip Ready Summary Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[14px] bg-[#F2F6FF] p-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <img
                src={resolveDestinationPhoto(data.parsedIntent.destination, 0)}
                alt={data.parsedIntent.destination}
                referrerPolicy="no-referrer"
                className="h-[68px] w-[108px] sm:w-[124px] rounded-[10px] object-cover shrink-0"
              />
              <div className="min-w-0">
                <div className="text-[16px] font-bold text-[#0F1F4B] truncate">
                  Your perfect {data.parsedIntent.destination.split(",")[0]} trip is ready!
                </div>
                <div className="mt-1 text-[13px] text-[#3B4C70] tabular-nums">
                  {nights} {nights === 1 ? "night" : "nights"} · {currencySymbol}
                  {avgNightPrice.toLocaleString()} avg/night ·{" "}
                  {data.parsedIntent.keyAmenities[0] || "Good Wi-Fi"}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowItinerary((prev) => !prev)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0057E7] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#0046BD] whitespace-nowrap shrink-0"
            >
              <span>{showItinerary ? "Hide itinerary" : "View itinerary"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Expandable Full Itinerary Drawer inside card when View Itinerary clicked */}
          {showItinerary && (
            <div className="mt-3 rounded-[12px] border border-[#D6E4FF] bg-[#F8FAFF] p-3.5">
              <div className="text-[13px] font-bold text-[#0F1F4B] mb-2">
                Suggested {nights}-Day Plan for {data.parsedIntent.destination}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {itinerarySteps.map((step, i) => (
                  <div
                    key={i}
                    className="rounded-[10px] border border-[#E5E7EB] bg-white px-3 py-2"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wide text-[#006CE4]">
                      {step.dayLabel}
                    </div>
                    <div className="mt-0.5 text-[13px] font-medium text-[#1F2937]">
                      {step.activity}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Top matches for you */}
          <div className="mt-4">
            <h3 className="mb-3 text-[15px] font-bold text-[#0F1F4B]">
              Top matches for you
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {data.results.slice(0, 3).map((stay, idx) => {
                const score =
                  stay.ratingScore <= 5
                    ? Number((stay.ratingScore * 1.9).toFixed(1))
                    : stay.ratingScore;
                const isFav = Boolean(favorites[stay.id]);
                const stayTotal = stay.pricePerNight * nights;

                return (
                  <article
                    key={stay.id}
                    className="group overflow-hidden rounded-[14px] border border-[#E5E7EB] bg-white shadow-[0_2px_8px_rgba(15,31,75,0.04)] transition-shadow hover:shadow-[0_8px_20px_rgba(15,31,75,0.1)]"
                  >
                    {/* Image Header with Top-Left Star Badge & Top-Right Heart */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EBF3FF]">
                      <img
                        src={resolveDestinationPhoto(data.parsedIntent.destination, idx)}
                        alt={stay.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <div className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[12px] font-bold tabular-nums text-[#0F1F4B] shadow-sm">
                        <Star className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]" />
                        <span>{score.toFixed(1)}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setFavorites((prev) => ({
                            ...prev,
                            [stay.id]: !prev[stay.id],
                          }))
                        }
                        aria-label={isFav ? `Remove ${stay.name} from saved` : `Save ${stay.name}`}
                        className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/25 text-white backdrop-blur-[2px] transition-colors hover:bg-black/40"
                      >
                        <Heart
                          className={[
                            "h-4 w-4",
                            isFav ? "fill-[#EF4444] text-[#EF4444]" : "text-white",
                          ].join(" ")}
                        />
                      </button>
                    </div>

                    {/* Details */}
                    <div className="p-3">
                      <h4 className="truncate text-[15px] font-bold text-[#0F1F4B]">
                        {stay.name}
                      </h4>
                      <div className="mt-1 flex items-center gap-1.5 text-[12.5px] text-[#4B5E80]">
                        <Wifi className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span className="truncate">
                          {stay.highlights.slice(0, 2).join(" · ")}
                        </span>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <div className="tabular-nums">
                          <span className="text-[16px] font-bold text-[#0F1F4B]">
                            {currencySymbol}
                            {stayTotal.toLocaleString()}
                          </span>
                          <span className="text-[12px] text-[#4B5E80]">
                            {" "}
                            / {nights} {nights === 1 ? "night" : "nights"}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedStay(stay)}
                          aria-label={`View ${stay.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EDF3FF] text-[#006CE4] transition-colors hover:bg-[#DCE8FF] shrink-0"
                        >
                          <ChevronRight className="h-4 w-4" strokeWidth={2.2} />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Bottom Quick Itinerary Strip */}
          <button
            type="button"
            onClick={() => setShowItinerary((prev) => !prev)}
            className="mt-3.5 flex w-full items-center justify-between gap-3 rounded-[12px] bg-[#F2F6FF] px-4 py-2.5 text-left transition-colors hover:bg-[#E7EFFD]"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0">
              <span className="flex items-center gap-2 text-[14px] font-bold text-[#0F1F4B] shrink-0">
                <MapPin className="h-4 w-4 text-[#1D5AE0]" aria-hidden="true" />
                <span>Quick Itinerary</span>
              </span>
              <span className="truncate text-[13px] font-medium text-[#1D4ED8]">
                {itinerarySteps.map((s) => s.activity).join("  ·  ")}
              </span>
            </div>
            <ChevronRight className="h-4 w-4 text-[#1D5AE0] shrink-0" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Stay Quick Detail Modal */}
      {selectedStay && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedStay.name}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
        >
          <div className="w-full max-w-[420px] rounded-[16px] border border-[#E5E7EB] bg-white p-6 shadow-[0_18px_44px_rgba(15,31,75,0.22)]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-[18px] font-bold text-[#0F1F4B]">{selectedStay.name}</h3>
                <p className="mt-0.5 text-[13px] text-[#4B5563]">
                  {selectedStay.neighborhood} · {selectedStay.distanceLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStay(null)}
                aria-label="Close stay details"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#6B7280] hover:bg-[#F5F7FA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-1.5 border-y border-[#E5E7EB] py-3.5">
              {selectedStay.highlights.map((h, i) => (
                <div key={i} className="flex items-center gap-2 text-[13.5px] text-[#262626]">
                  <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div>
                <div className="text-[19px] font-bold tabular-nums text-[#0F1F4B]">
                  {currencySymbol}
                  {(selectedStay.pricePerNight * nights).toLocaleString()}
                </div>
                <div className="text-[12px] text-[#6B7280]">
                  for {nights} nights · {selectedStay.cancellationNote}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStay(null)}
                className="rounded-full bg-[#006CE4] px-5 py-2 text-[14px] font-semibold text-white hover:bg-[#0057B8]"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
