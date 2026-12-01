/** Texts for the home page, About, Contacts, stories and page meta */
import heroTerrace from '../assets/life/hero-terrace.jpg';
import storyBeach from '../assets/life/story-beach.jpg';
import storyBalcony from '../assets/life/story-balcony.jpg';
import storyLunch from '../assets/life/story-lunch.jpg';
import stepCall from '../assets/life/step-call.jpg';
import stepViewing from '../assets/life/step-viewing.jpg';
import stepLawyer from '../assets/life/step-lawyer.jpg';
import stepKeys from '../assets/life/step-keys.jpg';
import ctaSunset from '../assets/life/cta-sunset.jpg';
import faceCouple from '../assets/life/face-couple.jpg';
import faceFamily from '../assets/life/face-family.jpg';
import faceMother from '../assets/life/face-mother.jpg';
import faceMovers from '../assets/life/face-movers.jpg';
import teamViewing from '../assets/about/team-viewing.jpg';
import modelHouse from '../assets/about/model-house.jpg';

export const hero = {
  label: 'Limassol, Cyprus · since 2008',
  title: 'Find a home,<br /><em>not just a property.</em>',
  text: 'Apartments and villas by the sea, chosen by people who live here. We show you the evenings, the schools and the neighbours, not only the square metres.',
  image: heroTerrace,
  imageAlt: 'Friends on a terrace above the sea at sunset',
  faces: [faceCouple, faceFamily, faceMother, faceMovers],
  trust: { title: '212 families moved with us', text: '4.9 on Google · from 31 countries' },
  /** The featured new home in the hero */
  newHome: 'villa-selene',
  today: [
    { value: '21°', text: 'sea water' },
    { value: '16:47', text: 'sunset' },
    { value: '24°', text: 'in the shade' },
  ],
};

/** Recent deals strip under the hero */
export const recent = [
  { tag: 'Sold', name: 'Marina Loft, 9th floor', note: 'in 21 days', hot: true },
  { tag: 'Rented', name: 'Penthouse, Germasogeia', note: '€4,200/mo' },
  { tag: 'New', name: 'Villa Selene', note: 'Agios Tychonas', hot: true, href: '/homes/villa-selene' },
  { tag: 'Price drop', name: 'House Elia, Mesa Geitonia', note: '−€25,000', href: '/homes/house-elia' },
  { tag: 'Sold', name: 'Old Town house', note: 'to a family from Kyiv', hot: true },
  { tag: 'Rented', name: 'Villa in Agios Tychonas', note: 'for 2 years' },
];

export const stories = {
  label: 'They moved here',
  title: 'Real people,<br /><em>real keys.</em>',
  score: '4.9',
  count: '212 reviews on Google',
  items: [
    {
      from: 'Munich',
      to: 'Germasogeia',
      quote: 'We bought without flying in twice. The lawyer found a debt the seller forgot to mention, and now the kids walk to the beach.',
      who: 'Katrin & Jonas M. with Lea and Tim',
      image: storyBeach,
      imageAlt: 'A family walking along the beach at sunset',
      facts: [
        { value: '€620,000', text: '3-bed apartment' },
        { value: '34 days', text: 'call to keys' },
        { value: '4 min', text: 'to the sea' },
      ],
    },
    {
      from: 'London',
      to: 'Marina',
      quote: 'I rent out the flat in summer and spend winters here. Haven handles the guests.',
      who: 'Sophie R., works remotely',
      image: storyBalcony,
      imageAlt: 'A woman having breakfast on a balcony above the sea',
      facts: [
        { value: '€540k', text: '1-bed loft' },
        { value: '5.1%', text: 'rental yield' },
        { value: '2 min', text: 'to the sea' },
      ],
    },
    {
      from: 'Kyiv',
      to: 'Old Town',
      quote: 'We rented first for a year, then bought the house next door. Sunday lunches are on the roof now.',
      who: 'The Kovalenko family',
      image: storyLunch,
      imageAlt: 'A family having lunch at a tiled table on a roof terrace',
      facts: [
        { value: '€780k', text: 'townhouse' },
        { value: '12 mo', text: 'rented first' },
        { value: '6 min', text: 'to the sea' },
      ],
    },
  ],
};

