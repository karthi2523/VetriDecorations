export type GalleryCategory = 'All' | 'Wedding' | 'Reception' | 'Birthday' | 'Entrance' | 'Floral' | 'Outdoor' | 'Lighting';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  image: string;
  alt: string;
  subtitle: string;
  description: string;
  palette: string[];
  srcSet: string;
  width: number;
  height: number;
}

export interface ServiceItem {
  isConcept?: boolean;
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  category: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  eventType: string;
  location: string;
  quote: string;
  image?: string;
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  description?: string;
}

export interface StatItem {
  id: string;
  value: number;
  suffix?: string;
  label: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface PlannerFormData {
  eventType: string;
  decorStyle: string;
  colorTheme: string;
  budgetRange: string;
  eventDate: string;
  location: string;
  guestCount?: string;
  inspirationLook?: string;
  name: string;
  phone: string;
  email?: string;
  notes?: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: 'success' | 'info' | 'error';
}
