export type Category = "monuments" | "markets" | "food" | "culture";

export interface Destination {
  slug: string;
  name: string;
  category: Category;
  /** Short neighbourhood / area description, confirm before launch. */
  location: string;
  description: string;
  /** Visitor info lines. Timings, fees and closures change: confirm before publishing. */
  visitorInfo: string[];
  /** Path under /public, e.g. "/images/taj-mahal.jpg". Leave empty to show the placeholder. */
  image?: string;
  imageAlt: string;
}

export interface Experience {
  slug: string;
  title: string;
  kicker: string;
  description: string;
  /** Layout weight in the experience grid. */
  size: "wide" | "tall" | "standard";
  image?: string;
  imageAlt: string;
}

export interface TravelPackage {
  slug: string;
  name: string;
  duration: string;
  summary: string;
  activities: string[];
  /** All amounts are editable placeholders until confirmed by the business. */
  startingPrice: { amount: number | null; currency: string; per: string; isPlaceholder: boolean };
  included: string[];
  notIncluded: string[];
  customisable: boolean;
  image?: string;
  imageAlt: string;
}

export interface Principle {
  title: string;
  body: string;
  image?: string;
  imageAlt: string;
}

export interface Step {
  title: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  origin?: string;
  /** Must be true only when the guest gave written permission. */
  permissionConfirmed: boolean;
}

export interface PolicySection {
  heading: string;
  body: string;
}

export interface Policy {
  slug: "terms" | "privacy" | "cancellation";
  title: string;
  /** True until the business has reviewed and approved the wording. */
  isDraft: boolean;
  intro: string;
  sections: PolicySection[];
}
