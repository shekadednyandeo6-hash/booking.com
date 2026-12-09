import { useState } from "react";
import { AccountModal } from "./components/AccountModal";
import type { AccountModalMode } from "./components/HeroNavbar";
import { HeroSection } from "./components/HeroSection";
import { PopularDestinationsSection } from "./components/PopularDestinationsSection";
import type {
  AiSearchResponse,
  CurrencyCode,
  DateRange,
  GuestsConfig,
  NavCategory,
} from "./types/booking";

export default function App() {
  const [activeCategory, setActiveCategory] = useState<NavCategory>("Stays");
  const [currency, setCurrency] = useState<CurrencyCode>("INR");
  const [query, setQuery] = useState("");
  const [dateRange, setDateRange] = useState<DateRange>({
    checkIn: null,
    checkOut: null,
  });
  const [guests, setGuests] = useState<GuestsConfig>({
    adults: 2,
    children: 0,
    rooms: 1,
  });

  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [searchResults, setSearchResults] = useState<AiSearchResponse | null>(null);
  const [accountModalMode, setAccountModalMode] = useState<AccountModalMode>(null);

  const handleSearch = async (overrideQuery?: string) => {
    const activeQuery = (overrideQuery ?? query).trim();
    const effectiveQuery =
      activeQuery ||
      (activeCategory === "Car rental"
        ? "Automatic compact SUV pickup at Goa Airport under ₹3k/day"
        : "Quiet beach stay in Goa for 3 nights under ₹6k, good Wi-Fi");
    if (!activeQuery) {
      setQuery(effectiveQuery);
    }

    setIsSearching(true);
    setSearchError(null);

    try {
      const response = await fetch("/api/ai-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: effectiveQuery,
          category: activeCategory,
          checkIn: dateRange.checkIn ? dateRange.checkIn.toISOString().slice(0, 10) : "",
          checkOut: dateRange.checkOut ? dateRange.checkOut.toISOString().slice(0, 10) : "",
          adults: guests.adults,
          children: guests.children,
          rooms: guests.rooms,
          currency,
        }),
      });

      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload?.error || "Unable to complete search.");
      }
      setSearchResults(payload as AiSearchResponse);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unable to complete search.";
      setSearchError(msg);
      setSearchResults(null);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#262626]">
      <main>
        <HeroSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          currency={currency}
          onChangeCurrency={setCurrency}
          query={query}
          onQueryChange={setQuery}
          dateRange={dateRange}
          onDateRangeChange={setDateRange}
          guests={guests}
          onGuestsChange={setGuests}
          onSearch={handleSearch}
          isSearching={isSearching}
          searchError={searchError}
          searchResults={searchResults}
          onClearResults={() => {
            setSearchResults(null);
            setSearchError(null);
          }}
          onOpenAccountModal={setAccountModalMode}
        />

        <PopularDestinationsSection
          currency={currency}
          onSelectDestination={(destQuery) => {
            setQuery(destQuery);
            handleSearch(destQuery);
          }}
        />
      </main>

      <AccountModal
        mode={accountModalMode}
        onClose={() => setAccountModalMode(null)}
      />
    </div>
  );
}
