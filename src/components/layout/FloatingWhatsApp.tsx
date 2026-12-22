import { MessageCircle } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    `Hello ${siteConfig.brandName}, I would like to enquire about wedding & event decoration.`,
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 group flex items-center gap-2.5 rounded-full bg-burgundy text-ivory pl-4 pr-4 sm:pr-5 py-3 shadow-[0_10px_30px_rgba(44,20,25,0.28)] border border-gold/40 hover:bg-burgundy-mid transition-all duration-300 hover:-translate-y-0.5"
    >
      <MessageCircle className="w-5 h-5 text-gold-light" />
      <span className="hidden sm:inline text-xs uppercase tracking-[0.16em] font-medium">
        WhatsApp
      </span>
    </a>
  );
}
