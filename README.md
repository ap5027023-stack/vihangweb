# Vihang for Travellers: Agra travel experience website

Next.js (App Router) + TypeScript + CSS Modules.

## Run
```
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Edit content (no code changes needed)
All copy and business details live in `data/`:
- `site.ts`: brand, contact, hero, story, guide-authorization flag
- `destinations.ts`, `experiences.ts`, `packages.ts`, `principles.ts`, `steps.ts`
- `testimonials.ts`: leave empty until real, permitted feedback exists
- `policies.ts`: draft outlines, not legal text

Everything marked `[to be added]`, `PLACEHOLDER` or `to be confirmed` must be replaced before launch.
Then set `site.isPlaceholderContent = false` in `data/site.ts` to remove the draft banner.

## Photos
No stock photos are bundled. Put real photographs in `public/images/` and set the `image` path in the
matching `data/` entry (for example `"/images/taj-mahal.jpg"`). Until then, a labelled placeholder shows.
The hero image is `site.hero.image`.

## Inquiry form
The form has no server. Submitting opens WhatsApp (or the email app) with the details pre-filled,
using the number and email in `data/site.ts`. Add an API route later if you want server-side storage.

## Quick start for non-developers
1. Install Node.js (LTS version) from https://nodejs.org
2. Unzip this folder, open a terminal inside it
3. Run `npm install` (first time only), then `npm run dev`
4. Open http://localhost:3000 in your browser

## Layout (phone, tablet, desktop)
The site is built like an app, not one long page. Each tab is one short screen:
Home, Explore, Experiences, Packages, About, Trust, Contact.
- Phone / tablet: top bar + bottom tab bar (reachable with one thumb), swipeable card rows, tap-to-expand details, a "More" sheet.
- Desktop: top navigation, cards become grids, footer appears.
- All content is in the HTML at all times, so search engines see everything. Tabs are plain `#links`, so back button and shared links work (for example `/#packages`).
- Screens live in `sections/*View.tsx`; the shell is `sections/AppShell.tsx`; tab list is `data/nav.ts`.

## Create Your Own Package (Packages page only)
At the end of the Packages screen there is a "Create Your Own Package" button. It opens a step-by-step builder
(places, travellers and dates, experiences, hotel and food, transport and extras, budget), then shows a live estimate,
a draft itinerary and a schematic Agra map, and sends the result as a booking enquiry (WhatsApp or email).
- Button and panel: `sections/CustomPackageCta.tsx`, `sections/builder/*`
- Rates and options (EDIT THESE): `data/builder.ts`. All rates are SAMPLE placeholders. Replace them, then set `ratesArePlaceholder` to `false`.
- Estimate, itinerary and enquiry text logic: `lib/builder.ts`
- Existing package cards (`data/packages.ts`, `sections/PackagesView.tsx`) are unchanged except for the button underneath them.
