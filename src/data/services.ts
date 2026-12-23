import shop_openingConcept from '../assets/images/concepts/shop-opening.webp';
import school_eventConcept from '../assets/images/concepts/school-event.webp';
import corporate_eventConcept from '../assets/images/concepts/corporate-event.webp';
import sangeetConcept from '../assets/images/concepts/sangeet.webp';
import mehendiConcept from '../assets/images/concepts/mehendi.webp';
import haldiConcept from '../assets/images/concepts/haldi.webp';
import nalunguConcept from '../assets/images/concepts/nalungu.webp';
import naming_ceremonyConcept from '../assets/images/concepts/naming-ceremony.webp';
import puppetryConcept from '../assets/images/concepts/puppetry.webp';
import baby_showerConcept from '../assets/images/concepts/baby-shower.webp';
import engagementConcept from '../assets/images/concepts/engagement.webp';
import { clientLooks } from './gallery';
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
    image: clientLooks['wedding-mandap'].image,
    imageAlt: clientLooks['wedding-mandap'].alt,
    category: 'Wedding',
  },
  {
    id: 'reception-stage',
    slug: 'reception-stage-decoration',
    title: 'Reception Decoration',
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
    image: clientLooks['floral-canopy'].image,
    imageAlt: clientLooks['floral-canopy'].alt,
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
    image: engagementConcept,
    imageAlt: 'Design inspiration: Interlocking gold rings with pink flowers against peach drapes.',
    isConcept: true,
    category: 'Ceremony',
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
    image: baby_showerConcept,
    imageAlt: 'Design inspiration: Green silk on a carved chair beside brass lamps and ceremonial gifts.',
    isConcept: true,
    category: 'Private Events',
  },
  {
    id: 'puppetry-decoration',
    slug: 'puppetry-decoration',
    title: 'Puppetry Decoration',
    shortDescription: 'A decorated frame for the puppet show with room for performers behind the scenes.',
    fullDescription: 'A decorated frame for the puppet show with room for performers behind the scenes.',
    highlights: ['Performance backdrop', 'Audience sightlines'],
    image: puppetryConcept,
    imageAlt: 'Design inspiration: Five colourful puppets framed by red velvet theatre curtains.',
    isConcept: true,
    category: 'Puppetry',
  },
  {
    id: 'name-ceremony-decoration',
    slug: 'name-ceremony-decoration',
    title: 'Naming Ceremony Decoration',
    shortDescription: 'A family gathering space centred on the baby and the naming ritual.',
    fullDescription: 'A family gathering space centred on the baby and the naming ritual.',
    highlights: ['Ceremony seating', 'Family photo backdrop'],
    image: naming_ceremonyConcept,
    imageAlt: 'Design inspiration: Wooden cradle suspended beneath white flower garlands.',
    isConcept: true,
    category: 'Name Ceremony',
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
    image: clientLooks['gold-balloon-stage'].image,
    imageAlt: clientLooks['gold-balloon-stage'].alt,
    category: 'Private Events',
  },
  {
    id: 'nalungu-decoration',
    slug: 'nalungu-decoration',
    title: 'Nalungu Decoration',
    shortDescription: 'A low seating arrangement with space for family members to take part in the Nalungu rituals.',
    fullDescription: 'A low seating arrangement with space for family members to take part in the Nalungu rituals.',
    highlights: ['Ritual seating', 'Floral accents'],
    image: nalunguConcept,
    imageAlt: 'Design inspiration: Two low wooden seats above a kolam and brass ritual bowls.',
    isConcept: true,
    category: 'Nalungu',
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
    image: haldiConcept,
    imageAlt: 'Design inspiration: Yellow seating and a brass petal bowl beneath marigold strings.',
    isConcept: true,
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
    image: mehendiConcept,
    imageAlt: 'Design inspiration: Pink parasols and bright cushions around a flower-covered garden swing.',
    isConcept: true,
    category: 'Pre-Wedding',
  },
  {
    id: 'sangeeth-decoration',
    slug: 'sangeeth-decoration',
    title: 'Sangeet Decoration',
    shortDescription: 'A stage backdrop that frames the dancers and leaves the performance floor clear.',
    fullDescription: 'A stage backdrop that frames the dancers and leaves the performance floor clear.',
    highlights: ['Dance floor layout', 'Stage lighting'],
    image: sangeetConcept,
    imageAlt: 'Design inspiration: Purple dance floor under illuminated arches and mirror balls.',
    isConcept: true,
    category: 'Sangeeth',
  },
  {
    id: 'corporate-events',
    slug: 'corporate-events',
    title: 'Corporate Event Decoration',
    shortDescription:
      'Polished stage styling, gala dining décor, and brand-aligned floral installations for formal gatherings.',
    fullDescription:
      'Bring warmth and architectural refinement to corporate galas, product launches, award nights, and annual celebrations with clean staging, backlit panels, balanced lighting, and understated floral design.',
    highlights: [
      'Clean backlit fluted-panel stage backdrops',
      'Gala table centerpieces and warm ambient lighting',
      'Structured installation and teardown schedules',
    ],
    image: corporate_eventConcept,
    imageAlt: 'Design inspiration: Lectern and blue presentation screen on a spotlighted stage.',
    isConcept: true,
    category: 'Corporate',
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
    image: clientLooks['garland-arch'].image,
    imageAlt: clientLooks['garland-arch'].alt,
    category: 'Styling',
  },
  {
    id: 'school-event-decoration',
    slug: 'school-event-decoration',
    title: 'School Event Decoration',
    shortDescription: 'Stage decoration for school functions, with space for presentations and group performances.',
    fullDescription: 'Stage decoration for school functions, with space for presentations and group performances.',
    highlights: ['Programme backdrop', 'Presentation area'],
    image: school_eventConcept,
    imageAlt: 'Design inspiration: Oversized pencils, books and stars frame a school stage.',
    isConcept: true,
    category: 'School Event',
  },
  {
    id: 'balloon-decoration',
    slug: 'balloon-decoration',
    title: 'Balloon Decoration',
    shortDescription: 'Balloon arches and clusters arranged around a party backdrop in your chosen colours.',
    fullDescription: 'Balloon arches and clusters arranged around a party backdrop in your chosen colours.',
    highlights: ['Balloon garlands', 'Display stands'],
    image: clientLooks['violet-balloon-stage'].image,
    imageAlt: clientLooks['violet-balloon-stage'].alt,
    category: 'Balloon',
  },
  {
    id: 'floral-decoration',
    slug: 'floral-decoration',
    title: 'Floral Decoration',
    shortDescription:
      'Lush fresh-flower artistry across mandaps, chandeliers, staircases, pillars, and dining tablescapes.',
    fullDescription:
      'Flowers are the soul of Vetri Wedding Event Planners. From traditional South Indian jasmine strings to architectural rose-and-hydrangea urn arrangements, we source fresh blooms and design them with painterly balance.',
    highlights: [
      'Red rose, jasmine, marigold, and hydrangea designs',
      'Table urns, aisle petals, and hanging floral clouds',
      'Brass kuthuvilakku and candlelit votive styling',
    ],
    image: clientLooks['flower-urns'].image,
    imageAlt: clientLooks['flower-urns'].alt,
    category: 'Floral',
  },
  {
    id: 'shop-opening-decoration',
    slug: 'shop-opening-decoration',
    title: 'Shop Opening Decoration',
    shortDescription: 'Entrance decoration that frames the ribbon cutting and welcomes customers into the shop.',
    fullDescription: 'Entrance decoration that frames the ribbon cutting and welcomes customers into the shop.',
    highlights: ['Doorway styling', 'Ribbon-cutting area'],
    image: shop_openingConcept,
    imageAlt: 'Design inspiration: Red opening ribbon across a storefront framed by marigolds.',
    isConcept: true,
    category: 'Shop Opening',
  },
];
