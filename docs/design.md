# Design Rules

> Read this file before writing any code. These rules are mandatory for every page and component.
> The design direction (palette, fonts, references) will be added below after the design session.

## ❌ Forbidden

- Purple-blue (or any "AI startup") gradients
- Emojis used as icons
- Three identical cards in a row as the default layout for every section
- Everything centered on every section
- Glassmorphism, frosted glass cards, 3D blobs and abstract "AI" shapes
- Generic marketing copy: "Revolutionize your experience", "Unlock your potential", "Seamless solutions", "Elevate your…"
- Lorem ipsum or any placeholder text
- Random stock illustrations (3D characters, flat people)
- More than 2 font families
- More than 3 main colors plus 1 accent
- Heavy shadows, glowing borders, neon outlines (unless the design direction asks for it)
- Animations on every element, autoplay carousels, parallax overload
- Inventing extra pages, sections or features that are not in `docs/prompt.md`

## ✅ Required

- A limited palette: 2–3 main colors and 1 accent, used consistently
- Strong, expressive typography: large headings, clear size hierarchy
- Asymmetric and varied layouts: alternate section structures, use grids with intent
- Real photos (Unsplash / Pexels) that match the brand mood
- Icons only from one set (Lucide)
- Concrete, believable content: names, prices, addresses, hours, numbers
- Generous whitespace and a consistent spacing scale
- Subtle motion only: fade/slide on scroll, smooth hover states
- Mobile first: every section must look intentional on a 360px screen
- Accessible contrast (WCAG AA), visible focus states, alt text on images

## Design Direction (v2)

> "Evenings in Limassol." A dark, warm and human catalogue of homes by the sea: the city after sunset, people on terraces, lit villas, real stories of families who moved. Dense with useful facts: prices per m², minutes to the sea, what buying really costs, how long it takes.
> v1 (light, minimal) was rejected by Roman: wanted a dark style, richer design, more elements, more human, more informative, and agents only on their own page.

### Mood / References

- Night sea and warm lights: dark backgrounds, warm sunset accent, photos at golden hour and dusk, people living in the homes (breakfast on a balcony, family on the beach, dinner on a terrace)
- Human: client stories with photos and real numbers (from where, which district, budget, days to keys), "a day in the district" timelines, local facts (sea temperature, sunset time)
- Informative: price per m², minutes to the sea, photo count, video tours, costs of buying in Cyprus, the path from first call to keys
- Agents are NOT on the home page: only on /agents (and a small contact block on the property page)
- Limassol, Cyprus — Old Town & Marina, Germasogeia, Agios Tychonas, Mesa Geitonia. Office: Christodoulou Chatzipavlou 214, Limassol 3036, +357 25 82 41 60

### Colors

| Role | Name | HEX |
|------|------|-----|
| Background | Night Sea | #0C1413 |
| Surface (cards, panels) | Deep Water | #16211F |
| Text | Sand | #EDE3D1 |
| Muted text | Salt | #98A39D |
| Accent (prices, active, links, markers) | Sunset | #E9A86A |

Hairlines: Sand at 12% opacity. A lighter surface #1E2B28 for hover and inputs.

### Typography

| Use | Font | Weights |
|-----|------|---------|
| Headings, prices, big numbers | Instrument Serif | 400, italic 400 |
| Body, UI, specs | Manrope | 400, 500, 600, 700 |

- Display headings 64–108px, line-height 0.95; italic words in Sunset
- Labels: Manrope 11–12px, 700, uppercase, letter-spacing 0.17em

### Spacing & Radius

- Container 1320px, side padding 20px mobile / 40px desktop
- Section spacing about 88px desktop / 60px mobile
- Radius 10px on cards and photos, 999px on chips, buttons and the search bar
- No shadows on dark; depth from surfaces and photo overlays

### Signature Devices

1. **Sentence search** in the hero: "I want to *buy* a *villa* in *Agios Tychonas* up to *€2,500,000*" with a live "5 homes match" counter and a link to the map
2. **Living hero:** a big golden-hour photo with people on a terrace, plus floating cards: "New this week" home, "Today in Limassol" (sea 21 °C, sunset 16:47), "212 families moved with us" with faces
3. **Info-rich property cards:** photo count, video tour badge, price per m², bedrooms, m², "3 min to the sea"
4. **Coastline districts with "a day in…"** timeline (07:00 swim, 08:15 school run, 13:00 meze, 19:30 promenade)
5. **"They moved here" stories:** people photos, from → to, budget, days to keys, quote
6. **From first call to keys:** a timeline by time (Day 1, Week 1, Week 3, Month 2 — no numbering) + "What buying really costs" panel with a real example

### Components Notes

- Logo: a roof line that turns into a wave (one stroke), "Haven Estates" in Instrument Serif
- Recent deals strip under the hero (sold / rented / new / price drop), static, no autoplay
- Map: Leaflet + OSM with a dark tile filter, Sunset price-pill markers
- No section numbering, no emojis
