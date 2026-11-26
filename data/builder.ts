/**
 * Editable catalog for "Create Your Own Package".
 *
 * IMPORTANT: every rate below is a SAMPLE placeholder so the live estimate can work.
 * Replace them with your confirmed prices, then set ratesArePlaceholder to false.
 * Place names and experience names come from data/destinations.ts and data/experiences.ts.
 */
export type Unit = "room-night" | "person-day" | "person" | "flat" | "vehicle-day";
export type Slot = "Morning" | "Afternoon" | "Evening";

export interface RateOption {
  id: string;
  label: string;
  detail: string;
  price: number;
  unit: Unit;
  /** Seats per vehicle (transport only). */
  capacity?: number;
}

export const builderConfig = {
  currency: "INR",
  /** Shows a "sample rates" badge in the interface while true. */
  ratesArePlaceholder: true,
  maxTravellers: 30,
  maxDays: 14,
  /** Local companion and trip planning, charged per day for the whole group. */
  companion: { label: "Local companion and planning", perDay: 2500 },
  budget: { min: 5000, max: 300000, step: 1000, default: 50000 },
};

/** How each place behaves in the itinerary and where it sits on the schematic map. */
export const placeInfo: Record<
  string,
  { order: number; weight: number; map?: { x: number; y: number }; offMap?: boolean; slot?: Slot }
> = {
  "kinari-bazaar": { order: 1, weight: 1, map: { x: 74, y: 140 } },
  "sadar-bazaar": { order: 2, weight: 1, map: { x: 112, y: 222 } },
  "agra-fort": { order: 3, weight: 1, map: { x: 160, y: 136 } },
  "taj-mahal": { order: 4, weight: 1, map: { x: 252, y: 206 }, slot: "Morning" },
  "mehtab-bagh": { order: 5, weight: 1, map: { x: 292, y: 150 }, slot: "Evening" },
  "fatehpur-sikri": { order: 6, weight: 2, offMap: true },
  "local-food": { order: 7, weight: 1, slot: "Evening" },
  "craft-culture": { order: 8, weight: 1, slot: "Afternoon" },
};

/** Rates and itinerary behaviour for each experience (matched by slug in data/experiences.ts). */
export const activityInfo: Record<
  string,
  { price: number; weight: number; slot?: Slot; related?: string[] }
> = {
  heritage: { price: 800, weight: 1, related: ["agra-fort", "taj-mahal", "fatehpur-sikri"] },
  food: { price: 1200, weight: 1, slot: "Evening", related: ["local-food", "kinari-bazaar"] },
  culture: { price: 1000, weight: 1, slot: "Evening", related: ["craft-culture"] },
  markets: { price: 600, weight: 1, related: ["kinari-bazaar", "sadar-bazaar"] },
  photography: { price: 1500, weight: 1, slot: "Morning", related: ["taj-mahal", "mehtab-bagh"] },
  "city-tours": { price: 700, weight: 1, related: ["agra-fort", "kinari-bazaar"] },
  "full-day": { price: 2500, weight: 3 },
};

export const hotels: RateOption[] = [
  { id: "none", label: "No hotel needed", detail: "I have my own stay", price: 0, unit: "room-night" },
  { id: "budget", label: "Budget stay", detail: "Simple, clean and central", price: 2000, unit: "room-night" },
  { id: "comfort", label: "Comfort stay", detail: "Comfortable mid-range hotel", price: 4500, unit: "room-night" },
  { id: "premium", label: "Premium stay", detail: "Upscale hotel with more service", price: 9000, unit: "room-night" },
];

export const meals: RateOption[] = [
  { id: "none", label: "No meals included", detail: "I will eat on my own", price: 0, unit: "person-day" },
  { id: "breakfast", label: "Breakfast", detail: "Daily breakfast", price: 400, unit: "person-day" },
  { id: "half", label: "Breakfast and dinner", detail: "Two meals a day", price: 1100, unit: "person-day" },
  { id: "full", label: "All meals", detail: "Breakfast, lunch and dinner", price: 1700, unit: "person-day" },
];

export const dietOptions = ["Vegetarian", "Vegan", "Jain", "Halal", "Gluten-free", "No spicy food"];

export const transport: RateOption[] = [
  { id: "none", label: "No transport needed", detail: "I will arrange my own", price: 0, unit: "flat" },
  { id: "transfers", label: "Station or airport transfers", detail: "Pick-up and drop for the group", price: 2000, unit: "flat" },
  { id: "car", label: "Private AC car", detail: "For the whole trip, up to 4 travellers", price: 3500, unit: "vehicle-day", capacity: 4 },
  { id: "van", label: "Private AC van", detail: "For the whole trip, up to 10 travellers", price: 6000, unit: "vehicle-day", capacity: 10 },
];

export const extras: RateOption[] = [
  { id: "sim", label: "Local SIM or eSIM", detail: "Stay connected", price: 400, unit: "person" },
  { id: "insurance", label: "Travel insurance help", detail: "We help you arrange cover", price: 600, unit: "person" },
  { id: "photographer", label: "Photographer (2 hours)", detail: "Portraits at a place you choose", price: 3500, unit: "flat" },
  { id: "water", label: "Water and snack kit", detail: "Every day of the trip", price: 250, unit: "person-day" },
  { id: "sunkit", label: "Sun and dust kit", detail: "Cap, scarf and sanitiser", price: 300, unit: "person" },
];
