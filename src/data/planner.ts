import { services } from './services';
import { clientLooks } from './gallery';

export const plannerEventTypes = services.map(service => ({
  id: service.id,
  label: service.title,
  subtitle: service.isConcept ? 'Design inspiration. ' + service.shortDescription : service.shortDescription,
  look: service.image ? { image: service.image, alt: service.imageAlt ?? service.title } : undefined,
}));

export const plannerStyles = [
  {
    id: 'royal-traditional',
    label: 'Royal Traditional',
    subtitle: 'Carved pillars, banana plants & flower garlands',
    look: clientLooks['courtyard-stage'],
  },
  {
    id: 'romantic-pastel',
    label: 'Romantic Pastel',
    subtitle: 'Blush drapes & pale flower clusters',
    look: clientLooks['blush-drapes'],
  },
  {
    id: 'champagne-modern',
    label: 'Champagne Luxury',
    subtitle: 'Warm arches & suspended ivory flowers',
    look: clientLooks['floral-canopy'],
  },
  {
    id: 'garden-festive',
    label: 'Garden Festive',
    subtitle: 'Petal circles, brass vessels & waterside flowers',
    look: clientLooks['waterside-flowers'],
  },
  {
    id: 'candlelit-intimate',
    label: 'Candlelit Intimate',
    subtitle: 'Glowing votives, gold urns & soft canopy light',
    look: undefined,
  },
];

export const plannerColorThemes = [
  {
    id: 'ivory-gold',
    label: 'Ivory & Champagne Gold',
    swatches: ['#FFF9F2', '#F3E5C7', '#C9A66B', '#6B4E2E'],
  },
  {
    id: 'burgundy-crimson',
    label: 'Deep Burgundy & Red Rose',
    swatches: ['#682438', '#8C1D28', '#FFF9F2', '#C9A66B'],
  },
  {
    id: 'blush-beige',
    label: 'Blush Pink & Warm Beige',
    swatches: ['#E8C5C0', '#D4A49D', '#F3E8DA', '#C9A66B'],
  },
  {
    id: 'marigold-turmeric',
    label: 'Marigold & Sunshine Yellow',
    swatches: ['#F4A922', '#E07A16', '#FFF9F2', '#9C6B2F'],
  },
  {
    id: 'custom-palette',
    label: 'Custom / Help Me Choose',
    swatches: ['#E8C5C0', '#E0C796', '#682438', '#F7EFE4'],
  },
];

export const plannerBudgetRanges = [
  { id: 'under-1l', label: 'Under ₹1,00,000', note: 'Intimate home or single-zone décor' },
  { id: '1l-2.5l', label: '₹1,00,000 – ₹2,50,000', note: 'Classic ceremony or reception styling' },
  { id: '2.5l-5l', label: '₹2,50,000 – ₹5,00,000', note: 'Layered floral & architectural décor' },
  { id: '5l-10l', label: '₹5,00,000 – ₹10,00,000', note: 'Grand full-venue transformation' },
  { id: 'above-10l', label: '₹10,00,000+', note: 'Multi-event luxury wedding production' },
  { id: 'flexible', label: 'Flexible / Prefer to Discuss', note: 'We will tailor a proposal to your priorities' },
];
