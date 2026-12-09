import { MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import {
  CAR_RENTAL_BACKGROUND_IMAGE,
  HERO_BACKGROUND_IMAGE,
  HERO_CARDS,
  HERO_MOBILE_BACKGROUND_IMAGE,
} from "../data/destinations";
import type {
  AiSearchResponse,
  CurrencyCode,
  DateRange,
  GuestsConfig,
  NavCategory,
} from "../types/booking";
import { HeroNavbar, type AccountModalMode } from "./HeroNavbar";
import { HeroSearchPanel } from "./HeroSearchPanel";

interface HeroSectionProps {
  activeCategory: NavCategory;
  onSelectCategory: (category: NavCategory) => void;
  currency: CurrencyCode;
  onChangeCurrency: (currency: CurrencyCode) => void;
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
  onOpenAccountModal: (mode: AccountModalMode) => void;
}

export function HeroSection({
  activeCategory,
  onSelectCategory,
  currency,
  onChangeCurrency,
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
  onOpenAccountModal,
}: HeroSectionProps) {
  const [bgFailed, setBgFailed] = useState(false);
  const [failedCards, setFailedCards] = useState<Record<string, boolean>>({});

  const isCarRental = activeCategory === "Car rental";
  const backgroundSrc = isCarRental ? CAR_RENTAL_BACKGROUND_IMAGE : HERO_BACKGROUND_IMAGE;

  useEffect(() => {
    setBgFailed(false);
  }, [backgroundSrc]);

  const goaCard = HERO_CARDS[0];
  const parisCard = HERO_CARDS[1];

  const renderPolaroidCard = (card: (typeof HERO_CARDS)[number]) => {
    const imgError = failedCards[card.id];
    return (
      <button
        key={card.id}
        type="button"
        onClick={() => {
          onQueryChange(card.query);
          onSearch(card.query);
        }}
        className={[
          "relative z-10 group w-[148px] lg:w-[172px] xl:w-[186px] rounded-[4px] bg-white p-2.5 pb-3 text-center shadow-[0_14px_30px_rgba(0,20,60,0.3)] transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-white shrink-0",
          card.rotationClass,
        ].join(" ")}
      >
        <div className="aspect-[1/1] w-full overflow-hidden rounded-[2px] bg-[#EBF3FF]">
          {!imgError ? (
            <img
              src={card.image}
              alt={card.name}
              referrerPolicy="no-referrer"
              onError={() =>
                setFailedCards((prev) => ({
                  ...prev,
                  [card.id]: true,
                }))
              }
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#EBF3FF] text-[#003B95]">
              <MapPin className="h-6 w-6" />
            </div>
          )}
        </div>
        <div className="mt-2 font-serif italic text-[19px] leading-none text-[#1F2937]">
          {card.name}
        </div>
      </button>
    );
  };

  return (
    <section
      id="top"
      className="relative z-30 bg-[#003B95] text-white"
      aria-label={isCarRental ? "Hero car rental search" : "Hero stay search"}
    >
      {/* Background: Responsive mobile portrait Santorini image + desktop landscape / Car rental lineup */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {!bgFailed && (
          <picture className="block h-full w-full">
            {!isCarRental && (
              <source
                media="(max-width: 767px)"
                srcSet={HERO_MOBILE_BACKGROUND_IMAGE}
              />
            )}
            <img
              key={backgroundSrc}
              src={backgroundSrc}
              alt={
                isCarRental
                  ? "Coastal road trip lineup of white SUV, black SUV, and silver sedan overlooking the sea"
                  : "Santorini coastline with blue-domed village, bright ocean, and airplane in the sky"
              }
              referrerPolicy="no-referrer"
              onError={() => setBgFailed(true)}
              className="h-full w-full object-cover object-center"
            />
          </picture>
        )}

        {/* Directional deep Booking blue contrast scrim for left-aligned text & navbar */}
        <div
          className="absolute inset-0"
          style={{
            background: isCarRental
              ? "linear-gradient(95deg, rgba(0, 42, 114, 0.86) 0%, rgba(0, 58, 148, 0.56) 40%, rgba(0, 72, 172, 0.14) 72%, rgba(0, 59, 149, 0.08) 100%)"
              : "linear-gradient(95deg, rgba(0, 48, 128, 0.88) 0%, rgba(0, 62, 158, 0.62) 42%, rgba(0, 82, 194, 0.16) 76%, rgba(0, 59, 149, 0.12) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-[120px]"
          style={{
            background:
              "linear-gradient(180deg, rgba(0, 45, 118, 0.72) 0%, rgba(0, 45, 118, 0) 100%)",
          }}
        />
      </div>

      {/* Integrated Booking.com Navbar */}
      <HeroNavbar
        activeCategory={activeCategory}
        onSelectCategory={onSelectCategory}
        currency={currency}
        onChangeCurrency={onChangeCurrency}
        onOpenAccountModal={onOpenAccountModal}
      />

      {/* Hero Centerpiece */}
      <div className="relative z-20 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 pt-8 pb-8 sm:pt-10 sm:pb-9 lg:pt-12 lg:pb-10">
        <div className="relative flex flex-col md:flex-row items-center justify-between gap-6 lg:gap-8 pb-8 sm:pb-10 lg:pb-12">
          {/* Dotted Flight Arc Connecting Goa Polaroid Card to Paris Polaroid Card */}
          {!isCarRental && (
            <svg
              viewBox="0 0 1200 240"
              preserveAspectRatio="none"
              fill="none"
              className="hidden md:block pointer-events-none absolute inset-0 z-0 h-full w-full"
              aria-hidden="true"
            >
              <path
                d="M 165 92 Q 600 -24 1035 92"
                stroke="#FFFFFF"
                strokeOpacity="0.65"
                strokeWidth="2.2"
                strokeDasharray="6 8"
                strokeLinecap="round"
              />
              <circle cx="165" cy="92" r="4" fill="#FFFFFF" fillOpacity="0.85" />
              <circle cx="1035" cy="92" r="4" fill="#FFFFFF" fillOpacity="0.85" />
            </svg>
          )}

          {/* Left Side: Goa Polaroid (stays/flights) + Headline Block */}
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-7 lg:gap-11">
            {!isCarRental && (
              <div className="hidden md:block">
                {renderPolaroidCard(goaCard)}
              </div>
            )}

            <div className="text-center md:text-left">
              <h1 className="text-[44px] sm:text-[54px] lg:text-[64px] font-bold leading-[1.03] tracking-[-0.02em] text-white">
                {isCarRental ? (
                  <>
                    Find your
                    <br />
                    <span className="text-[#8AC8FF]">next</span> drive
                  </>
                ) : (
                  <>
                    Find your
                    <br />
                    <span className="text-[#8AC8FF]">next</span> stay
                  </>
                )}
              </h1>
              <p className="mt-3.5 text-[18px] sm:text-[20px] lg:text-[22px] font-normal leading-[1.38] text-white/95 max-w-[400px] mx-auto md:mx-0">
                {isCarRental
                  ? "Great cars at great prices for every coastal drive and city trip."
                  : "Discover stays that make every journey memorable."}
              </p>
            </div>
          </div>

          {/* Right Side: Paris Polaroid (hidden on Car rental so the 3-car lineup shines unobstructed) */}
          {!isCarRental && (
            <div className="relative z-10 hidden md:block">
              {renderPolaroidCard(parisCard)}
            </div>
          )}
        </div>

        {/* Unified Smart AI Search Bar + Floating AI Trip Finder Dropdown */}
        <HeroSearchPanel
          activeCategory={activeCategory}
          currency={currency}
          query={query}
          onQueryChange={onQueryChange}
          dateRange={dateRange}
          onDateRangeChange={onDateRangeChange}
          guests={guests}
          onGuestsChange={onGuestsChange}
          onSearch={onSearch}
          isSearching={isSearching}
          searchError={searchError}
          searchResults={searchResults}
          onClearResults={onClearResults}
        />
      </div>
    </section>
  );
}
