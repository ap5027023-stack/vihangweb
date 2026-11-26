import type { Category, Destination } from "@/lib/types";

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "monuments", label: "Monuments" },
  { id: "markets", label: "Markets" },
  { id: "food", label: "Food" },
  { id: "culture", label: "Culture and craft" },
];

/**
 * Visitor information changes (timings, ticket prices, closure days).
 * Confirm every line against official sources before launch.
 */
export const destinations: Destination[] = [
  {
    slug: "taj-mahal",
    name: "Taj Mahal",
    category: "monuments",
    location: "Southern bank of the Yamuna, Agra",
    description:
      "The white-marble mausoleum built by Shah Jahan, best understood slowly: the gardens, the inlay work and the changing light.",
    visitorInfo: [
      "Usually closed on Fridays for general visitors: confirm before travel.",
      "[Opening hours and ticket details: confirm from official source]",
    ],
    image: "/images/taj-mahal-reflection.jpg",
    imageAlt: "The Taj Mahal and its reflecting pool",
  },
  {
    slug: "agra-fort",
    name: "Agra Fort",
    category: "monuments",
    location: "Along the Yamuna, north of the Taj Mahal",
    description:
      "A red-sandstone Mughal fort-palace with courtyards, halls and river views that tell the story of the empire's seat of power.",
    visitorInfo: ["[Opening hours and ticket details: confirm from official source]"],
    image: "",
    imageAlt: "Red sandstone walls of Agra Fort",
  },
  {
    slug: "fatehpur-sikri",
    name: "Fatehpur Sikri",
    category: "monuments",
    location: "Outside Agra: confirm distance and travel time",
    description:
      "A planned Mughal capital that was later abandoned: palaces, courtyards and a great mosque in warm sandstone.",
    visitorInfo: [
      "Usually visited as a half-day trip from Agra.",
      "[Transport and entry details: confirm]",
    ],
    image: "",
    imageAlt: "Courtyard at Fatehpur Sikri",
  },
  {
    slug: "mehtab-bagh",
    name: "Mehtab Bagh",
    category: "monuments",
    location: "Opposite bank of the Yamuna",
    description:
      "A garden facing the Taj Mahal from across the river, popular for a quieter view and for photography near sunset.",
    visitorInfo: ["[Opening hours and ticket details: confirm from official source]"],
    image: "/images/taj-mahal-riverside-sunset.jpg",
    imageAlt: "The Taj Mahal and a neighbouring monument seen across the riverbank at sunset",
  },
  {
    slug: "kinari-bazaar",
    name: "Kinari Bazaar",
    category: "markets",
    location: "Old city, Agra",
    description:
      "A busy old-city market of trims, textiles, wedding goods and everyday trade, best explored on foot with someone who knows the lanes.",
    visitorInfo: ["[Best visiting hours and market closure day: confirm]"],
    image: "/images/agra-street-walk.jpg",
    imageAlt: "A busy market street in Agra with a red sandstone mosque in the background",
  },
  {
    slug: "sadar-bazaar",
    name: "Sadar Bazaar",
    category: "markets",
    location: "Agra Cantonment area",
    description:
      "A long-established shopping street for clothing, leather, snacks and souvenirs, with lively evening energy.",
    visitorInfo: ["[Best visiting hours and market closure day: confirm]"],
    image: "",
    imageAlt: "Shopfronts in Sadar Bazaar",
  },
  {
    slug: "local-food",
    name: "Local food destinations",
    category: "food",
    location: "Various neighbourhoods: stops to be confirmed",
    description:
      "Agra's street snacks, sweets and everyday meals, chosen for flavour and hygiene, with dietary needs respected.",
    visitorInfo: [
      "[List of partner food stops: add only real, confirmed places]",
      "Tell us about allergies and dietary preferences when you enquire.",
    ],
    image: "",
    imageAlt: "A plate of local Agra street food",
  },
  {
    slug: "craft-culture",
    name: "Cultural and handicraft experiences",
    category: "culture",
    location: "Workshops and neighbourhoods: to be confirmed",
    description:
      "Meet craftspeople, see traditional techniques up close and learn how skills are carried on across generations.",
    visitorInfo: ["[Workshop partners and what guests can do: add only real, confirmed partners]"],
    image: "",
    imageAlt: "A craftsperson at work in an Agra workshop",
  },
];
