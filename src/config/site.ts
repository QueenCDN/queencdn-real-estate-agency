/**
 * Site configuration — brand, URL, SEO defaults, business info, socials.
 * The site lives on GitHub Pages under a sub-path, so every internal link goes through url() from src/lib/url.ts.
 */

export type BusinessType = 'Organization' | 'LocalBusiness' | 'RealEstateAgent';

export const site = {
  name: 'Haven Estates',
  /** Host of the production site (no trailing slash) */
  origin: 'https://queencdn.github.io',
  /** Sub-path on GitHub Pages (no trailing slash). Must match `base` in astro.config.mjs */
  base: '/queencdn-real-estate-agency',
  get url() {
    return this.origin + this.base;
  },
  titleTemplate: '%s · Haven Estates Limassol',
  defaultTitle: 'Haven Estates — Homes by the Sea in Limassol, Cyprus',
  description:
    'Apartments and villas for sale and rent by the sea in Limassol, Cyprus. Filters, a map of every home, legal support and help with moving from abroad.',
  lang: 'en',
  locale: 'en_US',
  ogImage: '/og-default.png',
  themeColor: '#0C1413',
  /** Paths (without base) that get noindex and are excluded from the sitemap */
  noindexPaths: ['/404'],

  business: {
    type: 'RealEstateAgent' as BusinessType,
    legalName: 'Haven Estates Ltd',
    phone: '+357 25 82 41 60',
    whatsapp: '+357 99 41 82 60',
    email: 'hello@havenestates.cy',
    priceRange: '€€€',
    licence: 'Reg. no. 812, licence 404/E',
    address: {
      street: 'Christodoulou Chatzipavlou 214',
      short: 'Chr. Chatzipavlou 214',
      city: 'Limassol',
      region: 'Limassol District',
      postalCode: '3036',
      country: 'CY',
    },
    geo: { lat: 34.6759, lng: 33.0438 },
    openingHours: ['Mo-Sa 09:00-19:00'],
    hoursText: 'Mon–Sat 9:00–19:00',
    viewingsText: 'viewings 7 days a week',
    languages: ['English', 'Greek', 'Russian', 'German', 'Ukrainian', 'French'],
    languagesShort: 'EN · EL · RU · DE · UK',
  },

  social: {
    instagram: 'https://www.instagram.com/havenestates.cy',
    whatsapp: 'https://wa.me/35799418260',
    telegram: 'https://t.me/havenestatescy',
    facebook: 'https://www.facebook.com/havenestates.cy',
  },
};

export type Site = typeof site;
