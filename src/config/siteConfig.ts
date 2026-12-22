import type { StatItem } from '../types';

export interface SiteConfig {
  brandName: string;
  brandSubtitle: string;
  tagline: string;
  description: string;
  contact: {
    /** Digits only with country code (e.g. '919876543210'). Leave empty to let users pick a recipient in WhatsApp. */
    whatsappNumber: string;
    phoneDisplay: string;
    phoneHref: string;
    email: string;
    instagramHandle: string;
    instagramUrl: string;
    address: string;
    /** Optional Google Maps embed URL. Section hides map iframe when empty. */
    googleMapsEmbedUrl: string;
    workingHours: {
      days: string;
      hours: string;
    }[];
  };
  /** Populate only with verified real business figures. Hidden automatically when empty. */
  stats: StatItem[];
  navLinks: {
    label: string;
    to: string;
  }[];
}

export const siteConfig: SiteConfig = {
  brandName: 'Vetri Decor',
  brandSubtitle: 'Wedding & Event Decoration',
  tagline: 'Your wedding, in full bloom.',
  description:
    'From intimate ceremonies to grand receptions, we design every floral and architectural detail around your story.',
  contact: {
    whatsappNumber: '',
    phoneDisplay: '',
    phoneHref: '',
    email: '',
    instagramHandle: '',
    instagramUrl: '',
    address: '',
    googleMapsEmbedUrl: '',
    workingHours: [
      { days: 'Monday – Saturday', hours: 'By appointment (configure studio hours)' },
      { days: 'Sunday', hours: 'Events & scheduled consultations' },
    ],
  },
  stats: [],
  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'Gallery', to: '/gallery' },
    { label: 'Packages', to: '/packages' },
    { label: 'Contact', to: '/contact' },
  ],
};
