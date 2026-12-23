import { SmartImage } from '../common/SmartImage';
import { preload } from 'react-dom';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { heroSlides } from '../../data/gallery';
import { siteConfig } from '../../config/siteConfig';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { AmbientLighting } from '../animations/AmbientLighting';
import { GoldenParticles } from '../animations/GoldenParticles';
import { RosePetalEffect } from '../animations/RosePetalEffect';
import { ParallaxBackground } from '../animations/ParallaxBackground';
import { AnimatedButton } from '../animations/AnimatedButton';
import { MagneticButton } from '../spatial/MagneticButton';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';

const SLIDE_DURATION = 5500;
const CROSSFADE_DURATION = 0.8;

/** Slide-specific desktop & mobile focal points plus subtle Ken Burns pan vectors */
const slideChoreography = [
  { position: '50% 44%', mobilePosition: '50% 38%', fromX: '-1.2%', toX: '1.2%', fromY: '0.8%', toY: '-0.8%' }, // wedding-mandap
  { position: '50% 60%', mobilePosition: '50% 52%', fromX: '1.0%', toX: '-1.0%', fromY: '-0.5%', toY: '0.7%' }, // garden-wall
  { position: '50% 64%', mobilePosition: '50% 54%', fromX: '-0.8%', toX: '1.0%', fromY: '0.6%', toY: '-0.6%' }, // waterside-flowers
  { position: '50% 50%', mobilePosition: '50% 44%', fromX: '0.8%', toX: '-0.8%', fromY: '-0.6%', toY: '0.6%' }, // ivory-flower-frame
];

