import { siteConfig } from '../config/siteConfig';
import type { PlannerFormData } from '../types';

export function buildWhatsAppUrl(message: string): string {
  const number = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  return number
    ? `https://wa.me/${number}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;
}

export function buildDesignEnquiry(service: string, designId: string, route: string, reference: string) {
  const link = new URL(window.location.href);
  link.hash = '/' + route + '?design=' + encodeURIComponent(reference);
  return buildWhatsAppUrl([
    `Hello ${siteConfig.brandName}, I am interested in this decoration design.`,
    '',
    `Service: ${service}`,
    `Design ID: ${designId}`,
    link.href,
    '',
    'Could you please share the pricing and availability?',
  ].join('\n'));
}

export function buildServiceEnquiryMessage(serviceTitle: string): string {
  return `Hello ${siteConfig.brandName}, I am interested in your ${serviceTitle} service. Could you please share availability and consultation details?`;
}

export function buildPlannerEnquiryMessage(data: PlannerFormData): string {
  const lines = [
    `Hello ${siteConfig.brandName}, I’m ${data.name}.`,
    `I would like to plan décor for my upcoming event:`,
    `• Event Type: ${data.eventType}`,
    `• Décor Style: ${data.decorStyle}`,
    `• Colour Theme: ${data.colorTheme}`,
    `• Budget Range: ${data.budgetRange}`,
    `• Event Date: ${data.eventDate}`,
    `• City / Venue: ${data.location}`,
  ];
  if (data.guestCount) lines.push(`• Estimated Guests: ${data.guestCount}`);
  if (data.inspirationLook) lines.push(`• Inspiration Look: ${data.inspirationLook}`);
  if (data.phone) lines.push(`• Phone: ${data.phone}`);
  if (data.email) lines.push(`• Email: ${data.email}`);
  if (data.notes) lines.push(`• Notes: ${data.notes}`);
  lines.push('Could you share availability and next steps for a consultation?');
  return lines.join('\n');
}
