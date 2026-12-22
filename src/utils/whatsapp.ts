import { siteConfig } from '../config/siteConfig';
import type { PlannerFormData } from '../types';

export function buildWhatsAppUrl(message: string): string {
  const number = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  return number
    ? `https://wa.me/${number}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;
}

export function buildLookEnquiryMessage(lookTitle: string): string {
  return `Hello ${siteConfig.brandName}, I would like to enquire about the "${lookTitle}" décor inspiration for my upcoming event. Could you please share availability and details?`;
}

export function buildServiceEnquiryMessage(serviceTitle: string): string {
  return `Hello ${siteConfig.brandName}, I am interested in your ${serviceTitle} service. Could you please share availability and consultation details?`;
}

export function buildPackageEnquiryMessage(packageName: string): string {
  return `Hello ${siteConfig.brandName}, I would like to request a quote for the ${packageName} decoration package.`;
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

export function buildContactEnquiryMessage(fields: {
  name: string;
  phone: string;
  email?: string;
  eventDate?: string;
  message: string;
}): string {
  const lines = [
    `Hello ${siteConfig.brandName}, I’m ${fields.name}.`,
    `• Phone: ${fields.phone}`,
  ];
  if (fields.email) lines.push(`• Email: ${fields.email}`);
  if (fields.eventDate) lines.push(`• Event Date: ${fields.eventDate}`);
  lines.push(`• Message: ${fields.message}`);
  return lines.join('\n');
}
