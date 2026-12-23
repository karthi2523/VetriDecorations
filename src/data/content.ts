import type { BeforeAfterItem, FaqItem, TestimonialItem } from '../types';

/**
 * Add only genuine matching before-and-after transformation photographs.
 * The Before & After section remains hidden automatically while this array is empty.
 */
export const beforeAfterItems: BeforeAfterItem[] = [];

/**
 * Add only verified real customer testimonials.
 * Do not publish fabricated reviews. Section shows a tasteful empty notice or stays hidden when empty.
 */
export const testimonials: TestimonialItem[] = [];

export const faqs: FaqItem[] = [
  {
    id: 'booking-process',
    category: 'Booking Process',
    question: 'How does the booking process work?',
    answer:
      'Start by sharing your event date, venue, and preferred look through our Wedding Planner or WhatsApp enquiry. We will follow up to schedule a design consultation, refine your concept and moodboard, and provide a tailored proposal before reserving your date.',
  },
  {
    id: 'advance-notice',
    category: 'Booking Process',
    question: 'How early should we book our wedding décor?',
    answer:
      'For peak wedding seasons and multi-event celebrations, we recommend reaching out as soon as your venue and dates are finalized so we can reserve floral sourcing and our production team exclusively for you.',
  },
  {
    id: 'customisation',
    category: 'Customisation',
    question: 'Can every décor design and colour palette be customised?',
    answer:
      'Yes. Every gallery look is only a starting point for inspiration. We tailor colour palettes, flower selections, drapes, seating styles, brass accents, and stage proportions to match your attire, rituals, and venue architecture.',
  },
  {
    id: 'locations',
    category: 'Locations',
    question: 'Which cities and venues do you cover?',
    answer:
      'We style indoor banquet halls, open lawns, lakeside venues, and intimate home celebrations. Share your city and venue during enquiry and we will confirm travel, logistics, and availability.',
  },
  {
    id: 'pricing-quotes',
    category: 'Pricing & Payment',
    question: 'How is decoration pricing calculated?',
    answer:
      'Wedding and event décor pricing depends on venue dimensions, seasonal fresh flower rates, structure complexity, lighting requirements, and travel logistics. Share your event details via WhatsApp or our consultation form for an accurate, tailored quote with no hidden assumptions.',
  },
  {
    id: 'payment-cancellation',
    category: 'Pricing & Payment',
    question: 'What are your payment and cancellation terms?',
    answer:
      'Milestone payment schedules, advance booking retainers, and rescheduling or cancellation terms are clearly documented in your personalized proposal prior to confirmation.',
  },
];