export const path = {
  label: 'How it works',
  title: 'From the first call<br /><em>to your first swim.</em>',
  text: 'Buying abroad is mostly paperwork and trust. We handle both in your language, with a lawyer on every deal, and stay around after the keys.',
  steps: [
    { when: 'Day 1', title: 'A call about how you live', text: 'Budget, school runs, sea or hills. A shortlist of homes the same evening.', image: stepCall, alt: 'A couple looking at homes on a phone among moving boxes' },
    { when: 'Week 1', title: 'Viewings, in person or on video', text: 'We walk every room on a video call if you cannot fly in yet.', image: stepViewing, alt: 'A couple viewing a living room with an agent' },
    { when: 'Week 3', title: 'The lawyer checks everything', text: 'Title deed, permits, debts on the property, the reduced 5% VAT. Then the contract.', image: stepLawyer, alt: 'A couple reading documents with a lawyer' },
    { when: 'Month 2', title: 'Keys, then life', text: 'Residence permit, bank account, utilities, furniture and rental management.', image: stepKeys, alt: 'A hand holding a set of house keys' },
  ],
  costs: {
    label: 'What buying really costs',
    title: 'A €500,000 new apartment, <em>all in.</em>',
    rows: [
      { name: 'Price of the home', note: '', value: '€500,000' },
      { name: 'VAT 5%', note: 'first home, up to 130 m²', value: '€25,000' },
      { name: 'Stamp duty', note: '0.15–0.2% of the price', value: '€925' },
      { name: 'Lawyer', note: 'about 1%, title checks included', value: '€5,000' },
      { name: 'Transfer fee', note: 'not charged when VAT is paid', value: '€0' },
    ],
    total: '€530,925',
    note: 'From €300,000 in a new home, non-EU buyers can apply for permanent residence. We prepare the documents.',
  },
  numbers: [
    { value: '640+', text: 'homes sold and rented' },
    { value: '31', text: 'countries our clients came from' },
    { value: '9', text: 'languages in the office' },
    { value: '21 days', text: 'average from viewing to contract' },
  ],
};

export const cta = {
  label: 'Start here',
  title: 'Tell us how you want to live. <em>We’ll find where.</em>',
  text: 'Three taps and a phone number. An agent who speaks your language calls back within an hour.',
  image: ctaSunset,
  imageAlt: 'Two people watching the sunset from a terrace',
  goals: ['Buy', 'Rent', 'Invest'],
  budgets: ['Up to €500k', '€500k–1M', '€1M+'],
  success: { title: 'We’ll call you <em>within the hour.</em>', text: 'An agent who speaks your language will call you back today. No spam, no newsletters.' },
};

export const demoNote = 'This is a portfolio demo: the form shows how it works, but no request is sent.';

export const about = {
  label: 'About Haven',
  title: 'A small agency <em>that knows every street.</em>',
  intro:
    'Haven Estates was founded in 2008 by Elena Christou, a Limassol lawyer who was tired of watching foreigners buy homes without anyone on their side. Today we are a team of five agents, a lawyer and a coordinator, and we still pick every home on our list ourselves.',
  image: teamViewing,
  imageAlt: 'An agent showing a couple around a bright living room',
  story: [
    { year: '2008', text: 'Elena opens a two-desk office near the old port. The first client is a family from Manchester who still live in the same villa.' },
    { year: '2013', text: 'After the banking crisis we add legal checks to every deal: title, permits and debts, in writing, before any deposit.' },
    { year: '2019', text: 'Our relocation desk opens: residence permits, schools, banks and utilities for families moving from abroad.' },
    { year: '2026', text: '640 homes later: five agents, nine languages and a rental management team for owners who live abroad.' },
  ],
  numbers: [
    { value: '18', text: 'years in Limassol' },
    { value: '640+', text: 'homes sold and rented' },
    { value: '0', text: 'deals without a lawyer' },
    { value: '4.9', text: 'from 212 Google reviews' },
  ],
  services: [
    { icon: 'key-round', title: 'Buying', text: 'A shortlist after one call, viewings in person or on video, negotiation and a lawyer on every deal.', points: ['Shortlist the same day', 'Video viewings', 'Price negotiation'] },
    { icon: 'house', title: 'Renting', text: 'Long-term rentals from 6 months for families and remote workers, checked contracts and fair deposits.', points: ['From 6 months', 'Checked contracts', 'Help with utilities'] },
    { icon: 'scale', title: 'Legal support', text: 'Title deed, permits and debts checked, the 5% VAT application, Land Registry and residence permit documents.', points: ['Title & debt checks', '5% VAT application', 'Residence permit'] },
    { icon: 'sofa', title: 'After the keys', text: 'Furniture, internet, bank account and rental management when you are away, for one fixed monthly fee.', points: ['Rental management', 'Furnishing', 'Bank & utilities'] },
  ],
  promise: {
    image: modelHouse,
    imageAlt: 'A small model house held over a desk with documents',
    title: 'Our rules, <em>in writing.</em>',
    items: [
      'We never take a fee from both the buyer and the seller.',
      'Every home on our list has been visited by one of us.',
      'No deposit is paid before our lawyer has checked the title.',
      'If we would not buy it, we tell you why.',
    ],
  },
};

