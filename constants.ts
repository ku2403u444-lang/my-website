import { Project, NavLink } from './types.ts';

export const NAV_LINKS: NavLink[] = [
  { label: 'Portfolio', href: '#work' },
  { label: 'Philosophy', href: '#about' },
  { label: 'About', href: '#about-me' },
  { label: 'Say Hello', href: '#contact' },
];

export const PROJECTS: Project[] = [
  {
    id: 'typography',
    title: 'Visual Hierarchy & Letterforms',
    category: 'Typography',
    image: 'https://i.ibb.co/QvL9bY9z/Screenshot-2026-02-17-173210.png',
    description: 'A comprehensive study of typographic communication through six distinct briefs, including the Nirvana project, Dum Maro Dum emotional type, and a deep-dive research booklet on Issey Miyake.',
    gallery: [
      'https://i.ibb.co/QvL9bY9z/Screenshot-2026-02-17-173210.png',
      'https://i.ibb.co/rGx9YYpp/Screenshot-2026-02-17-175155.png',
      'https://i.ibb.co/8n2Z22pw/Screenshot-2026-02-17-175228.png',
      'https://i.ibb.co/v6H7srTd/Screenshot-2026-02-17-175255.png',
      'https://i.ibb.co/F4c4HPTN/Screenshot-2026-02-17-175324.png',
      'https://i.ibb.co/PGgbRcH1/Screenshot-2026-02-17-175344.png',
      'https://i.ibb.co/s9rcpL22/Screenshot-2026-02-17-175417.png'
    ],
    displayType: 'scroll'
  },
  {
    id: 'illustrations',
    title: 'The Digital Narrative',
    category: 'Illustrations',
    image: 'https://i.ibb.co/Z1J9bgGv/Screenshot-2026-02-17-182854.png',
    description: 'Surreal vector illustrations focused on narrative storytelling and emotional resonance in digital environments.',
    gallery: [
      'https://i.ibb.co/Z1J9bgGv/Screenshot-2026-02-17-182854.png',
      'https://i.ibb.co/2YSHYpP8/Screenshot-2026-02-17-182923.png',
      'https://i.ibb.co/39J7SdPz/Screenshot-2026-02-17-182949.png',
      'https://i.ibb.co/tMyhZZQY/Screenshot-2026-02-17-183016.png',
      'https://i.ibb.co/gLgWmxcG/Screenshot-2026-02-17-183033.png',
      'https://i.ibb.co/Vy78bR9/Screenshot-2026-02-17-183046.png',
      'https://i.ibb.co/XxVhW4zW/Screenshot-2026-02-17-183058.png',
      'https://i.ibb.co/bYX2Bdj/Screenshot-2026-02-17-183109.png',
      'https://i.ibb.co/kVdjZDhV/Screenshot-2026-02-17-183125.png',
      'https://i.ibb.co/qFPySq97/Screenshot-2026-02-17-183144.png',
      'https://i.ibb.co/p6LtHdq6/Screenshot-2026-02-17-183223.png'
    ],
    displayType: 'scroll'
  },
  {
    id: 'creative-images',
    title: 'Conceptual Vision',
    category: 'Creative Images Making',
    image: 'https://i.ibb.co/xq4gJhw1/Screenshot-2026-02-17-185843.png',
    description: 'High-concept image manipulation and digital collage that blurs the line between reality and visual poetry.',
    gallery: [
      'https://i.ibb.co/xq4gJhw1/Screenshot-2026-02-17-185843.png',
      'https://i.ibb.co/8n7qH24p/Screenshot-2026-02-17-185910.png',
      'https://i.ibb.co/wNTYBxwy/Screenshot-2026-02-17-185949.png',
      'https://i.ibb.co/tMptJh2D/Screenshot-2026-02-17-190009.png'
    ],
    displayType: 'scroll'
  }
];