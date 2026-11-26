import { activityInfo, builderConfig, extras, hotels, meals, placeInfo, transport, type RateOption, type Slot, type Unit } from "@/data/builder";
import { destinations } from "@/data/destinations";
import { experiences } from "@/data/experiences";
import { formatPrice } from "@/lib/format";
import { emptyPrefs, prefsLines, type TravellerPrefsValue } from "@/lib/prefs";

export interface Selection {
  destinations: string[];
  travellers: number;
  startDate: string; // yyyy-mm-dd
  days: number;
  activities: string[];
  hotel: string;
  meal: string;
  diet: string[];
  dietNote: string;
  transport: string;
  extras: string[];
  budget: number;
  prefs: TravellerPrefsValue;
}

export const emptySelection: Selection = {
  destinations: [],
  travellers: 2,
  startDate: "",
  days: 3,
  activities: [],
  hotel: "none",
  meal: "none",
  diet: [],
  dietNote: "",
  transport: "none",
  extras: [],
  budget: builderConfig.budget.default,
  prefs: emptyPrefs,
};

export interface CostLine {
  key: string;
  label: string;
  detail: string;
  amount: number;
}

export interface Estimate {
  lines: CostLine[];
  total: number;
  perPerson: number;
  nights: number;
}

export const unitLabel = (o: RateOption): string => {
  const map: Record<Unit, string> = {
    "room-night": "per room, per night",
    "person-day": "per person, per day",
    person: "per person",
    flat: "one-time",
    "vehicle-day": "per vehicle, per day",
  };
  return o.price === 0 ? "" : `${formatPrice(o.price, builderConfig.currency)} ${map[o.unit]}`;
};

const find = (list: RateOption[], id: string) => list.find((o) => o.id === id);
const money = (n: number) => formatPrice(n, builderConfig.currency);

export function estimate(sel: Selection): Estimate {
  const pax = Math.max(1, sel.travellers);
  const days = Math.max(1, sel.days);
  const nights = Math.max(days - 1, 0);
  const lines: CostLine[] = [];
  const add = (key: string, label: string, detail: string, amount: number) => {
    if (amount > 0) lines.push({ key, label, detail, amount });
  };

  add("companion", builderConfig.companion.label, `${days} day${days > 1 ? "s" : ""} × ${money(builderConfig.companion.perDay)}`, builderConfig.companion.perDay * days);

  const acts = sel.activities.filter((a) => activityInfo[a]);
  const actTotal = acts.reduce((sum, a) => sum + activityInfo[a].price * pax, 0);
  add("experiences", `Experiences (${acts.length})`, `${pax} traveller${pax > 1 ? "s" : ""}`, actTotal);

  const hotel = find(hotels, sel.hotel);
  if (hotel && hotel.price > 0 && nights > 0) {
    const rooms = Math.ceil(pax / 2);
    add("hotel", hotel.label, `${rooms} room${rooms > 1 ? "s" : ""} × ${nights} night${nights > 1 ? "s" : ""}`, hotel.price * rooms * nights);
  }

  const meal = find(meals, sel.meal);
  if (meal && meal.price > 0) add("meals", meal.label, `${pax} × ${days} day${days > 1 ? "s" : ""}`, meal.price * pax * days);

  const tr = find(transport, sel.transport);
  if (tr && tr.price > 0) {
    if (tr.unit === "vehicle-day" && tr.capacity) {
      const vehicles = Math.ceil(pax / tr.capacity);
      add("transport", tr.label, `${vehicles} vehicle${vehicles > 1 ? "s" : ""} × ${days} day${days > 1 ? "s" : ""}`, tr.price * vehicles * days);
    } else {
      add("transport", tr.label, "One-time", tr.price);
    }
  }

  for (const id of sel.extras) {
    const ex = find(extras, id);
    if (!ex) continue;
    const qty = ex.unit === "person" ? pax : ex.unit === "person-day" ? pax * days : 1;
    add(`extra-${id}`, ex.label, ex.unit === "flat" ? "One-time" : ex.unit === "person" ? `${pax} traveller${pax > 1 ? "s" : ""}` : `${pax} × ${days} days`, ex.price * qty);
  }

  const total = lines.reduce((s, l) => s + l.amount, 0);
  return { lines, total, perPerson: Math.round(total / pax), nights };
}

/* ---------------- itinerary ---------------- */

export interface ItineraryItem {
  id: string;
  title: string;
  kind: "place" | "experience";
  slot: Slot;
  slug?: string;
}
export interface ItineraryDay {
  n: number;
  dateLabel?: string;
  items: ItineraryItem[];
}
export interface Itinerary {
  days: ItineraryDay[];
  warnings: string[];
  /** Places that have a pin on the map, in visiting order. */
  route: { slug: string; name: string }[];
}

const CAP = 3;
const SLOTS: Slot[] = ["Morning", "Afternoon", "Evening"];

export function addDays(iso: string, n: number): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, m - 1, d + n);
  return Number.isNaN(dt.getTime()) ? null : dt;
}

export const fmtDate = (d: Date, long = false) =>
  d.toLocaleDateString("en-IN", long ? { weekday: "long", day: "numeric", month: "long", year: "numeric" } : { weekday: "short", day: "numeric", month: "short" });

interface Raw {
  id: string;
  title: string;
  kind: "place" | "experience";
  slug?: string;
  slot?: Slot;
}

