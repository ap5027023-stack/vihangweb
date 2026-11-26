import type { IconName } from "@/components/Icon";

export type ViewId = "home" | "explore" | "experiences" | "packages" | "about" | "trust" | "contact";

export const viewMeta: Record<ViewId, { label: string; icon: IconName }> = {
  home: { label: "Home", icon: "home" },
  explore: { label: "Explore Agra", icon: "compass" },
  experiences: { label: "Experiences", icon: "flag" },
  packages: { label: "Packages", icon: "bag" },
  about: { label: "About Us", icon: "users" },
  trust: { label: "Trust", icon: "shield" },
  contact: { label: "Contact", icon: "phone" },
};

/** Bottom tab bar (phone and tablet). The middle item is the raised "Plan" button. */
export const bottomTabs: { id: ViewId; label: string; icon: IconName; center?: boolean }[] = [
  { id: "home", label: "Home", icon: "home" },
  { id: "explore", label: "Explore", icon: "compass" },
  { id: "contact", label: "Plan", icon: "chat", center: true },
  { id: "experiences", label: "Experiences", icon: "flag" },
  { id: "packages", label: "Packages", icon: "bag" },
];

/** Top navigation (desktop). */
export const desktopTabs: ViewId[] = ["home", "explore", "experiences", "packages", "about", "contact"];

/** Old anchor names still work, for example #story or #how. */
export const hashAlias: Record<string, ViewId> = {
  home: "home",
  top: "home",
  explore: "explore",
  experiences: "experiences",
  packages: "packages",
  about: "about",
  story: "about",
  why: "about",
  trust: "trust",
  testimonials: "trust",
  contact: "contact",
  plan: "contact",
};

export const legalLinks = [
  { label: "Terms and Conditions", href: "/policies/terms" },
  { label: "Privacy Policy", href: "/policies/privacy" },
  { label: "Cancellation Policy", href: "/policies/cancellation" },
] as const;
