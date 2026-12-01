# Project Brief — Haven Estates

> Real estate agency website. Fictional brand, built as a portfolio project by **queencdn**.

## 1. Tech Stack

- **Framework:** Astro (latest), static output
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Icons:** Lucide
- **Fonts:** self-hosted via Fontsource (see `docs/design.md`)
- **Content:** properties and agents live in data files (`src/content/` or `src/data/`), each property is a content entry with its own page
- **Search & filters:** client-side JS over the properties data
- **Map:** Leaflet + OpenStreetMap
- **Forms:** demo only: browser validation and a success state, nothing is sent (`src/lib/demo-form.ts`)
- **Animations:** CSS and minimal JS, no heavy libraries
- **Language of the site:** English only
- No backend in this version

## 2. Hosting

- **GitHub Pages**, project site at https://queencdn.github.io/queencdn-real-estate-agency/
- Deployed by GitHub Actions on every push to `main` (`.github/workflows/deploy.yml`)
- `base: '/queencdn-real-estate-agency'` in `astro.config.mjs`, every internal link goes through `url()`

## 3. Concept & Vision

**Idea:** a premium real estate agency selling and renting apartments and villas in a seaside city. The site should feel like a luxury catalog: big photos, calm layout, lots of space, and a search that actually helps to find a home.

**Audience:** buyers and renters, including foreigners relocating or investing abroad.

**Personality:** calm, trustworthy, premium, minimal.

**Key message:** "Find a home, not just a property."

**What makes it stand out:** fast filters, a map view of all properties and detailed property pages that answer every question before the call.

## 4. Pages

### Home
- Hero: large property photo, headline, search bar (type, location, budget)
- Featured properties
- Why us: experience, legal support, after-sale help
- Districts / locations overview
- Agents preview
- Reviews
- Contact call to action

### Catalog
- Property grid with filters: sale / rent, type, price range, rooms, area, district
- Sorting by price and date
- Empty state when nothing matches

### Map
- All properties as markers on a map, popup with photo, price and link

### Property Page
- Photo gallery
- Price, area, rooms, floor, year, features
- Description
- Location on map
- Assigned agent card
- "Request a viewing" form

### Agents
- Agent cards: photo, name, languages, phone, messenger

### About
- Agency story, numbers, services (buying, renting, legal support)

### Contacts
- Office address, map, phone, messengers, contact form

### 404
- Styled not-found page

## 5. Key Components

- Header with sticky navigation
- Footer with contacts and links
- Search bar, filter panel, property card, gallery, agent card
- Map component
- Viewing request and contact forms (demo forms)

## 6. Content & Assets

- Fictional but realistic content: 15–20 properties with prices in EUR, 4–5 agents, 4 districts
- Photos from Unsplash / Pexels: apartments, villas, interiors, city views
- No real brand names or logos

## 7. Definition of Done

- [ ] All pages from section 4 are built
- [ ] Filters and sorting work without page reload
- [ ] Every property has its own generated page
- [ ] Responsive: 360px, 768px, 1280px, 1920px
- [ ] Lighthouse 90+ (Performance, Accessibility, Best Practices, SEO)
- [ ] Meta title, description, Open Graph image and favicon on every page
- [ ] Forms validate and show a success state (demo, nothing is sent)
- [ ] No placeholder text left
- [ ] Live link added to `README.md`

## 8. Rules for the AI

1. Read `docs/design.md` before writing any code and follow it strictly.
2. Build one section at a time and wait for review before moving on.
3. Do not add pages or features that are not in this brief.
4. Write real content for the fictional brand, never placeholders.
5. Keep components reusable (`src/components/`) and content in data files.