export function buildItinerary(sel: Selection): Itinerary {
  const total = Math.max(1, sel.days);
  const buckets: { items: Raw[]; load: number }[] = Array.from({ length: total }, () => ({ items: [], load: 0 }));
  const warnings: string[] = [];

  const places = sel.destinations
    .map((slug) => ({ slug, info: placeInfo[slug], dest: destinations.find((d) => d.slug === slug) }))
    .filter((p) => p.info && p.dest)
    .sort((a, b) => a.info.order - b.info.order);

  const placeWeight = places.reduce((s, p) => s + p.info.weight, 0);
  const target = Math.min(CAP, Math.max(1, Math.ceil(placeWeight / total)));

  let d = 0;
  let overflow = false;
  for (const p of places) {
    if (buckets[d].load > 0 && buckets[d].load + p.info.weight > target && d < total - 1) d++;
    if (buckets[d].load + p.info.weight > CAP) overflow = true;
    buckets[d].items.push({ id: `p-${p.slug}`, title: p.dest!.name, kind: "place", slug: p.slug, slot: p.info.slot });
    buckets[d].load += p.info.weight;
  }

  const acts = sel.activities
    .map((id) => ({ id, info: activityInfo[id], exp: experiences.find((e) => e.slug === id) }))
    .filter((a) => a.info && a.exp)
    .sort((a, b) => b.info.weight - a.info.weight);

  for (const a of acts) {
    const score = (i: number) => {
      const related = a.info.related?.some((r) => buckets[i].items.some((it) => it.slug === r)) ? -10 : 0;
      return related + buckets[i].load * 2 + i * 0.01;
    };
    const order = buckets.map((_, i) => i).sort((x, y) => score(x) - score(y));
    let pick = order.find((i) => buckets[i].load + a.info.weight <= CAP);
    if (pick === undefined) {
      pick = order[0];
      overflow = true;
    }
    buckets[pick].items.push({ id: `e-${a.id}`, title: a.exp!.title, kind: "experience", slot: a.info.slot });
    buckets[pick].load += a.info.weight;
  }

  if (overflow) warnings.push("Some days are very full. Add a day or remove a place or experience for a more relaxed pace.");

  const outDays: ItineraryDay[] = buckets.map((b, i) => {
    const used = new Set(b.items.map((it) => it.slot).filter(Boolean) as Slot[]);
    const free = SLOTS.filter((s) => !used.has(s));
    const pool = free.length ? free : SLOTS;
    let k = 0;
    const items: ItineraryItem[] = b.items.map((it) => ({
      id: it.id,
      title: it.title,
      kind: it.kind,
      slug: it.slug,
      slot: it.slot ?? pool[k++ % pool.length],
    }));
    items.sort((x, y) => SLOTS.indexOf(x.slot) - SLOTS.indexOf(y.slot));
    const dt = addDays(sel.startDate, i);
    return { n: i + 1, dateLabel: dt ? fmtDate(dt) : undefined, items };
  });

  const route = outDays
    .flatMap((day) => day.items)
    .filter((it) => it.slug && (placeInfo[it.slug].map || placeInfo[it.slug].offMap))
    .map((it) => ({ slug: it.slug!, name: it.title }));

  return { days: outDays, warnings, route };
}

/* ---------------- enquiry text ---------------- */

export function enquiryMessage(
  sel: Selection,
  est: Estimate,
  plan: Itinerary,
  contact: { name: string; email: string; whatsapp: string; note: string },
): string {
  const label = (list: RateOption[], id: string) => find(list, id)?.label ?? "-";
  const end = addDays(sel.startDate, sel.days - 1);
  const start = addDays(sel.startDate, 0);
  const lines: string[] = [
    "Hello, I would like to enquire about a custom Agra package.",
    "",
    `Name: ${contact.name}`,
    `Email: ${contact.email}`,
    `WhatsApp: ${contact.whatsapp}`,
    "",
    `Travellers: ${sel.travellers}`,
    `Dates: ${start ? fmtDate(start) : "-"} to ${end ? fmtDate(end) : "-"} (${sel.days} day${sel.days > 1 ? "s" : ""})`,
    `Hotel: ${label(hotels, sel.hotel)}`,
    `Meals: ${label(meals, sel.meal)}${sel.diet.length ? `; diet: ${sel.diet.join(", ")}` : ""}${sel.dietNote ? `; note: ${sel.dietNote}` : ""}`,
    `Transport: ${label(transport, sel.transport)}`,
    `Extras: ${sel.extras.length ? sel.extras.map((e) => label(extras, e)).join(", ") : "None"}`,
    "",
    "Itinerary:",
    ...plan.days.map((day) => `Day ${day.n}${day.dateLabel ? ` (${day.dateLabel})` : ""}: ${day.items.length ? day.items.map((i) => `${i.title} [${i.slot}]`).join("; ") : "Flexible day"}`),
    "",
    ...(prefsLines(sel.prefs).length ? [...prefsLines(sel.prefs), ""] : []),
    `My budget: ${money(sel.budget)}`,
    `Estimate shown: ${money(est.total)} (${money(est.perPerson)} per person)${builderConfig.ratesArePlaceholder ? " - indicative only, not a quote" : ""}`,
  ];
  if (contact.note.trim()) lines.push("", `Note: ${contact.note.trim()}`);
  return lines.join("\n");
}