export const contacts = {
  label: 'Contacts',
  title: 'Come by <em>for a coffee.</em>',
  intro: 'Our office is on the main road between the old town and the sea. Parking in the yard, coffee on the house, viewings seven days a week.',
  map: {
    url: 'https://www.openstreetmap.org/?mlat=34.6759&mlon=33.0438#map=17/34.6759/33.0438',
  },
  channels: [
    { icon: 'phone', title: 'Office', text: '+357 25 82 41 60', href: 'tel:+35725824160' },
    { icon: 'message-circle', title: 'WhatsApp', text: '+357 99 41 82 60', href: 'https://wa.me/35799418260' },
    { icon: 'mail', title: 'Email', text: 'hello@havenestates.cy', href: 'mailto:hello@havenestates.cy' },
  ],
  hours: [
    { days: 'Monday – Friday', time: '9:00 – 19:00' },
    { days: 'Saturday', time: '9:00 – 15:00' },
    { days: 'Sunday', time: 'Viewings by appointment' },
  ],
  topics: ['Buy a home', 'Rent a home', 'Sell or rent out my home', 'Legal question', 'Something else'],
  success: { title: 'Thank you, <em>we got it.</em>', text: 'We will reply within one working hour, in the language you wrote in.' },
};

export const viewing = {
  title: 'Request a viewing',
  text: 'Choose a day and how you want to see it. We confirm by WhatsApp or phone within an hour.',
  modes: ['In person', 'Video call'],
  times: ['Morning', 'Afternoon', 'Evening'],
  success: { title: 'Viewing <em>requested.</em>', text: 'We will confirm the time within an hour.' },
};

export const pages = {
  catalog: {
    title: 'Homes for Sale and Rent',
    description: 'Apartments, villas and houses for sale and rent in Limassol, Cyprus. Filter by district, price, bedrooms, area and minutes to the sea, sort by price or date.',
    heading: 'Homes by <em>the sea.</em>',
  },
  map: {
    title: 'Map of Homes',
    description: 'Every Haven Estates home on one map of Limassol: villas in Agios Tychonas, flats by the beach in Germasogeia, Old Town and Marina, houses in the hills.',
    heading: 'Every home <em>on the map.</em>',
  },
  agents: {
    title: 'Our Agents',
    description: 'Meet the Haven Estates team in Limassol: five agents and a legal coordinator who speak English, Greek, Russian, German, Ukrainian and French. Call or WhatsApp.',
    heading: 'People who <em>pick up the phone.</em>',
    intro: 'Five people, nine languages between us and one rule: you always talk to the same person from the first call to the keys.',
  },
  about: {
    title: 'About Us',
    description: 'Haven Estates is a licensed real estate agency in Limassol since 2008: buying and renting homes, legal checks on every deal and help moving to Cyprus.',
  },
  contacts: {
    title: 'Contacts',
    description: 'Haven Estates office in Limassol: Christodoulou Chatzipavlou 214. Phone, WhatsApp and email, map and opening hours. Viewings seven days a week.',
  },
  notFound: {
    title: 'Page Not Found',
    description: 'This page of Haven Estates has drifted out to sea. Go back to the homes for sale and rent in Limassol, open the map or get in touch with our office.',
  },
};
