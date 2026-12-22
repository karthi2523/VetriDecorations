import type { PackageFeature, PackageItem } from '../types';

export const packages: PackageItem[] = [
  {
    id: 'essential',
    name: 'Essential',
    tagline: 'Intimate & Graceful',
    priceLabel: 'Request a Quote',
    description:
      'Thoughtfully curated styling for intimate ceremonies, home functions, and small family gatherings.',
    features: [
      'Single focal stage or mandap backdrop',
      'Curated colour palette & drapery styling',
      'Essential fresh floral highlights',
      'Warm ambient uplighting',
      'On-site setup & post-event teardown',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    tagline: 'Signature Celebration',
    priceLabel: 'Request a Quote',
    recommended: true,
    description:
      'Our balanced design suite for full weddings, engagements, or receptions seeking layered floral artistry.',
    features: [
      'Custom architectural stage or mandap design',
      'Abundant fresh floral canopies & pillars',
      'Welcome entrance arch & pathway styling',
      'Layered lighting with chandelier options',
      'Coordinated couple & family seating',
      'Dedicated on-site design supervision',
    ],
  },
  {
    id: 'luxury',
    name: 'Luxury',
    tagline: 'Grand Editorial Production',
    priceLabel: 'Request a Quote',
    description:
      'Full-venue transformation crafted with bespoke structures, couture florals, and atmospheric lighting.',
    features: [
      'Multi-event concept & moodboard development',
      'Bespoke carved or jaali architectural builds',
      'Statement crystal chandeliers & ceiling drapery',
      'Luxury floral dining tablescapes & candles',
      'Custom entrance tunnel, lounges & photo zones',
      'End-to-end production & dedicated styling team',
    ],
  },
  {
    id: 'custom',
    name: 'Custom Decoration',
    tagline: 'Bespoke Around Your Story',
    priceLabel: 'Request a Quote',
    description:
      'Tailored strictly to your venue, rituals, guest count, and vision—combining any elements you dream of.',
    features: [
      'Completely bespoke concept & spatial plan',
      'Mix-and-match ceremonies (Haldi, Mehendi, Wedding, Reception)',
      'Destination & heritage venue adaptability',
      'Custom floral sourcing & artisanal props',
      'Personal consultation & iterative refinements',
    ],
  },
];

export const packageComparison: PackageFeature[] = [
  {
    label: 'Concept & Palette Moodboard',
    essential: true,
    premium: true,
    luxury: true,
    custom: 'Bespoke',
  },
  {
    label: 'Mandap / Stage Focal Design',
    essential: 'Classic',
    premium: 'Layered',
    luxury: 'Architectural',
    custom: 'Tailored',
  },
  {
    label: 'Fresh Floral Styling',
    essential: 'Highlights',
    premium: 'Abundant',
    luxury: 'Couture Full-Venue',
    custom: 'Tailored',
  },
  {
    label: 'Entrance & Walkway Décor',
    essential: false,
    premium: true,
    luxury: 'Grand Tunnel',
    custom: 'Optional',
  },
  {
    label: 'Chandelier & Ceiling Drapery',
    essential: false,
    premium: 'Selected',
    luxury: true,
    custom: 'Optional',
  },
  {
    label: 'Guest Dining Tablescapes',
    essential: false,
    premium: 'Select Tables',
    luxury: 'Full Venue',
    custom: 'Optional',
  },
  {
    label: 'Multi-Event Coordination',
    essential: false,
    premium: 'Up to 2 Events',
    luxury: 'Full Wedding',
    custom: 'Flexible',
  },
  {
    label: 'Dedicated Styling Supervisor',
    essential: true,
    premium: true,
    luxury: 'Full Team',
    custom: 'Full Team',
  },
];
