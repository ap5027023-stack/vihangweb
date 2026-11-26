import { interestOptions, needOptions, paceOptions, walkingOptions } from "@/data/travellerPrefs";

export interface TravellerPrefsValue {
  interests: string[];
  walking: string; // "" means no preference
  pace: string; // "" means no preference
  needs: string[];
}

export const emptyPrefs: TravellerPrefsValue = { interests: [], walking: "", pace: "", needs: [] };

export const prefsCount = (p: TravellerPrefsValue) => p.interests.length + (p.walking ? 1 : 0) + (p.pace ? 1 : 0) + p.needs.length;

/** Places and experiences suggested by the chosen interests (no duplicates, catalog order). */
export function recommend(p: TravellerPrefsValue) {
  const chosen = interestOptions.filter((o) => p.interests.includes(o.id));
  const places = [...new Set(chosen.flatMap((o) => o.places))];
  const experiences = [...new Set(chosen.flatMap((o) => o.experiences))];
  const unmatched = chosen.filter((o) => o.places.length === 0 && o.experiences.length === 0).map((o) => o.label);
  return { places, experiences, unmatched };
}

/** Plain-text lines for the enquiry message. Empty when nothing was chosen. */
export function prefsLines(p: TravellerPrefsValue): string[] {
  if (prefsCount(p) === 0) return [];
  const label = (list: { id: string; label: string }[], id: string) => list.find((o) => o.id === id)?.label;
  const lines = ["Preferences and comfort (optional):"];
  if (p.interests.length) lines.push(`- Interests: ${p.interests.map((i) => label(interestOptions, i)).join(", ")}`);
  if (p.walking) lines.push(`- Walking distance: ${label(walkingOptions, p.walking)}`);
  if (p.pace) lines.push(`- Pace: ${label(paceOptions, p.pace)}`);
  if (p.needs.length) lines.push(`- Needs: ${p.needs.map((n) => label(needOptions, n)).join(", ")}`);
  return lines;
}
