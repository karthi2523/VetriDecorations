import heroImg from '../assets/images/hero.jpg';
import img1 from '../assets/images/1.jpg';
import img2 from '../assets/images/2.jpg';
import img3 from '../assets/images/3.jpg';
import img4 from '../assets/images/4.jpg';
import mehendiImg from '../assets/images/samples/mehendi-courtyard.jpg';
import birthdayImg from '../assets/images/samples/birthday-stage.jpg';
import babyShowerImg from '../assets/images/samples/baby-shower-seemantham.jpg';
import corporateImg from '../assets/images/samples/corporate-gala.jpg';

export const plannerEventTypes = [
  { id: 'wedding', label: 'Wedding Ceremony', subtitle: 'Mandap, aisle & sacred rituals', image: heroImg },
  { id: 'reception', label: 'Reception', subtitle: 'Evening stage, chandeliers & dining', image: img2 },
  { id: 'engagement', label: 'Engagement', subtitle: 'Ring ceremony & floral backdrop', image: img4 },
  { id: 'haldi', label: 'Haldi', subtitle: 'Marigold garlands & joyful rituals', image: img3 },
  { id: 'mehendi', label: 'Mehendi', subtitle: 'Colourful lounges & jhula', image: mehendiImg },
  { id: 'birthday', label: 'Birthday', subtitle: 'Milestone dinners & parties', image: birthdayImg },
  { id: 'baby-shower', label: 'Baby Shower / Seemantham', subtitle: 'Warm floral family celebration', image: babyShowerImg },
  { id: 'corporate', label: 'Corporate Event', subtitle: 'Galas, launches & formal stages', image: corporateImg },
];

export const plannerStyles = [
  {
    id: 'royal-traditional',
    label: 'Royal Traditional',
    subtitle: 'Deep crimson roses, jasmine garlands & brass lamps',
    image: img1,
  },
  {
    id: 'romantic-pastel',
    label: 'Romantic Pastel',
    subtitle: 'Blush roses, hydrangeas, sheer drapes & warm gold',
    image: heroImg,
  },
  {
    id: 'champagne-modern',
    label: 'Champagne Luxury',
    subtitle: 'Jaali arches, crystal chandeliers & ivory florals',
    image: img2,
  },
  {
    id: 'garden-festive',
    label: 'Garden Festive',
    subtitle: 'Sunlit marigolds, woven textures & outdoor jhula',
    image: img3,
  },
  {
    id: 'candlelit-intimate',
    label: 'Candlelit Intimate',
    subtitle: 'Glowing votives, gold urns & soft canopy light',
    image: img4,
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
