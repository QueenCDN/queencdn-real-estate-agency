/** The four districts of Limassol, west to east along the coast (+ the hills above the city) */
import type { ImageMetadata } from 'astro';
import marina from '../assets/districts/marina.jpg';
import germasogeia from '../assets/districts/germasogeia.jpg';
import agiosTychonas from '../assets/districts/agios-tychonas.jpg';
import mesaGeitonia from '../assets/districts/mesa-geitonia.jpg';

export type DistrictId = 'old-town' | 'germasogeia' | 'agios-tychonas' | 'mesa-geitonia';

export interface District {
  id: DistrictId;
  name: string;
  /** One line under the name on the coastline */
  title: string;
  text: string;
  image: ImageMetadata;
  imageAlt: string;
  avgSqm: number;
  avgRent: number;
  /** Minutes to the sea and how (on foot / by car) */
  sea: { min: number; by: 'foot' | 'car' };
  tags: { icon: string; text: string }[];
  day: { time: string; icon: string; text: string }[];
  /** Position of the point on the coastline drawing, % of width / height */
  point: { x: number; y: number };
  /** Map center */
  geo: { lat: number; lng: number };
}

export const districts: District[] = [
  {
    id: 'old-town',
    name: 'Old Town & Marina',
    title: 'Stone lanes, <em>yachts and the castle.</em>',
    text: 'The oldest part of Limassol: the medieval castle, narrow streets with tavernas, the marina with its promenade and new towers by the water. Best for people who want to walk everywhere and do not need a garden.',
    image: marina,
    imageAlt: 'Yachts in Limassol marina at sunset with the old town behind',
    avgSqm: 5900,
    avgRent: 2900,
    sea: { min: 1, by: 'foot' },
    tags: [
      { icon: 'anchor', text: 'Marina and promenade' },
      { icon: 'landmark', text: 'Medieval castle' },
    ],
    day: [
      { time: '07:30', icon: 'coffee', text: 'Coffee and a pastry at the marina before anyone else is up' },
      { time: '09:00', icon: 'briefcase', text: 'Work from home or a 10-minute walk to the business centre' },
      { time: '14:00', icon: 'utensils', text: 'Lunch in a stone courtyard near the castle' },
      { time: '20:00', icon: 'music', text: 'Live music in the old town lanes, then home on foot' },
    ],
    point: { x: 20, y: 68 },
    geo: { lat: 34.6728, lng: 33.0425 },
  },
  {
    id: 'mesa-geitonia',
    name: 'Mesa Geitonia',
    title: 'Quiet hills <em>above the city lights.</em>',
    text: 'A green residential area on the hills north of the centre: houses with gardens, local bakeries, parks and wide views over the city to the sea. More space for the money, 9 minutes to the beach by car.',
    image: mesaGeitonia,
    imageAlt: 'Houses with terracotta roofs on a green hillside above the sea',
    avgSqm: 2700,
    avgRent: 1800,
    sea: { min: 9, by: 'car' },
    tags: [
      { icon: 'trees', text: 'Gardens and parks' },
      { icon: 'school', text: '2 schools within 1 km' },
    ],
    day: [
      { time: '07:00', icon: 'sun', text: 'Breakfast on the terrace with the whole city below' },
      { time: '08:00', icon: 'school', text: 'Walk the kids to school through the park' },
      { time: '17:30', icon: 'shopping-basket', text: 'Fresh bread and halloumi from the bakery on the corner' },
      { time: '19:00', icon: 'car', text: 'Nine minutes down to the beach for the sunset' },
    ],
    point: { x: 46, y: 20 },
    geo: { lat: 34.6985, lng: 33.0465 },
  },
  {
    id: 'germasogeia',
    name: 'Germasogeia',
    title: 'The long beach <em>and everything on it.</em>',
    text: 'Two kilometres of sand, cafés open until late and the best international schools a short drive away. Families who want the sea every morning and the city twenty minutes away settle here.',
    image: germasogeia,
    imageAlt: 'The Limassol pier at dusk with towers along the coast',
    avgSqm: 4100,
    avgRent: 2300,
    sea: { min: 4, by: 'foot' },
    tags: [
      { icon: 'school', text: '3 international schools' },
      { icon: 'umbrella', text: 'Blue Flag beach' },
    ],
    day: [
      { time: '07:00', icon: 'waves', text: 'A swim before work, the water is 19° even in December' },
      { time: '08:15', icon: 'school', text: 'School run: 10 minutes to the English School' },
      { time: '13:00', icon: 'utensils', text: 'Meze lunch at a tavern above the beach' },
      { time: '19:30', icon: 'sunset', text: 'The promenade, ice cream and the lights of the port' },
    ],
    point: { x: 66, y: 60 },
    geo: { lat: 34.6995, lng: 33.0905 },
  },
  {
    id: 'agios-tychonas',
    name: 'Agios Tychonas',
    title: 'Villas, pines <em>and private coves.</em>',
    text: 'The eastern edge of Limassol: gated villa streets on the slope above the sea, five-star hotels, quiet coves and the fastest road to Nicosia and Larnaca airport. The most expensive square metre on the coast.',
    image: agiosTychonas,
    imageAlt: 'White villas on a green slope above a calm bay',
    avgSqm: 6300,
    avgRent: 5200,
    sea: { min: 3, by: 'foot' },
    tags: [
      { icon: 'shield-check', text: 'Gated villa streets' },
      { icon: 'plane', text: '40 min to Larnaca airport' },
    ],
    day: [
      { time: '06:45', icon: 'waves', text: 'An empty cove below the house, just you and the fishermen' },
      { time: '10:00', icon: 'laptop', text: 'Calls from the terrace, the pines keep it cool' },
      { time: '16:00', icon: 'sailboat', text: 'Paddleboard or a boat from the hotel jetty' },
      { time: '20:30', icon: 'wine', text: 'Dinner by the pool, the lights of Limassol to the west' },
    ],
    point: { x: 88, y: 46 },
    geo: { lat: 34.7185, lng: 33.1335 },
  },
];

export const districtById = (id: DistrictId) => districts.find((d) => d.id === id)!;
