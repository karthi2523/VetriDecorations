import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { services } from '../../data/services';
import type { ServiceItem } from '../../types';
import { buildServiceEnquiryMessage, buildWhatsAppUrl } from '../../utils/whatsapp';
import { Reveal } from '../common/Reveal';
import { SectionHeading } from '../common/SectionHeading';
import { FloralDecoration } from '../animations/FloralDecoration';
import { SpatialCard } from '../spatial/SpatialCard';
import { SmartImage } from '../common/SmartImage';

interface ServicesSectionProps {
  showAll?: boolean;
}

export function ServicesSection({ showAll = true }: ServicesSectionProps) {
  const [selected, setSelected] = useState<ServiceItem | null>(null);
  const items = showAll ? services : services.slice(0, 6);

  return (
    <section
      id="services"
      className="relative py-20 sm:py-28 bg-beige/60 border-y border-beige-deep/60 overflow-hidden"
    >
      <FloralDecoration position="top-left" tone="gold" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <SectionHeading
            eyebrow="Our Services"
            title="From aisle to"
            italicWord="afterparty"
            description="Every ceremony, stage, and floral installation is thoughtfully designed around your rituals, venue, and aesthetic vision."
          />
          <p className="text-xs uppercase tracking-[0.2em] text-muted lg:pb-2">
            {services.length} Signature Offerings
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
          {items.map((service, idx) => (
            <Reveal key={service.id} delay={(idx % 3) * 0.06}>
              <SpatialCard>
                <article className="group h-full flex flex-col bg-ivory border border-beige-deep/80 overflow-hidden transition-shadow duration-500 hover:shadow-[0_22px_50px_-10px_rgba(28,20,24,0.16)]">
                {/* Media or tasteful lotus motif when unique image isn't yet supplied */}
                <div className="relative aspect-[16/11] overflow-hidden bg-ivory-soft">
                  {service.image ? (
                    <SmartImage
                      src={service.image}
                      alt={service.imageAlt || service.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-ivory-soft via-beige/60 to-blush/25 p-6 text-center">
                      <svg
                        width="44"
                        height="40"
                        viewBox="0 0 50 46"
                        fill="none"
                        stroke="#B8924A"
                        strokeWidth="1.2"
                        aria-hidden="true"
                        className="opacity-70 transition-transform duration-500 group-hover:scale-110"
                      >
                        <path d="M25 40Q6 23 25 3Q44 23 25 40ZM25 40Q5 35 7 12L17 17M25 40Q45 35 43 12L33 17M25 40Q5 44 1 24L9 26M25 40Q45 44 49 24L41 26" />
                      </svg>
                      <span className="mt-3 text-[10px] uppercase tracking-[0.26em] text-muted">
                        {service.category}
                      </span>
                    </div>
                  )}
                  <span className="absolute top-3.5 left-3.5 bg-ivory/92 backdrop-blur-xs text-burgundy text-[10px] font-medium uppercase tracking-[0.2em] px-3 py-1 border border-beige-deep/70">
                    {service.category}
                  </span>
                </div>

                <div className="flex-1 flex flex-col p-6">
                  <h3 className="font-serif text-[26px] leading-snug text-burgundy group-hover:text-gold transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted flex-1">
                    {service.shortDescription}
                  </p>

                  <div className="mt-6 pt-4 border-t border-beige-deep/70 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setSelected(service)}
                      className="text-xs uppercase tracking-[0.16em] font-medium text-burgundy hover:text-gold transition-colors"
                    >
                      View Details
                    </button>
                    <a
                      href={buildWhatsAppUrl(buildServiceEnquiryMessage(service.title))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-medium text-gold hover:text-burgundy transition-colors"
                    >
                      <span>Enquire</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
              </SpatialCard>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Service Details Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-espresso/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-ivory border border-gold/30 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close service details"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-ivory/95 border border-beige-deep flex items-center justify-center text-burgundy hover:bg-burgundy hover:text-ivory transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {selected.image && (
                <div className="aspect-[16/9] w-full overflow-hidden bg-beige">
                  <SmartImage
                    src={selected.image}
                    alt={selected.imageAlt || selected.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="p-7 sm:p-9">
                <p className="text-[11px] uppercase tracking-[0.26em] text-gold font-medium">
                  {selected.category}
                </p>
                <h3
                  id="service-modal-title"
                  className="mt-2 font-serif text-3xl sm:text-4xl text-burgundy"
                >
                  {selected.title}
                </h3>
                <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-ink/85">
                  {selected.fullDescription}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {selected.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-ink/85"
                    >
                      <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-beige-deep flex flex-wrap items-center gap-4">
                  <a
                    href={buildWhatsAppUrl(buildServiceEnquiryMessage(selected.title))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-burgundy text-ivory px-7 py-3 text-xs uppercase tracking-[0.16em] font-medium hover:bg-burgundy-mid transition-colors"
                  >
                    <span>Enquire on WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="text-xs uppercase tracking-[0.16em] text-muted hover:text-burgundy transition-colors px-3 py-2"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
