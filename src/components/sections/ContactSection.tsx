import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { clientLooks } from '../../data/gallery';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { SmartImage } from '../common/SmartImage';
import { FloralDecoration } from '../animations/FloralDecoration';
import { AmbientLighting } from '../animations/AmbientLighting';
import { AnimatedButton } from '../animations/AnimatedButton';
import { MagneticButton } from '../spatial/MagneticButton';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';

const contactGreeting = `Hello ${siteConfig.brandName}, I would like to discuss decoration ideas and availability for my upcoming celebration.`;

export function ContactSection() {
  const { contact } = siteConfig;
  const mediaRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPreference();
  const featuredPhoto = clientLooks['ivory-flower-frame'];

  const { scrollYProgress } = useScroll({
    target: mediaRef,
    offset: ['start end', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);
  const photoScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.06, 1.02, 1.0]);

  const whatsappUrl = buildWhatsAppUrl(contactGreeting);

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-24 bg-beige/45 border-t border-beige-deep/70 overflow-hidden"
    >
      <AmbientLighting variant="light" />
      <FloralDecoration position="bottom-right" tone="gold" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Photograph Side */}
          <div ref={mediaRef} className="lg:col-span-6">
            <motion.div
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative bg-ivory p-2.5 border border-beige-deep/90 shadow-[0_22px_55px_-18px_rgba(28,20,24,0.2)]"
            >
              <div className="relative overflow-hidden aspect-[4/3.1] bg-beige">
                <motion.button
                  type="button"
                  style={reduced ? undefined : { y: photoY, scale: photoScale }}
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent('design-preview', {
                        detail: {
                          id: featuredPhoto.id,
                          ids: [featuredPhoto.id],
                        },
                      }),
                    )
                  }
                  aria-label={`View ${featuredPhoto.title}`}
                  className="group block w-full h-full cursor-zoom-in will-change-transform"
                >
                  <SmartImage
                    src={featuredPhoto.image}
                    alt={featuredPhoto.alt}
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    loading="lazy"
                    style={{ objectPosition: '50% 50%' }}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </motion.button>
              </div>
              <div className="pt-3 pb-1 px-1.5 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-muted">
                <span>{featuredPhoto.title}</span>
                <span className="text-gold">Est. {siteConfig.established}</span>
              </div>
            </motion.div>
          </div>

          {/* Personal Studio Invitation Side */}
          <div className="lg:col-span-6 lg:pl-4 space-y-7">
            <motion.div
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-3.5 text-[11px] font-medium uppercase tracking-[0.28em] text-gold">
                <span className="w-9 h-px bg-gold" aria-hidden="true" />
                <span>Personal Invitation</span>
              </div>

              <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[56px] font-normal leading-[1.04] tracking-[-0.02em] text-burgundy">
                Let’s create something{' '}
                <em className="font-serif italic font-normal text-gold">
                  unforgettable.
                </em>
              </h2>

              <p className="mt-5 text-[15px] leading-[1.85] text-ink/80 max-w-lg">
                Whether you are planning a sacred temple mandap, an intimate family ceremony,
                or a grand reception in {contact.address}, reach out directly—we would be
                honoured to bring your celebration to life.
              </p>
            </motion.div>

            {/* Primary Direct-Contact Actions */}
            <motion.div
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton>
                <AnimatedButton href={whatsappUrl} external variant="primary">
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </AnimatedButton>
              </MagneticButton>

              {contact.phoneHref && (
                <MagneticButton>
                  <a
                    href={contact.phoneHref}
                    className="group inline-flex items-center gap-2 rounded-full border border-burgundy/35 bg-ivory px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-medium text-burgundy hover:border-gold hover:bg-ivory-soft transition-colors"
                  >
                    <Phone className="w-4 h-4 text-gold transition-transform group-hover:scale-110" />
                    <span>Call Us</span>
                  </a>
                </MagneticButton>
              )}

              {contact.email && (
                <MagneticButton>
                  <a
                    href={`mailto:${contact.email}`}
                    className="group inline-flex items-center gap-2 rounded-full border border-burgundy/35 bg-ivory px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-medium text-burgundy hover:border-gold hover:bg-ivory-soft transition-colors"
                  >
                    <Mail className="w-4 h-4 text-gold transition-transform group-hover:scale-110" />
                    <span>Send Email</span>
                  </a>
                </MagneticButton>
              )}
            </motion.div>

            {/* Refined Clickable Contact Directory */}
            <motion.div
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="pt-6 border-t border-beige-deep grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5"
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3.5"
              >
                <span className="w-10 h-10 rounded-full bg-ivory border border-beige-deep flex items-center justify-center text-burgundy group-hover:border-gold group-hover:text-gold transition-colors shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-gold font-medium">
                    WhatsApp
                  </p>
                  <p className="text-sm text-burgundy mt-0.5 group-hover:underline underline-offset-4">
                    {contact.phoneDisplay}
                  </p>
                </div>
              </a>

              {contact.phoneHref && (
                <a href={contact.phoneHref} className="group flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-full bg-ivory border border-beige-deep flex items-center justify-center text-burgundy group-hover:border-gold group-hover:text-gold transition-colors shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-gold font-medium">
                      Telephone
                    </p>
                    <p className="text-sm text-burgundy mt-0.5 group-hover:underline underline-offset-4">
                      {contact.phoneDisplay}
                    </p>
                  </div>
                </a>
              )}

              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="group flex items-start gap-3.5"
                >
                  <span className="w-10 h-10 rounded-full bg-ivory border border-beige-deep flex items-center justify-center text-burgundy group-hover:border-gold group-hover:text-gold transition-colors shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-gold font-medium">
                      Email
                    </p>
                    <p className="text-sm text-burgundy mt-0.5 break-all group-hover:underline underline-offset-4">
                      {contact.email}
                    </p>
                  </div>
                </a>
              )}

              {contact.address && (
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-full bg-ivory border border-beige-deep flex items-center justify-center text-burgundy shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-gold font-medium">
                      Location
                    </p>
                    <p className="text-sm text-ink/85 mt-0.5">{contact.address}</p>
                  </div>
                </div>
              )}

              {contact.workingHours.length > 0 && (
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-full bg-ivory border border-beige-deep flex items-center justify-center text-burgundy shrink-0">
                    <Clock className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-gold font-medium">
                      Availability
                    </p>
                    <p className="text-sm text-ink/85 mt-0.5">
                      {contact.workingHours
                        .map((item) => `${item.days} · ${item.hours}`)
                        .join(' | ')}
                    </p>
                  </div>
                </div>
              )}

              {contact.instagramUrl && (
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3.5"
                >
                  <span className="w-10 h-10 rounded-full bg-ivory border border-beige-deep flex items-center justify-center text-burgundy group-hover:border-gold group-hover:text-gold transition-colors shrink-0">
                    <Instagram className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-gold font-medium">
                      Instagram
                    </p>
                    <p className="text-sm text-burgundy mt-0.5 group-hover:underline underline-offset-4">
                      {contact.instagramHandle || 'Follow us'}
                    </p>
                  </div>
                </a>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
