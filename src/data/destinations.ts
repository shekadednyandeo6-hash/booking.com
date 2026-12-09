import type { CurrencyCode, DestinationCardItem, NavCategory } from "../types/booking";

export const HERO_BACKGROUND_IMAGE = "/assets/aistudio/image_f4646c60.png";
export const HERO_MOBILE_BACKGROUND_IMAGE =
  "/assets/aistudio/Santorini_Skies_and_Sea_56fc5ec3.png";
export const CAR_RENTAL_BACKGROUND_IMAGE =
  "/assets/aistudio/Coastal_Road_Trip_Car_Lineup_fe565c2d.png";

export const HERO_CARDS: Array<{
  id: string;
  name: string;
  image: string;
  query: string;
  rotationClass: string;
}> = [
  {
    id: "goa-card",
    name: "Goa",
    image: "/src/assets/images/card_goa_beach_1796793583617.jpg",
    query: "Quiet beach stay in Goa for 3 nights under ₹6k",
    rotationClass: "-rotate-[9deg]",
  },
  {
    id: "paris-card",
    name: "Paris",
    image: "/src/assets/images/card_paris_seine_1796793582077.jpg",
    query: "Boutique stay in Paris near the Seine",
    rotationClass: "rotate-[9deg]",
  },
];

export const POPULAR_DESTINATION_CARDS: DestinationCardItem[] = [
  {
    id: "paris",
    name: "Paris",
    priceInr: 8837,
    image: "/src/assets/images/card_paris_seine_1796793582077.jpg",
    defaultQuery: "Boutique hotel in central Paris near the Eiffel Tower",
  },
  {
    id: "dubai",
    name: "Dubai",
    priceInr: 14439,
    image: "/src/assets/images/thumb_dubai_skyline_1796793582085.jpg",
    defaultQuery: "Waterfront hotel in Dubai Marina with beach access",
  },
  {
    id: "bali",
    name: "Bali",
    priceInr: 12337,
    image: "/src/assets/images/thumb_bali_temple_1796793582084.jpg",
    defaultQuery: "Peaceful villa in Ubud Bali with pool and breakfast",
  },
  {
    id: "new-york",
    name: "New York",
    priceInr: 16750,
    customArtwork: "new-york",
    defaultQuery: "Central Manhattan hotel in New York near subway",
  },
];

export const EXTRA_DESTINATION_CARDS: DestinationCardItem[] = [
  {
    id: "goa",
    name: "Goa",
    priceInr: 5499,
    image: "/src/assets/images/card_goa_beach_1796793583617.jpg",
    defaultQuery: "Quiet beach stay in Goa for 3 nights under ₹6k",
  },
  {
    id: "manali",
    name: "Manali",
    priceInr: 4290,
    image: "/src/assets/images/thumb_manali_valley_1796793581566.jpg",
    defaultQuery: "Mountain cabin in Manali with valley view",
  },
];

export const SMART_SEARCH_SUGGESTIONS: Array<{
  label: string;
  query: string;
}> = [
  {
    label: "Goa · Beach & Wi-Fi",
    query: "Quiet beach stay in Goa for 3 nights under ₹6k with good Wi-Fi",
  },
  {
    label: "Paris · Near Seine",
    query: "Walkable boutique hotel in Paris near the Seine under ₹12k",
  },
  {
    label: "Bali · Ubud Villa",
    query: "Peaceful villa in Ubud Bali with pool and breakfast",
  },
  {
    label: "Manali · Mountain View",
    query: "Cozy mountain cabin in Manali with valley view under ₹5k",
  },
];

export const CAR_RENTAL_SUGGESTIONS: Array<{
  label: string;
  query: string;
}> = [
  {
    label: "Goa · Compact SUV",
    query: "Automatic compact SUV pickup at Goa Airport under ₹3k/day",
  },
  {
    label: "Coastal · Hybrid Sedan",
    query: "Fuel-efficient automatic sedan for 3-day coastal road trip",
  },
  {
    label: "Dubai · Family SUV",
    query: "7-seater automatic SUV in Dubai Marina with full insurance",
  },
  {
    label: "Manali · 4x4 Mountain SUV",
    query: "4x4 SUV rental from Chandigarh to Manali with unlimited km",
  },
];

export const DESTINATION_PHOTOS: Array<{ match: string; image: string }> = [
  { match: "goa", image: "/src/assets/images/card_goa_beach_1796793583617.jpg" },
  { match: "paris", image: "/src/assets/images/card_paris_seine_1796793582077.jpg" },
  { match: "bali", image: "/src/assets/images/thumb_bali_temple_1796793582084.jpg" },
  { match: "manali", image: "/src/assets/images/thumb_manali_valley_1796793581566.jpg" },
  { match: "dubai", image: "/src/assets/images/thumb_dubai_skyline_1796793582085.jpg" },
];

export function resolveDestinationPhoto(destinationOrQuery: string, index = 0): string {
  const lower = destinationOrQuery.toLowerCase();
  const matched = DESTINATION_PHOTOS.find((item) => lower.includes(item.match));
  if (matched) return matched.image;
  const fallbackPool = [
    "/src/assets/images/card_goa_beach_1796793583617.jpg",
    "/src/assets/images/thumb_bali_temple_1796793582084.jpg",
    "/src/assets/images/card_paris_seine_1796793582077.jpg",
    "/src/assets/images/thumb_dubai_skyline_1796793582085.jpg",
  ];
  return fallbackPool[index % fallbackPool.length];
}

export const CURRENCIES: Array<{
  code: CurrencyCode;
  symbol: string;
  label: string;
  rateFromInr: number;
}> = [
  { code: "INR", symbol: "₹", label: "Indian Rupee", rateFromInr: 1 },
  { code: "USD", symbol: "$", label: "US Dollar", rateFromInr: 0.012 },
  { code: "EUR", symbol: "€", label: "Euro", rateFromInr: 0.011 },
  { code: "GBP", symbol: "£", label: "British Pound", rateFromInr: 0.0094 },
];

export function formatPriceFromInr(priceInr: number, currency: CurrencyCode): string {
  const meta = CURRENCIES.find((c) => c.code === currency) ?? CURRENCIES[0];
  const converted = Math.round(priceInr * meta.rateFromInr);
  return `${meta.symbol}${converted.toLocaleString()}`;
}

export const CATEGORY_PLACEHOLDERS: Record<NavCategory, string> = {
  Stays: 'Where or what vibe? e.g. "Quiet beach stay in Goa under ₹6k"',
  Flights: 'Where to? e.g. "Direct morning flight from Mumbai to Goa"',
  "Flight + Hotel": 'Describe trip e.g. "4-night Bali stay with flights"',
  "Car rental": 'Pick-up & car e.g. "Automatic SUV at Goa Airport"',
  Attractions: 'City or vibe e.g. "Seine river cruise & Louvre in Paris"',
  Transfers: 'Route e.g. "Private airport transfer to Dubai Marina"',
};
