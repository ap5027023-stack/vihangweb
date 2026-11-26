# Vihang for Travellers: Homepage Design Structure and Component Plan

Brand line: "India feels closer with a local friend."
Stack: Next.js (App Router), TypeScript, CSS Modules + global design tokens. No UI library.

## 1. Visual system

| Token | Value | Use |
|---|---|---|
| --ivory | #F7F2E8 | page background |
| --beige | #EBE2D0 | alt sections, borders |
| --forest | #1F3A2E | primary dark sections |
| --charcoal | #1B1B19 | text, footer |
| --terracotta | #C4572F | single energetic accent, CTAs |
| --gold | #B79A5B | thin rules, small details |

Typography: Fraunces (editorial serif, headings), Inter (body). Loaded via next/font.
Rules: small radii (2-4px), hairline rules instead of heavy cards, generous whitespace, no emojis, no gradients except a legibility scrim over photography, no fabricated numbers.

## 2. Photography strategy
No stock images are bundled. Every image slot is driven by `data/*.ts` with an `image` path under `public/images/`. Until real photos are added, `<Photo>` renders a tonal placeholder with a visible "Add photo" caption. Drop real files in and set the path. The hero and each destination need documentary-style, owned or licensed photographs.

## 3. Folder structure
```
app/            layout.tsx, page.tsx, globals via styles/, sitemap, robots, policy pages
components/     Button, Photo, Container, SectionHeading, Reveal, SocialLinks
sections/       Navbar, Hero, WhyUs, ExploreAgra, Experiences, Packages,
                HowItWorks, OurStory, Trust, Testimonials, Contact, Footer
styles/         globals.css (tokens, reset, type), *.module.css per component
data/           site.ts, nav.ts, destinations.ts, experiences.ts, packages.ts,
                principles.ts, steps.ts, policies.ts, testimonials.ts
lib/            whatsapp.ts, format.ts, types.ts
public/images/  (user-supplied photos)
```

## 4. Section map

1. Navbar: sticky, transparent over hero then ivory; mobile slide-down menu; "Plan Your Trip" button.
2. Hero: full-bleed photo slot, scrim, headline, two CTAs, trust line.
3. WhyUs: editorial numbered layout, alternating image/text, no icon cards.
4. ExploreAgra: category filter tabs (Monuments, Markets, Food, Culture), destination rows with location, visitor info, "Explore Place".
5. Experiences: asymmetric grid, each tile with distinct layout weight.
6. Packages: transparent placeholder data, included / not included lists, customization note, booking CTA. Prices flagged as placeholders.
7. HowItWorks: four numbered steps on forest background.
8. OurStory: human copy with no invented history; founder photo slot.
9. Trust: contact identity, policy summaries, included vs third-party, verification checklist with "to be confirmed" states.
10. Testimonials: designed empty state; renders real entries once added to data.
11. Contact: validated form, WhatsApp deep link, "what happens next" steps.
12. Footer: brand, contact, nav, explore links, legal, social.

## 5. Motion
CSS-only reveal on scroll via IntersectionObserver (`Reveal`), hover underline and arrow shifts, mobile menu transition. Respects prefers-reduced-motion.

## 6. Placeholders policy
Anything unconfirmed (phone, email, address, prices, inclusions, policies, authorization status) lives in `data/` and is marked `PLACEHOLDER`. A dev-visible flag `site.isPlaceholderContent` shows a banner in development.


## Update: app-style layout
The homepage is now split into seven short screens (Home, Explore, Experiences, Packages, About, Trust, Contact) switched by a bottom tab bar on phones/tablets and a top nav on desktop, instead of one long scroll. See README.md.
