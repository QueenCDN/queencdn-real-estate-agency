# Haven Estates — Real Estate Agency Website

A dark, warm and human website for a real estate agency selling and renting homes by the sea in Limassol, Cyprus. It is built around what buyers from abroad actually ask first: how far is the sea, what does it really cost, what is the district like, and who will help with the paperwork. Every home has its own page, the catalogue filters update as you go, and all homes are on one map.

> Portfolio project by **queencdn**. "Haven Estates" is a fictional brand created for demonstration purposes. Photos: Unsplash (see `docs/photos.md`).

**Live site:** https://queencdn.github.io/queencdn-real-estate-agency/

## Design

"Evenings in Limassol": night-sea backgrounds, warm sand text and one sunset accent. Instrument Serif for headlines and prices, Manrope for text. Golden-hour photos with people living in the homes, a search you can read as a sentence, districts as points on a drawn coastline, client stories with real numbers. Agents appear only on their own page, the home page is about homes and life by the sea.

## Pages

| Page | Description |
|------|-------------|
| Home | Hero with a sentence search ("I want to *buy* a *villa* in *Agios Tychonas* up to *€2.5M*") and a live counter, new home of the week, "Today in Limassol", recent deals strip, selected homes, districts on a coastline with "a day in the district", client stories, the path from first call to keys, "What buying really costs", call-back form |
| Catalogue | 18 homes with filters (buy / rent, type, district, price, bedrooms, area, minutes to the sea), sorting by date, price, distance to the sea and size, empty state; filters live in the address (`?deal=rent&type=villa`) |
| Map | Every home as a price pill on a Leaflet + OpenStreetMap map, a list beside it, quick filters and "Show on map" |
| Home page × 18 | Gallery with a full-screen viewer, price and price per m², key numbers, description, features, "Good to know before you call", location with the district, viewing request, the agent's contact, similar homes |
| Agents | Five people with focus, languages, numbers, bio, call and WhatsApp |
| About | Story by years, numbers, services (buying, renting, legal support, after the keys), our rules, client stories |
| Contacts | Phone, WhatsApp, email, hours, office on the map, contact form |
| 404 | "This page drifted out to sea" |

## Key Features

- **Search as a sentence** with a live count of matching homes, sends the same filters to the catalogue or the map
- **Minutes to the sea** on every card, price per m² and district averages for comparison
- **Answers before the call:** title deed, monthly costs, residence permit, lease terms for every home; a full cost breakdown of buying in Cyprus
- **Map** loaded only when it comes into view, dark tiles, price markers with photo popups
- Forms are front-end demos: browser validation and a success state, nothing is sent
- Accessible tabs, filters and dialog, reduced-motion friendly, no layout shift from fonts
- Lighthouse 96–100 on mobile (map page 90+) and 99–100 on desktop

## Tech Stack

- **Astro 7** (static output) + **TypeScript**
- **Tailwind CSS v4**, design tokens in `src/styles/global.css`
- Content in data files (`src/data/`): properties, districts, agents, texts
- **Leaflet** + OpenStreetMap for maps, **Lucide** icons, fonts self-hosted via **Fontsource** (Instrument Serif, Manrope) with `font-display: optional` and preload
- **GitHub Pages**, deployed by GitHub Actions on every push to `main` (`.github/workflows/deploy.yml`)
- SEO: unique titles and descriptions, canonical URLs, Open Graph images (one per home), sitemap, robots.txt, schema.org (RealEstateAgent, RealEstateListing, ItemList, Person, Service, BreadcrumbList, WebSite)

## Getting Started

```bash
npm install
npm run dev       # http://localhost:4321/queencdn-real-estate-agency/
npm run build     # type check + production build to dist/
npm run preview   # preview the build
```

The site lives under `/queencdn-real-estate-agency/` on GitHub Pages, so internal links go through `url()` from `src/lib/url.ts`. To add a home, add an entry to `src/data/properties.ts` and a cover photo to `src/assets/homes/<id>.jpg`.

## Author

**queencdn** — turnkey web development
