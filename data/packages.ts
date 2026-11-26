import type { TravelPackage } from "@/lib/types";

/**
 * ALL PACKAGE DETAILS ARE PLACEHOLDERS. Prices are null so the site shows
 * "Price to be confirmed" instead of any invented number. Replace amounts, durations,
 * inclusions and exclusions with confirmed information.
 */
const placeholderPrice = {
  amount: null,
  currency: "INR",
  per: "per person",
  isPlaceholder: true,
} as const;

export const packages: TravelPackage[] = [
  {
    slug: "agra-in-a-day",
    name: "Agra in a Day",
    duration: "[Duration: to be confirmed]",
    summary: "A focused day covering the essential sights with context and breathing room.",
    activities: ["[Activity 1: to be confirmed]", "[Activity 2: to be confirmed]", "[Activity 3: to be confirmed]"],
    startingPrice: placeholderPrice,
    included: ["[Inclusion: to be confirmed]", "[Inclusion: to be confirmed]"],
    notIncluded: [
      "Monument entry tickets (third party): confirm",
      "[Exclusion: to be confirmed]",
    ],
    customisable: true,
    image: "",
    imageAlt: "A day itinerary across Agra's main sights",
  },
  {
    slug: "heritage-and-flavours",
    name: "Heritage and Flavours",
    duration: "[Duration: to be confirmed]",
    summary: "History in the morning, food and bazaars in the afternoon.",
    activities: ["[Activity 1: to be confirmed]", "[Activity 2: to be confirmed]", "[Activity 3: to be confirmed]"],
    startingPrice: placeholderPrice,
    included: ["[Inclusion: to be confirmed]", "[Inclusion: to be confirmed]"],
    notIncluded: ["Meals beyond tastings (third party): confirm", "[Exclusion: to be confirmed]"],
    customisable: true,
    image: "",
    imageAlt: "Food and heritage stops across Agra",
  },
  {
    slug: "agra-your-way",
    name: "Agra, Your Way",
    duration: "[Flexible: to be confirmed]",
    summary: "A fully personalized plan shaped around your interests, comfort and budget.",
    activities: ["Planned together after your inquiry"],
    startingPrice: placeholderPrice,
    included: ["Personalized planning and clear communication (confirm scope)"],
    notIncluded: ["Third-party services are itemized separately in your plan"],
    customisable: true,
    image: "",
    imageAlt: "A traveller planning a custom trip",
  },
];
