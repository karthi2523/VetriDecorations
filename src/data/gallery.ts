import heroImg from '../assets/images/hero.jpg';
import img1 from '../assets/images/1.jpg';
import img2 from '../assets/images/2.jpg';
import img3 from '../assets/images/3.jpg';
import img4 from '../assets/images/4.jpg';
import entranceImg from '../assets/images/samples/entrance-arch.jpg';
import mehendiImg from '../assets/images/samples/mehendi-courtyard.jpg';
import babyShowerImg from '../assets/images/samples/baby-shower-seemantham.jpg';
import type { GalleryCategory, GalleryItem } from '../types';

export const galleryCategories: GalleryCategory[] = [
  'All',
  'Wedding',
  'Reception',
  'Haldi',
  'Mehendi',
  'Floral',
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'lakeside-blush',
    title: 'Lakeside Blush',
    category: 'Wedding',
    image: heroImg,
    alt: 'Grand carved ivory wedding mandap adorned with blush pink roses, hydrangeas, crystal chandelier, and brass lanterns overlooking a sunset lake',
    subtitle: 'Sunset Mandap & Floral Aisle',
    description:
      'A carved ivory mandap framed by blush roses, hydrangeas, hanging floral strings, peach silk drapes, and a crystal chandelier overlooking the water at golden hour.',
    palette: ['#E8C5C0', '#E8B8A2', '#C9A66B', '#FFF9F2'],
    featuredInHero: true,
    heroLabel: 'Lakeside Blush',
  },
  {
    id: 'rose-and-jasmine',
    title: 'Rose & Jasmine',
    category: 'Wedding',
    image: img1,
    alt: 'Traditional Indian wedding mandap enveloped in deep crimson red roses with hanging white jasmine garlands and brass kuthuvilakku oil lamps',
    subtitle: 'Traditional Crimson Mandap',
    description:
      'Lush pillars of deep red roses paired with suspended jasmine garlands, brass oil lamps, and ivory-and-gold seating for timeless sacred rituals.',
    palette: ['#8C1D28', '#682438', '#FFF9F2', '#C9A66B'],
    featuredInHero: true,
    heroLabel: 'Rose & Jasmine',
  },
  {
    id: 'golden-evening',
    title: 'Golden Evening',
    category: 'Reception',
    image: img2,
    alt: 'Champagne gold arched jaali reception stage illuminated by three grand crystal chandeliers, sheer draped ceiling, and ivory floral clusters',
    subtitle: 'Chandelier Reception Stage',
    description:
      'Intricately backlit jaali arches, warm champagne draping, three statement crystal chandeliers, and cascading ivory florals creating an unforgettable evening stage.',
    palette: ['#E0C796', '#C9A66B', '#FFF9F2', '#1C1418'],
    featuredInHero: true,
    heroLabel: 'Golden Evening',
  },
  {
    id: 'marigold-garden',
    title: 'Marigold Garden',
    category: 'Haldi',
    image: img3,
    alt: 'Vibrant yellow and orange marigold garland swing set in a sunlit garden with brass urli bowls filled with fresh petals',
    subtitle: 'Marigold Jhula & Brass Accents',
    description:
      'Sunlit marigold and jasmine garlands cascading over a handcrafted wooden swing, surrounded by brass urlis and woven floral vessels for joyful daytime celebrations.',
    palette: ['#F4A922', '#E07A16', '#C9A66B', '#F3E8DA'],
    featuredInHero: true,
    heroLabel: 'Marigold Garden',
  },
  {
    id: 'candlelit-romance',
    title: 'Candlelit Romance',
    category: 'Floral',
    image: img4,
    alt: 'Blush pink reception dining table featuring a tall gold urn centerpiece of pink roses and hydrangeas, glowing candle votives, and gold Chiavari chairs',
    subtitle: 'Floral Tablescape & Drapery',
    description:
      'Tall golden urns overflowing with blush roses and hydrangeas, warm candlelight votives, gold Chiavari seating, and softly draped canopy lighting.',
    palette: ['#E8C5C0', '#D4A49D', '#C9A66B', '#F7EFE4'],
    featuredInHero: true,
    heroLabel: 'Candlelit Romance',
  },
  {
    id: 'heritage-entrance',
    title: 'Heritage Welcome Arch',
    category: 'Wedding',
    image: entranceImg,
    alt: 'Traditional South Indian Tamil wedding entrance arch framed by tall banana trees, mango leaf toranam, jasmine and rose garlands, and brass kuthuvilakku lamps',
    subtitle: 'Banana Tree & Brass Lamp Portal',
    description:
      'A classic Tamil welcome framed with lush banana trees, mango leaf toranam, fragrant jasmine and crimson rose garlands, and peacock brass lamps along a petal-lined walkway.',
    palette: ['#682438', '#C9A66B', '#2F5233', '#FFF9F2'],
    isSampleConcept: true,
  },
  {
    id: 'courtyard-mehendi',
    title: 'Courtyard Mehendi',
    category: 'Mehendi',
    image: mehendiImg,
    alt: 'Sunlit South Indian courtyard mehendi lounge with marigold garlands, bougainvillea, woven lanterns, and colourful silk bolster seating',
    subtitle: 'Festive Garden Lounge',
    description:
      'Marigold and bougainvillea canopy garlands over a carved wooden diwan layered with warm silk bolsters, cane lanterns, and floating rose-petal brass urlis.',
    palette: ['#F4A922', '#C94B6F', '#2C6E52', '#F3E8DA'],
    isSampleConcept: true,
  },
  {
    id: 'pastel-seemantham',
    title: 'Pastel Seemantham',
    category: 'Floral',
    image: babyShowerImg,
    alt: 'Traditional South Indian Seemantham stage featuring blush pink and ivory silk drapery, jasmine strings, peach roses, and brass oil lamps',
    subtitle: 'Blush Silk & Jasmine Stage',
    description:
      'Soft blush, ivory, and champagne silk drapery accented with suspended jasmine garlands, peach rose arches, gleaming brass urlis, and a carved ceremonial sofa.',
    palette: ['#E8C5C0', '#FFF9F2', '#C9A66B', '#F0CFC1'],
    isSampleConcept: true,
  },
];

export const heroSlides = galleryItems.filter((item) => item.featuredInHero);
