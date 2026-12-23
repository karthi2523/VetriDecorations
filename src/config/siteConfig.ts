import type { StatItem } from '../types';

export interface SiteConfig {
  established: number;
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
  established: 2012,
  brandName: 'Vetri Wedding Event Planners',
  brandSubtitle: 'Wedding & Event Decoration',
  tagline: 'Your wedding, in full bloom.',
  description:
    'From intimate ceremonies to grand receptions, we design every floral and architectural detail around your story.',
  contact: {
    whatsappNumber: '919578886322',
    phoneDisplay: '+91 9578886322',
    phoneHref: 'tel:+919578886322',
    email: 'vetridecors.in@gmail.com',
    instagramHandle: '',
    instagramUrl: '',
    address: 'Karur, Tamil Nadu',
    googleMapsEmbedUrl: '',
    workingHours: [{ days: 'Every day', hours: '24/7' }],
  },
  stats: [],
  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'Gallery', to: '/gallery' },
    { label: 'Contact', to: '/contact' },
  ],
};
