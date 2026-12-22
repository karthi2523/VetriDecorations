import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import heroImg from '../../assets/images/hero.jpg';
import img2 from '../../assets/images/2.jpg';
import img4 from '../../assets/images/4.jpg';
import { siteConfig } from '../../config/siteConfig';
import { Reveal } from '../common/Reveal';
import { SectionHeading } from '../common/SectionHeading';
import { FloralDecoration } from '../animations/FloralDecoration';
import { GoldenParticles } from '../animations/GoldenParticles';
import { AmbientLighting } from '../animations/AmbientLighting';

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
  const { scrollYProgress } = useScroll({
    target: mediaRef,
    offset: ['start end', 'end start'],
  });
  const floatY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <>
      <section
        id="about"
        className="relative py-24 sm:py-32 bg-ivory overflow-hidden"
      >
        <AmbientLighting variant="light" />
        <FloralDecoration position="top-right" tone="gold" />
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
            {/* Editorial overlapping images with subtle parallax */}
            <div ref={mediaRef} className="lg:col-span-6 relative">
              <Reveal>
                <div className="relative pb-12 sm:pb-16 pr-6 sm:pr-14">
                  <div className="relative overflow-hidden border border-beige-deep/80 bg-beige aspect-[4/4.3]">
                    <img
                      src={heroImg}
                      alt="Sunset carved wedding mandap draped in blush pink fabrics and roses"
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                  <motion.div
                    style={{ y: floatY }}
                    className="absolute right-0 bottom-0 w-[52%] sm:w-[46%] aspect-[4/3.6] overflow-hidden border-[6px] border-ivory shadow-[0_20px_50px_rgba(36,15,21,0.16)] bg-beige"
                  >
                    <img
                      src={img4}
                      alt="Candlelit blush pink dining tablescape with golden floral urn"
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                    />
                  </motion.div>
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute -left-4 -top-4 w-24 h-24 border-l border-t border-gold/55 pointer-events-none"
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

      {/* Architectural 50/50 split band inspired by Lyfe Hotels & Louis Poulsen */}
      {!compact && (
        <section
          aria-label="Architecture and Lighting Philosophy"
          className="grid grid-cols-1 lg:grid-cols-2 border-y border-gold/25 overflow-hidden"
        >
          <div className="relative aspect-[16/11] lg:aspect-auto lg:min-h-[520px] overflow-hidden bg-espresso">
            <img
              src={img2}
              alt="Champagne gold arched reception stage illuminated by crystal chandeliers"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
          <div className="relative bg-burgundy text-ivory flex items-center px-7 py-16 sm:px-14 lg:px-20 overflow-hidden">
            <AmbientLighting variant="dark" />
            <div className="absolute inset-0 pointer-events-none">
              <GoldenParticles count={22} />
            </div>
            <FloralDecoration position="bottom-right" tone="light" />
            <Reveal className="relative z-10 max-w-lg">
              <div className="flex items-center gap-3.5 text-[11px] font-medium uppercase tracking-[0.28em] text-gold-light">
                <span className="w-9 h-px bg-gold-light" aria-hidden="true" />
                <span>Architecture &amp; Light</span>
              </div>
              <h2 className="mt-5 font-serif text-4xl sm:text-5xl font-normal leading-[1.06] text-ivory">
                Quiet grandeur, composed in{' '}
                <em className="italic text-blush">warm light</em>
              </h2>
              <p className="mt-5 text-[15px] leading-[1.85] text-ivory/80">
                Like luxury hospitality spaces, memorable wedding venues depend on
                proportion, texture, and warm golden illumination. Every arch, chandelier
                drop, and floral cluster is composed so the room feels serene by day and
                cinematic after dusk.
              </p>
              <Link
                to="/packages"
                className="mt-8 group inline-flex items-center gap-2.5 rounded-full border border-ivory/45 px-7 py-3 text-xs uppercase tracking-[0.16em] font-medium text-ivory hover:bg-ivory hover:text-burgundy transition-colors"
              >
                <span>Explore Collections</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>
        </section>
      )}
    </>
  );
}
