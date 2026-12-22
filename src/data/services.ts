import heroImg from '../assets/images/hero.jpg';
import img1 from '../assets/images/1.jpg';
import img2 from '../assets/images/2.jpg';
import img3 from '../assets/images/3.jpg';
import img4 from '../assets/images/4.jpg';
import mehendiImg from '../assets/images/samples/mehendi-courtyard.jpg';
import entranceImg from '../assets/images/samples/entrance-arch.jpg';
import birthdayImg from '../assets/images/samples/birthday-stage.jpg';
import babyShowerImg from '../assets/images/samples/baby-shower-seemantham.jpg';
import corporateImg from '../assets/images/samples/corporate-gala.jpg';
import type { ServiceItem } from '../types';

export const services: ServiceItem[] = [
  {
    id: 'wedding-mandap',
    slug: 'wedding-mandap-decoration',
    title: 'Wedding Mandap Decoration',
    shortDescription:
      'Bespoke mandaps crafted with sacred proportions, heirloom florals, canopies, and comfortable family seating.',
    fullDescription:
      'From grand lakeside pavilions to traditional crimson rose-and-jasmine mandaps, every ceremony structure is designed around your rituals, sightlines, and venue architecture. We harmonize floral canopies, aisle runners, brass lamps, and silk drapery so every photograph feels timeless.',
    highlights: [
      'Custom carved, pillar, or floral canopy mandaps',
      'Fresh rose, jasmine, and seasonal floral styling',
      'Coordinated aisle walkway, brass lamps, and seating',
      'Lighting balanced for daylight and golden-hour rituals',
    ],
    image: heroImg,
    imageAlt: 'Sunset lakeside wedding mandap adorned with blush roses and chandelier',
    category: 'Wedding',
  },
  {
    id: 'reception-stage',
    slug: 'reception-stage-decoration',
    title: 'Reception Stage Decoration',
    shortDescription:
      'Statement architectural stages with layered arches, crystal chandeliers, drapery, and warm ambient lighting.',
    fullDescription:
      'Transform your reception hall or lawn into a refined evening setting. We combine backlit jaali panels, plush lounge seating, cascading floral installations, and chandelier canopies for a cohesive stage that frames the couple beautifully.',
    highlights: [
      'Architectural arches, jaali backdrops, and custom staging',
      'Chandelier rigging and warm fairy-light ceilings',
      'Curated couple sofa and elevated step illumination',
      'Cohesive palette extending to dining and photo zones',
    ],
    image: img2,
    imageAlt: 'Illuminated golden jaali reception stage with three crystal chandeliers',
    category: 'Reception',
  },
  {
    id: 'engagement-decoration',
    slug: 'engagement-decoration',
    title: 'Engagement Decoration',
    shortDescription:
      'Romantic, intimate backdrops and floral lounges tailored for ring ceremonies and family celebrations.',
    fullDescription:
      'Celebrate the beginning of your wedding journey with refined blush, ivory, and champagne styling. Whether an intimate terrace evening or a hotel ballroom gathering, we design welcoming focal backdrops and tablescapes.',
    highlights: [
      'Soft pastel or jewel-toned ring-ceremony backdrops',
      'Candlelit guest tables and floral centerpieces',
      'Welcome signage and intimate lounge corners',
    ],
    image: img4,
    imageAlt: 'Blush pink floral centerpiece in a golden urn with glowing candles',
    category: 'Ceremony',
  },
  {
    id: 'haldi-decoration',
    slug: 'haldi-decoration',
    title: 'Haldi Decoration',
    shortDescription:
      'Sunlit marigold garlands, brass urlis, and decorated swings crafted for joyful daytime rituals.',
    fullDescription:
      'Pair vibrant marigolds and white jasmine with warm wooden textures, brass urlis, and colorful cushions. Every haldi setup is arranged for easy movement, bright natural light, and unforgettable family portraits.',
    highlights: [
      'Hand-strung marigold and jasmine curtains',
      'Decorated wooden jhula / swing focal point',
      'Brass urlis, earthen pots, and garden seating',
    ],
    image: img3,
    imageAlt: 'Marigold garland swing in a sunlit garden with brass urli bowls',
    category: 'Pre-Wedding',
  },
  {
    id: 'mehendi-decoration',
    slug: 'mehendi-decoration',
    title: 'Mehendi Decoration',
    shortDescription:
      'Playful floral canopies, vibrant lounges, and photogenic seating corners built for relaxed celebrations.',
    fullDescription:
      'We craft breezy daytime lounges with floral jhulas, patterned textiles, woven accents, and shady canopy drapery so guests feel comfortable throughout the afternoon celebrations.',
    highlights: [
      'Custom seating clusters and low diwan lounges',
      'Floral photo frames and playful hanging installations',
      'Coordinated textiles, bolsters, and table runners',
    ],
    image: mehendiImg,
    imageAlt: 'Sunlit South Indian courtyard mehendi lounge with marigold garlands, woven lanterns, and silk bolsters',
    category: 'Pre-Wedding',
  },
  {
    id: 'floral-decoration',
    slug: 'floral-decoration',
    title: 'Floral Decoration',
    shortDescription:
      'Lush fresh-flower artistry across mandaps, chandeliers, staircases, pillars, and dining tablescapes.',
    fullDescription:
      'Flowers are the soul of Vetri Decor. From traditional South Indian jasmine strings to architectural rose-and-hydrangea urn arrangements, we source fresh blooms and design them with painterly balance.',
    highlights: [
      'Red rose, jasmine, marigold, and hydrangea designs',
      'Table urns, aisle petals, and hanging floral clouds',
      'Brass kuthuvilakku and candlelit votive styling',
    ],
    image: img1,
    imageAlt: 'Deep red rose and white jasmine floral wedding mandap',
    category: 'Floral',
  },
  {
    id: 'entrance-decoration',
    slug: 'entrance-decoration',
    title: 'Entrance Decoration',
    shortDescription:
      'Grand floral arches, banana trees, brass lamps, and welcoming vignettes that set the tone from arrival.',
    fullDescription:
      'First impressions begin the moment guests arrive. We design traditional Tamil entrance portals with banana trees, mango leaf toranams, thick jasmine and rose garlands, and peacock kuthuvilakku lamps lining the walkway.',
    highlights: [
      'Traditional banana tree & mango leaf toranam arches',
      'Thick jasmine, rose, and floral arrival tunnels',
      'Peacock brass kuthuvilakku lamps & petal walkways',
    ],
    image: entranceImg,
    imageAlt: 'Traditional South Indian Tamil wedding entrance arch framed by banana trees, jasmine garlands, and brass kuthuvilakku lamps',
    category: 'Styling',
  },
  {
    id: 'birthday-decoration',
    slug: 'birthday-decoration',
    title: 'Birthday Decoration',
    shortDescription:
      'Elevated milestone and intimate birthday setups featuring tasteful backdrops, lighting, and floral accents.',
    fullDescription:
      'Thoughtfully designed birthday décor that feels sophisticated and personal—never generic. Ideal for milestone dinners, garden brunches, and private family gatherings.',
    highlights: [
      'Custom theme palette and backlit arched backdrops',
      'Organic champagne, ivory & blush balloon styling with fresh roses',
      'Candlelit stage edges and photo-ready cake pedestals',
    ],
    image: birthdayImg,
    imageAlt: 'Luxury milestone birthday stage with backlit ivory arches, champagne and blush balloons, fresh roses, and candle votives',
    category: 'Private Events',
  },
  {
    id: 'baby-shower-decoration',
    slug: 'baby-shower-decoration',
    title: 'Baby Shower Decoration',
    shortDescription:
      'Warm, serene floral stages and traditional Seemantham styling infused with soft elegance.',
    fullDescription:
      'Whether a traditional Seemantham / Valaikappu ceremony or a contemporary pastel shower, we create gentle, welcoming environments filled with fresh jasmine, silk drapery, brass urlis, and comfortable seating.',
    highlights: [
      'Soft ivory, blush, champagne, and jasmine palettes',
      'Traditional brass kuthuvilakku lamps and urlis',
      'Carved ivory-and-gold ceremonial seating for the family',
    ],
    image: babyShowerImg,
    imageAlt: 'Traditional South Indian Seemantham baby shower stage with blush and ivory silk drapes, jasmine strings, roses, and brass lamps',
    category: 'Private Events',
  },
  {
    id: 'corporate-events',
    slug: 'corporate-events',
    title: 'Corporate Events',
    shortDescription:
      'Polished stage styling, gala dining décor, and brand-aligned floral installations for formal gatherings.',
    fullDescription:
      'Bring warmth and architectural refinement to corporate galas, product launches, award nights, and annual celebrations with clean staging, backlit panels, balanced lighting, and understated floral design.',
    highlights: [
      'Clean backlit fluted-panel stage backdrops',
      'Gala table centerpieces and warm ambient lighting',
      'Structured installation and teardown schedules',
    ],
    image: corporateImg,
    imageAlt: 'Luxury corporate gala ballroom with backlit champagne-gold fluted stage and candlelit round dining tables',
    category: 'Corporate',
  },
];
