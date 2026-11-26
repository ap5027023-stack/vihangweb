/**
 * Optional traveller preferences and comfort options.
 * "places" and "experiences" use the slugs in data/destinations.ts and data/experiences.ts.
 * A preference with no matching place or experience is still sent to the team with the enquiry.
 * Nothing here is a factual claim about a place: it only decides what we SUGGEST.
 */
export interface PrefOption {
  id: string;
  label: string;
  places: string[];
  experiences: string[];
}

export const interestOptions: PrefOption[] = [
  { id: "history", label: "History and monuments", places: ["taj-mahal", "agra-fort", "fatehpur-sikri"], experiences: ["heritage"] },
  { id: "photography", label: "Photography", places: ["taj-mahal", "mehtab-bagh"], experiences: ["photography"] },
  { id: "food", label: "Food exploration", places: ["local-food"], experiences: ["food"] },
  { id: "shopping", label: "Shopping", places: ["kinari-bazaar", "sadar-bazaar"], experiences: ["markets"] },
  { id: "nature", label: "Nature and greenery", places: ["mehtab-bagh"], experiences: [] },
  { id: "culture", label: "Culture and music", places: ["craft-culture"], experiences: ["culture"] },
  { id: "adventure", label: "Adventure", places: [], experiences: [] },
  { id: "relaxation", label: "Relaxation", places: ["mehtab-bagh"], experiences: [] },
  { id: "family", label: "Family-friendly experiences", places: [], experiences: [] },
  { id: "budget", label: "Budget experiences", places: [], experiences: [] },
  { id: "luxury", label: "Luxury experiences", places: [], experiences: [] },
];

export const walkingOptions = [
  { id: "short", label: "Short distances" },
  { id: "moderate", label: "Moderate distances" },
  { id: "long", label: "Long distances are fine" },
];

export const paceOptions = [
  { id: "relaxed", label: "Relaxed" },
  { id: "moderate", label: "Moderate" },
  { id: "brisk", label: "Brisk" },
];

/** Tick only what applies. We never assume anyone needs assistance. */
export const needOptions = [
  { id: "breaks", label: "Frequent breaks" },
  { id: "wheelchair", label: "Wheelchair requirements" },
  { id: "stairs", label: "Difficulty with stairs" },
  { id: "stroller", label: "Stroller requirements" },
  { id: "hearing", label: "Hearing assistance" },
  { id: "visual", label: "Visual assistance" },
  { id: "transport", label: "Accessible transport requirements" },
];