export function HeroSection() {
  preload(heroSlides[0].image, {
    as: 'image',
    imageSrcSet: heroSlides[0].srcSet,
    imageSizes: '100vw',
    fetchPriority: 'high',
  });

  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const isInitialMount = useRef(true);
  const sectionRef = useRef<HTMLElement>(null);
  const touchX = useRef(0);
  const reduced = useReducedMotionPreference();
  const total = heroSlides.length;
  const activeSlide = heroSlides[current];
  const choreo = slideChoreography[current] ?? slideChoreography[0];

  useEffect(() => {
    isInitialMount.current = false;
  }, []);

  // Reliable autoplay timer: starts immediately on mount, restarts on manual slide change
  useEffect(() => {
    if (paused || reduced || total <= 1) return;
    const timer = window.setTimeout(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, SLIDE_DURATION);
    return () => window.clearTimeout(timer);
  }, [current, paused, reduced, total]);

  // Preload & decode the next slide so crossfades never show a blank frame or blurry pop-in
  useEffect(() => {
    if (total <= 1) return;
    const nextSlide = heroSlides[(current + 1) % total];
    const img = new Image();
    img.sizes = '100vw';
    if (nextSlide.srcSet) img.srcset = nextSlide.srcSet;
    img.src = nextSlide.image;
    if (typeof img.decode === 'function') {
      img.decode().catch(() => {});
    }
  }, [current, total]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-triggered cinematic exit depth
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.18]);

  const go = (delta: number) => {
    setCurrent((prev) => (prev + delta + total) % total);
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Featured wedding décor showcase"
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 55) go(dx < 0 ? 1 : -1);
      }}
      className="relative min-h-[92svh] sm:min-h-[100svh] w-full flex items-end sm:items-center bg-espresso text-ivory overflow-hidden"
    >
      {/* Layer 1: Background slideshow with Ken Burns zoom + pan & scroll exit parallax */}
      <motion.div
        style={reduced ? undefined : { y: bgY, scale: bgScale }}
        className="hero-frame absolute inset-0 -bottom-16"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={activeSlide.id}
            initial={
              reduced
                ? { opacity: 1 }
                : isInitialMount.current
                  ? { opacity: 1, scale: 1.08, x: choreo.fromX, y: choreo.fromY }
                  : { opacity: 0, scale: 1.08, x: choreo.fromX, y: choreo.fromY }
            }
            animate={
              reduced
                ? { opacity: 1 }
                : { opacity: 1, scale: 1.01, x: choreo.toX, y: choreo.toY }
            }
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: CROSSFADE_DURATION, ease: 'easeInOut' },
              scale: { duration: 6.2, ease: 'easeOut' },
              x: { duration: 6.2, ease: 'easeOut' },
              y: { duration: 6.2, ease: 'easeOut' },
            }}
            className="absolute inset-0 will-change-transform"
          >
            <button
              type="button"
              className="block w-full h-full cursor-zoom-in"
              aria-label={`View ${activeSlide.title}`}
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent('design-preview', {
                    detail: { id: activeSlide.id, ids: heroSlides.map((item) => item.id) },
                  }),
                )
              }
            >
              <SmartImage
                sizes="100vw"
                loading="eager"
                src={activeSlide.image}
                alt={activeSlide.alt}
                style={
                  {
                    objectPosition: choreo.position,
                    '--hero-pos-mobile': choreo.mobilePosition,
                  } as React.CSSProperties
                }
                className="w-full h-full object-cover"
                fetchPriority={current === 0 ? 'high' : 'auto'}
              />
            </button>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Layer 2: Localized editorial scrim behind typography (desktop left-edge, mobile bottom-to-top) */}
      <div
        aria-hidden="true"
        className="hero-shade pointer-events-none hidden sm:block absolute inset-0 bg-[linear-gradient(90deg,rgba(28,11,16,0.78)_0%,rgba(28,11,16,0.44)_36%,rgba(28,11,16,0.08)_62%,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="hero-shade pointer-events-none hidden sm:block absolute inset-0 bg-gradient-to-t from-[#1c0b10]/62 via-transparent to-[#1c0b10]/22"
      />
      <div
        aria-hidden="true"
        className="hero-mobile-scrim pointer-events-none sm:hidden absolute inset-0"
      />

      {/* Layer 3: Soft cursor-responsive ambient radial lighting */}
      <ParallaxBackground depth={0.65} className="pointer-events-none absolute inset-0 z-[2]">
        <AmbientLighting variant="hero" />
      </ParallaxBackground>

      {/* Layer 4: Subtle champagne-gold floating dust particles */}
      <ParallaxBackground
        depth={0.35}
        className="hero-shade pointer-events-none absolute inset-0 z-[3] opacity-75"
      >
        <GoldenParticles count={18} />
      </ParallaxBackground>

      {/* Layer 4b: Multilayer realistic falling rose petals (persists seamlessly across slides) */}
      <div className="pointer-events-none absolute inset-0 z-[4]">
        <RosePetalEffect desktopCount={20} mobileCount={8} />
      </div>

      {/* Layer 5: Staggered editorial typography */}
      <motion.div
        style={reduced ? undefined : { y: copyY, opacity: copyOpacity }}
        className="hero-copy pointer-events-none relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pt-28 pb-36 sm:pb-40"
      >
        <div className="max-w-[650px]">
          <div className="overflow-hidden">
            <motion.div
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3.5 text-[11px] font-medium uppercase tracking-[0.28em] text-gold-light"
            >
              <span className="w-9 h-px bg-gold-light" aria-hidden="true" />
              <span>
                {siteConfig.contact.address} &middot; Est. {siteConfig.established}
              </span>
            </motion.div>
          </div>

          <h1 className="mt-4 sm:mt-5 font-serif text-[clamp(2.35rem,5.4vw,5.4rem)] font-normal leading-[1.08] tracking-[-0.015em] text-ivory">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: '100%' }}
                animate={{ opacity: 1, y: '0%' }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                Your wedding,
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2.5 pr-4">
              <motion.span
                className="font-script text-[1.08em] font-normal text-blush tracking-normal block leading-[1.12]"
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: '92%' }}
                animate={{ opacity: 1, y: '0%' }}
                transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                in full bloom.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 sm:mt-4 text-[15px] sm:text-[17px] text-ivory/90 max-w-[440px] leading-[1.65]"
          >
            {siteConfig.description}
          </motion.p>

          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
          >
            <MagneticButton className="w-full sm:w-auto">
              <AnimatedButton to="/gallery" variant="light" className="w-full sm:w-auto min-h-[48px]">
                <span>Explore Our Work</span>
                <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </AnimatedButton>
            </MagneticButton>

            <MagneticButton className="w-full sm:w-auto">
              <AnimatedButton
                external
                href={buildWhatsAppUrl(
                  `Hello ${siteConfig.brandName}, I would like to enquire about decoration.`,
                )}
                variant="outline"
                className="w-full sm:w-auto min-h-[48px]"
              >
                <span>WhatsApp Enquiry</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </AnimatedButton>
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom glass slide controls, selector indicators & progress */}
      <div className="absolute bottom-7 inset-x-0 z-10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 flex items-center justify-between gap-4">
          <div
            className="flex items-center gap-3"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous slide"
              className="glass-dark w-11 h-11 rounded-full flex items-center justify-center text-ivory hover:border-gold-light transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next slide"
              className="glass-dark w-11 h-11 rounded-full flex items-center justify-center text-ivory hover:border-gold-light transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="ml-2 flex items-center gap-3 text-xs tracking-[0.2em] text-ivory/90 font-medium">
              <span>0{current + 1}</span>
              <span className="w-14 sm:w-20 h-[1.5px] bg-ivory/25 relative overflow-hidden">
                <motion.span
                  key={`${current}-${paused}-${reduced}`}
                  initial={{ scaleX: reduced ? 1 : 0 }}
                  animate={{ scaleX: paused || reduced ? 0 : 1 }}
                  transition={{
                    duration: paused || reduced ? 0.15 : SLIDE_DURATION / 1000,
                    ease: 'linear',
                  }}
                  style={{ transformOrigin: 'left' }}
                  className="absolute inset-0 bg-gold-light"
                />
              </span>
              <span className="text-ivory/60">0{total}</span>
            </div>

            <div className="hidden sm:flex items-center gap-1.5 ml-2" aria-label="Select slide">
              {heroSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCurrent(idx)}
                  aria-label={`Show ${slide.title}`}
                  aria-pressed={idx === current}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === current ? 'w-5 bg-gold-light' : 'w-1.5 bg-ivory/40 hover:bg-ivory/75'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <AnimatePresence mode="wait">
              <motion.span
                key={activeSlide.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="font-serif italic text-2xl text-ivory/95 drop-shadow-xs"
              >
                {activeSlide.title}
              </motion.span>
            </AnimatePresence>
          </div>

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            aria-label="Scroll to About section"
            className="hidden sm:inline-flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-ivory/75 hover:text-gold-light transition-colors"
          >
            <span>Scroll</span>
            <motion.span
              animate={reduced ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-px h-7 bg-current"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
