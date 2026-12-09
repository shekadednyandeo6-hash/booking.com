import { ArrowRight, ChevronRight } from "lucide-react";
import { useState } from "react";
import {
  EXTRA_DESTINATION_CARDS,
  POPULAR_DESTINATION_CARDS,
  formatPriceFromInr,
} from "../data/destinations";
import type { CurrencyCode } from "../types/booking";

interface PopularDestinationsSectionProps {
  currency: CurrencyCode;
  onSelectDestination: (query: string) => void;
}

function NewYorkSkylineArtwork() {
  return (
    <svg
      viewBox="0 0 400 250"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ny-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6D8FB5" />
          <stop offset="55%" stopColor="#C8B4AC" />
          <stop offset="100%" stopColor="#E6B98A" />
        </linearGradient>
        <linearGradient id="ny-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#46698F" />
          <stop offset="100%" stopColor="#1B3554" />
        </linearGradient>
      </defs>
      <rect width="400" height="250" fill="url(#ny-sky)" />
      {/* Distant Manhattan Skyline */}
      <g fill="#5B7898" opacity="0.88">
        <rect x="18" y="138" width="16" height="58" />
        <rect x="38" y="124" width="18" height="72" />
        <rect x="60" y="144" width="14" height="52" />
        <rect x="82" y="112" width="22" height="84" />
        <rect x="108" y="132" width="16" height="64" />
        <rect x="132" y="102" width="20" height="94" />
        <polygon points="142,68 145,102 139,102" />
        <rect x="158" y="128" width="18" height="68" />
        <rect x="180" y="116" width="20" height="80" />
        <rect x="206" y="135" width="15" height="61" />
        <rect x="226" y="120" width="18" height="76" />
        <rect x="248" y="142" width="16" height="54" />
      </g>
      {/* Hudson Water */}
      <rect x="0" y="190" width="400" height="60" fill="url(#ny-water)" />
      {/* Statue of Liberty Silhouette on Right */}
      <g fill="#2C4F59">
        <rect x="308" y="182" width="44" height="68" rx="2" />
        <rect x="316" y="160" width="28" height="24" />
        <path d="M 322 160 L 326 106 L 336 106 L 340 160 Z" />
        <circle cx="331" cy="100" r="6" />
        {/* Torch Arm */}
        <path d="M 335 112 L 352 72 L 356 74 L 338 118 Z" />
        <circle cx="355" cy="68" r="4" fill="#FDE68A" />
        {/* Crown Rays */}
        <path
          d="M 323 96 L 318 90 M 327 94 L 325 87 M 331 93 L 331 86 M 335 94 L 337 87 M 339 96 L 343 90"
          stroke="#2C4F59"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}

export function PopularDestinationsSection({
  currency,
  onSelectDestination,
}: PopularDestinationsSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const cards = showAll
    ? [...POPULAR_DESTINATION_CARDS, ...EXTRA_DESTINATION_CARDS]
    : POPULAR_DESTINATION_CARDS;

  return (
    <section
      aria-labelledby="popular-destinations-heading"
      className="bg-white py-8 sm:py-10"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2
            id="popular-destinations-heading"
            className="text-[22px] sm:text-[26px] font-bold tracking-[-0.01em] text-[#172B6D]"
          >
            Popular destinations
          </h2>

          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#006CE4] hover:underline whitespace-nowrap shrink-0"
          >
            <span>{showAll ? "Show top 4 destinations" : "See all destinations"}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((dest) => {
            const hasImage = Boolean(dest.image) && !failedImages[dest.id];
            return (
              <button
                key={dest.id}
                type="button"
                onClick={() => onSelectDestination(dest.defaultQuery)}
                className="group relative overflow-hidden rounded-[14px] aspect-[16/10] w-full text-left shadow-[0_4px_14px_rgba(0,22,60,0.08)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#006CE4] focus-visible:outline-offset-2"
              >
                {dest.customArtwork === "new-york" ? (
                  <NewYorkSkylineArtwork />
                ) : hasImage ? (
                  <img
                    src={dest.image}
                    alt={`${dest.name} stays`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [dest.id]: true,
                      }))
                    }
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#006CE4] to-[#003B95]" />
                )}

                {/* Measured Dark Bottom Scrim for WCAG AA Contrast */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0, 0, 0, 0) 40%, rgba(10, 20, 42, 0.78) 100%)",
                  }}
                />

                {/* City Name, Price & White Arrow Circle */}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                  <div>
                    <div className="text-[19px] font-bold leading-tight text-white">
                      {dest.name}
                    </div>
                    <div className="mt-0.5 text-[14px] font-medium tabular-nums text-white/95">
                      from {formatPriceFromInr(dest.priceInr, currency)}
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#172B6D] shadow-sm transition-transform duration-150 group-hover:translate-x-0.5 shrink-0"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={2.4} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
