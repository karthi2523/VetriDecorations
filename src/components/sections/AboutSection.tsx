import { SmartImage } from '../common/SmartImage';
import { clientLooks } from '../../data/gallery';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { siteConfig } from '../../config/siteConfig';
import { Reveal } from '../common/Reveal';
import { SectionHeading } from '../common/SectionHeading';
import { FloralDecoration } from '../animations/FloralDecoration';
import { GoldenParticles } from '../animations/GoldenParticles';
import { AmbientLighting } from '../animations/AmbientLighting';
import { AnimatedButton } from '../animations/AnimatedButton';
import { MagneticButton } from '../spatial/MagneticButton';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';

function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

interface AboutSectionProps {
  compact?: boolean;
}

export function AboutSection({ compact = false }: AboutSectionProps) {
  const hasStats = siteConfig.stats.length > 0;
  const mediaRef = useRef<HTMLDivElement>(null);
  const archRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPreference();
  const { scrollYProgress } = useScroll({
    target: mediaRef,
    offset: ['start end', 'end start'],
  });
  const floatY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  const { scrollYProgress: archProgress } = useScroll({
    target: archRef,
    offset: ['start end', 'end start'],
  });
  const archY = useTransform(archProgress, [0, 1], ['-4%', '4%']);
  const archScale = useTransform(archProgress, [0, 0.5, 1], [1.1, 1.05, 1.02]);

  return (
    <>
      <section
        id="about"
        className="relative py-16 sm:py-24 bg-ivory overflow-hidden"
      >
        <AmbientLighting variant="light" />
        <FloralDecoration position="top-right" tone="gold" />
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
            {/* Editorial overlapping images with subtle parallax */}
            <div ref={mediaRef} className="lg:col-span-6 relative">
              <Reveal>
                <div className="relative pb-6 sm:pb-16 pr-4 sm:pr-14">
                  {/* Lead South Indian wedding mandap photograph (landscape ratio preserves full pillars & bowls) */}
                  <div className="relative overflow-hidden rounded-xl border border-beige-deep/90 bg-beige aspect-[16/10] shadow-[0_22px_55px_-18px_rgba(28,20,24,0.22)]">
                    <button
                      type="button"
                      className="group block w-full h-full cursor-zoom-in"
                      aria-label={`View ${clientLooks['wedding-mandap'].title}`}
                      onClick={() =>
                        window.dispatchEvent(
                          new CustomEvent('design-preview', {
                            detail: {
                              id: 'wedding-mandap',
                              ids: ['wedding-mandap', 'peacock-backdrop', 'garden-wall'],
                            },
                          }),
                        )
                      }
                    >
                      <SmartImage
                        src={clientLooks['wedding-mandap'].image}
                        alt={clientLooks['wedding-mandap'].alt}
                        sizes="(min-width: 1024px) 46vw, 95vw"
                        loading="lazy"
                        style={{ objectPosition: '50% 44%' }}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </button>
                  </div>

                  {/* Overlapping antique-gold brass & jasmine detail photograph (fully visible on desktop & mobile) */}
                  <motion.div
                    style={{ y: floatY }}
                    className="relative sm:absolute right-0 sm:bottom-0 -mt-10 sm:mt-0 ml-auto w-[62%] sm:w-[40%] aspect-[4/4.6] rounded-xl overflow-hidden border-[6px] border-ivory ring-1 ring-gold/30 shadow-[0_26px_60px_-14px_rgba(28,20,24,0.28)] bg-beige z-10"
                  >
                    <button
                      type="button"
                      className="group block w-full h-full cursor-zoom-in"
                      aria-label={`View ${clientLooks['peacock-backdrop'].title}`}
                      onClick={() =>
                        window.dispatchEvent(
                          new CustomEvent('design-preview', {
                            detail: {
                              id: 'peacock-backdrop',
                              ids: ['wedding-mandap', 'peacock-backdrop', 'garden-wall'],
                            },
                          }),
                        )
                      }
                    >
                      <SmartImage
                        src={clientLooks['peacock-backdrop'].image}
                        alt={clientLooks['peacock-backdrop'].alt}
                        sizes="(min-width: 1024px) 20vw, 55vw"
                        loading="lazy"
                        style={{ objectPosition: '50% 50%' }}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </button>
                  </motion.div>

                  {/* Delicate champagne-gold corner accent */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute -left-4 -top-4 w-24 h-24 border-l border-t border-gold/60 pointer-events-none"
                  />
                </div>
              </Reveal>
            </div>

            {/* Editorial copy */}
            <Reveal delay={0.12} className="lg:col-span-6 lg:pl-8">
              <SectionHeading
                eyebrow="Our Story"
                title="Crafted with"
                italicWord="timeless grace"
              />
              <p className="mt-6 text-[15px] leading-[1.9] text-ink/85">
                At <strong className="font-medium text-burgundy">{siteConfig.brandName}</strong>,
                every celebration begins with listening. Inspired by the richness of Indian
                wedding traditions and refined editorial aesthetics, we shape mandaps, stages,
                and floral environments that honour your rituals while feeling effortlessly
                personal.
              </p>
              <p className="mt-4 text-[15px] leading-[1.9] text-muted">
                From crimson rose-and-jasmine canopies to candlelit blush dining tables and
                sunlit marigold haldi swings, our craft pairs fresh botanicals, artisanal
                lighting, and calm architectural proportion.
              </p>

              <div className="mt-8 pt-6 border-t border-beige-deep grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <p className="font-serif text-xl text-burgundy">Bespoke Florals</p>
                  <p className="text-xs text-muted mt-1 leading-relaxed">
                    Fresh seasonal blooms curated for your colour story.
                  </p>
                </div>
                <div>
                  <p className="font-serif text-xl text-burgundy">Ritual-Ready</p>
                  <p className="text-xs text-muted mt-1 leading-relaxed">
                    Layouts that balance beauty with family comfort.
                  </p>
                </div>
                <div>
                  <p className="font-serif text-xl text-burgundy">Refined Lighting</p>
                  <p className="text-xs text-muted mt-1 leading-relaxed">
                    Warm ambient tones designed for photography.
                  </p>
                </div>
              </div>

              {hasStats && (
                <div className="mt-10 pt-8 border-t border-beige-deep grid grid-cols-2 sm:grid-cols-4 gap-6">
                  {siteConfig.stats.map((stat) => (
                    <div key={stat.id}>
                      <p className="font-serif text-4xl text-burgundy">
                        <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                      </p>
                      <p className="text-xs uppercase tracking-[0.14em] text-muted mt-1">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-9 flex flex-wrap items-center gap-5">
                {!compact && (
                  <Link
                    to="/about"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-burgundy text-ivory px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-medium hover:bg-burgundy-mid transition-colors"
                  >
                    <span>Discover Our Approach</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                )}
                <Link
                  to="/planner"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-medium text-burgundy border-b border-gold pb-1 hover:text-gold transition-colors"
                >
                  <span>Start planning your celebration</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Architectural 60/40 asymmetric split band inspired by Italic, HUMAHOME & Archi Green */}
      {!compact && (
        <section
          aria-label="Architecture and Lighting Philosophy"
          className="relative grid grid-cols-1 lg:grid-cols-12 border-y border-gold/30 overflow-hidden bg-burgundy"
        >
          {/* Photograph side (~58–60% desktop width) */}
          <div
            ref={archRef}
            className="relative lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[560px] overflow-hidden bg-espresso"
          >
            <motion.button
              type="button"
              style={reduced ? undefined : { y: archY, scale: archScale }}
              initial={reduced ? { opacity: 1 } : { opacity: 0.75 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="group block w-full h-full cursor-zoom-in will-change-transform"
              aria-label={`View ${clientLooks['garden-stage'].title}`}
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent('design-preview', {
                    detail: {
                      id: 'garden-stage',
                      ids: ['wedding-mandap', 'peacock-backdrop', 'garden-stage'],
                    },
                  }),
                )
              }
            >
              <SmartImage
                src={clientLooks['garden-stage'].image}
                alt={clientLooks['garden-stage'].alt}
                sizes="(min-width: 1024px) 60vw, 100vw"
                loading="lazy"
                style={{ objectPosition: '50% 62%' }}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </motion.button>

            {/* Subtle warm vignette along the seam joining the burgundy panel */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#3f1320]/45 to-transparent"
            />
          </div>

          {/* Content panel side (~40–42% desktop width) */}
          <div className="relative lg:col-span-5 bg-gradient-to-br from-burgundy via-[#5a1e30] to-[#3f1320] text-ivory flex items-center px-7 py-16 sm:px-12 lg:px-14 xl:px-16 overflow-hidden">
            {/* Subtle overlapping champagne-gold architectural accent line across the seam */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute left-0 top-12 bottom-12 w-px bg-gradient-to-b from-transparent via-gold/60 to-transparent"
            />
            <AmbientLighting variant="dark" />
            <div className="hidden sm:block absolute inset-0 pointer-events-none">
              <GoldenParticles count={20} />
            </div>
            <FloralDecoration position="bottom-right" tone="light" />

            <Reveal className="relative z-10 max-w-md">
              <div className="flex items-center gap-3.5 text-[11px] font-medium uppercase tracking-[0.28em] text-gold-light">
                <span className="w-9 h-px bg-gold-light" aria-hidden="true" />
                <span>Architecture &amp; Light</span>
              </div>
              <h2 className="mt-5 font-serif text-4xl sm:text-5xl font-normal leading-[1.06] text-ivory">
                Quiet grandeur, composed in{' '}
                <em className="italic text-blush">warm light</em>
              </h2>
              <p className="mt-5 text-[15px] leading-[1.85] text-ivory/82">
                Like luxury hospitality spaces, memorable wedding venues depend on
                proportion, texture, and warm golden illumination. Every arch, chandelier
                drop, and floral cluster is composed so the room feels serene by day and
                cinematic after dusk.
              </p>

              <div className="mt-9">
                <MagneticButton>
                  <AnimatedButton to="/services" variant="outline">
                    <span>Explore Services</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </AnimatedButton>
                </MagneticButton>
              </div>
            </Reveal>
          </div>
        </section>
      )}
    </>
  );
}
