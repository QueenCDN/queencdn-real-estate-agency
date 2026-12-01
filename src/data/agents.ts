/** The team. Shown only on the Agents page (and as a short contact on each property page). */
import type { ImageMetadata } from 'astro';
import elena from '../assets/agents/elena.jpg';
import marcus from '../assets/agents/marcus.jpg';
import anna from '../assets/agents/anna.jpg';
import andreas from '../assets/agents/andreas.jpg';
import sofia from '../assets/agents/sofia.jpg';

export type AgentId = 'elena' | 'marcus' | 'anna' | 'andreas' | 'sofia';

export interface Agent {
  id: AgentId;
  name: string;
  role: string;
  focus: string;
  languages: string[];
  phone: string;
  whatsapp: string;
  photo: ImageMetadata;
  years: number;
  deals: number;
  bio: string;
}

export const agents: Agent[] = [
  {
    id: 'elena',
    name: 'Elena Christou',
    role: 'Founder, villas',
    focus: 'Villas in Agios Tychonas and the hills',
    languages: ['EN', 'EL', 'RU'],
    phone: '+357 99 41 82 61',
    whatsapp: 'https://wa.me/35799418261',
    photo: elena,
    years: 18,
    deals: 214,
    bio: 'Born in Limassol, opened Haven in 2008 after ten years at a law firm. Knows every gated street east of the city and which villas have a view that no one can build in front of.',
  },
  {
    id: 'marcus',
    name: 'Marcus Weber',
    role: 'Investment',
    focus: 'Apartments for rental income, Old Town & Marina',
    languages: ['EN', 'DE'],
    phone: '+357 99 41 82 62',
    whatsapp: 'https://wa.me/35799418262',
    photo: marcus,
    years: 9,
    deals: 126,
    bio: 'Moved from Hamburg in 2016 and bought his own flat through Haven. Counts yields, service charges and resale value before he shows you the view.',
  },
  {
    id: 'anna',
    name: 'Anna Sokolova',
    role: 'Relocation & rentals',
    focus: 'Long-term rentals and families moving with children',
    languages: ['EN', 'RU', 'UK'],
    phone: '+357 99 41 82 63',
    whatsapp: 'https://wa.me/35799418263',
    photo: anna,
    years: 7,
    deals: 158,
    bio: 'Relocated with two children herself, so she starts with schools, doctors and commute, then finds the house. Handles residence permits and utilities after the move.',
  },
  {
    id: 'andreas',
    name: 'Andreas Pavlou',
    role: 'Apartments',
    focus: 'New-build apartments in Germasogeia',
    languages: ['EN', 'EL', 'FR'],
    phone: '+357 99 41 82 64',
    whatsapp: 'https://wa.me/35799418264',
    photo: andreas,
    years: 11,
    deals: 172,
    bio: 'Former site engineer: checks concrete, waterproofing and the developer’s past projects before a building goes on our list. Speaks fluent French after six years in Lyon.',
  },
  {
    id: 'sofia',
    name: 'Sofia Ioannou',
    role: 'Legal coordinator',
    focus: 'Title deeds, contracts and the 5% VAT application',
    languages: ['EN', 'EL', 'DE'],
    phone: '+357 99 41 82 65',
    whatsapp: 'https://wa.me/35799418265',
    photo: sofia,
    years: 6,
    deals: 240,
    bio: 'Works with our in-house lawyer on every deal: checks the title, permits and debts, books the Land Registry and explains each document in plain words.',
  },
];

export const agentById = (id: AgentId) => agents.find((a) => a.id === id)!;
