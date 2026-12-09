export type NavCategory =
  | "Stays"
  | "Flights"
  | "Flight + Hotel"
  | "Car rental"
  | "Attractions"
  | "Transfers";

export type CurrencyCode = "INR" | "USD" | "EUR" | "GBP";

export interface DestinationCardItem {
  id: string;
  name: string;
  priceInr: number;
  image?: string;
  defaultQuery: string;
  customArtwork?: "new-york";
}

export interface GuestsConfig {
  adults: number;
  children: number;
  rooms: number;
}

export interface DateRange {
  checkIn: Date | null;
  checkOut: Date | null;
}

export interface ParsedTripIntent {
  destination: string;
  maxBudgetPerNight: string;
  vibeSummary: string;
  keyAmenities: string[];
  daysLabel?: string;
}

export interface ItineraryStep {
  dayLabel: string;
  activity: string;
}

export interface StayResult {
  id: string;
  name: string;
  neighborhood: string;
  distanceLabel: string;
  ratingScore: number;
  ratingWord: string;
  reviewCount: number;
  pricePerNight: number;
  currencyCode: string;
  highlights: string[];
  cancellationNote: string;
}

export interface AiSearchResponse {
  parsedIntent: ParsedTripIntent;
  quickItinerary?: ItineraryStep[];
  results: StayResult[];
}
