import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { services } from '../../data/services';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { BrandLogo } from '../common/BrandLogo';
import { GoldenParticles } from '../animations/GoldenParticles';
import { FloralDecoration } from '../animations/FloralDecoration';
import { MagneticButton } from '../spatial/MagneticButton';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const { contact } = siteConfig;
  const featuredServices = services.slice(0, 6);

  return (
    <footer className="relative bg-gradient-to-b from-burgundy via-[#551b2c] to-[#3a111d] text-ivory/90 border-t border-gold/30 overflow-hidden">
      <div className="hidden sm:block absolute inset-0 pointer-events-none opacity-60">
        <GoldenParticles count={14} />
      </div>
      <FloralDecoration position="top-right" tone="light" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block group">
              <BrandLogo tone="light" showSubtitle />
            </Link>
            <p className="text-sm text-ivory/75 leading-relaxed max-w-xs">
              {siteConfig.description}
            </p>
            <p className="text-[11px] uppercase tracking-[0.22em] text-gold-light/85">
              Est. {siteConfig.established} &middot; {contact.address}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={buildWhatsAppUrl(
                  `Hello ${siteConfig.brandName}, I would like to enquire about wedding décor.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Enquire on WhatsApp"
                className="w-10 h-10 rounded-full border border-ivory/25 flex items-center justify-center text-ivory hover:bg-gold hover:border-gold hover:text-espresso transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              {contact.instagramUrl && (
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow on Instagram"
                  className="w-10 h-10 rounded-full border border-ivory/25 flex items-center justify-center text-ivory hover:bg-gold hover:border-gold hover:text-espresso transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {contact.phoneHref && (
                <a
                  href={contact.phoneHref}
                  aria-label="Call us"
                  className="w-10 h-10 rounded-full border border-ivory/25 flex items-center justify-center text-ivory hover:bg-gold hover:border-gold hover:text-espresso transition-colors"
                >
                  <Phone className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-serif text-xl text-gold-light mb-4">Explore</h3>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              {siteConfig.navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-gold-light transition-colors inline-flex items-center gap-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/planner"
                  className="hover:text-gold-light transition-colors inline-flex items-center gap-1 text-blush"
                >
                  Wedding Planner
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-serif text-xl text-gold-light mb-4">Services</h3>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              {featuredServices.map((service) => (
                <li key={service.id}>
                  <Link
                    to="/services"
                    className="hover:text-gold-light transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-xl text-gold-light">Consultations</h3>
            <div className="space-y-3 text-sm text-ivory/75">
              {contact.phoneDisplay && (
                <a
                  href={contact.phoneHref}
                  className="flex items-start gap-2.5 hover:text-gold-light transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0 mt-0.5 text-gold-light" />
                  <span>{contact.phoneDisplay}</span>
                </a>
              )}
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-start gap-2.5 hover:text-gold-light transition-colors break-all"
                >
                  <Mail className="w-4 h-4 shrink-0 mt-0.5 text-gold-light" />
                  <span>{contact.email}</span>
                </a>
              )}
              {contact.address && (
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-gold-light" />
                  <span>{contact.address} · Available 24/7</span>
                </p>
              )}
            </div>
            <div className="pt-2">
              <MagneticButton>
                <Link
                  to="/planner"
                  className="inline-flex items-center gap-2 rounded-full border border-ivory/40 px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-ivory hover:bg-ivory hover:text-burgundy transition-colors"
                >
                  <span>Plan Your Event</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-ivory/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/65">
          <p>
            © {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-ivory/80 hover:text-gold-light transition-colors uppercase tracking-[0.16em]"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
