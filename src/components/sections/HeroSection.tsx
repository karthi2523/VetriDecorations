import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { heroSlides } from '../../data/gallery';
import { siteConfig } from '../../config/siteConfig';
import { FallingPetals } from '../animations/FallingPetals';
import { AmbientLighting } from '../animations/AmbientLighting';
import { ParallaxBackground } from '../animations/ParallaxBackground';
import { AnimatedButton } from '../animations/AnimatedButton';
import { MagneticButton } from '../spatial/MagneticButton';

const SLIDE_DURATION = 6500;

export function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const total = heroSlides.length;
  const activeSlide = heroSlides[current];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Subtle parallax depth on scroll
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, SLIDE_DURATION);
    return () => window.clearInterval(timer);
  }, [paused, total]);

  const go = (delta: number) => {
    setCurrent((prev) => (prev + delta + total) % total);
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Featured wedding décor showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative min-h-[92vh] sm:min-h-[100svh] w-full flex items-center bg-espresso text-ivory overflow-hidden"
    >
      {/* Background slideshow with subtle Ken Burns zoom & scroll parallax */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -bottom-16">
        <AnimatePresence mode="sync">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, scale: 1.07 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.15, ease: 'easeInOut' },
              scale: { duration: 8, ease: 'easeOut' },
            }}
            className="absolute inset-0"
          >
            <img
              src={activeSlide.image}
              alt={activeSlide.alt}
              className="w-full h-full object-cover object-center"
              fetchPriority={current === 0 ? 'high' : 'auto'}
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Editorial dark gradient overlays for readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#1c0b10]/84 via-[#1c0b10]/44 to-[#1c0b10]/14"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1c0b10]/74 via-transparent to-[#1c0b10]/36"
      />

      {/* Soft cursor-responsive ambient radial lighting */}
      <ParallaxBackground depth={0.55} className="absolute inset-0 z-[2]">
        <AmbientLighting variant="hero" />
      </ParallaxBackground>

      {/* Realistic falling rose petals canvas (biased toward open right space) */}
      <div className="absolute inset-0 z-[4] pointer-events-none">
        <FallingPetals />
      </div>

      {/* Foreground typography */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pt-28 pb-36 sm:pb-40"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.3em] text-gold-light"
        >
          <span className="w-10 h-px bg-gold-light" aria-hidden="true" />
          <span>{siteConfig.brandSubtitle}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 font-serif text-[clamp(3.3rem,7.4vw,6.9rem)] font-normal leading-[0.96] tracking-[-0.02em] max-w-3xl text-ivory"
        >
          Your wedding,
          <br />
          <span className="font-script text-[1.1em] font-normal text-blush tracking-normal block mt-1">
            in full bloom.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 text-[15px] sm:text-base text-ivory/86 max-w-md leading-relaxed"
        >
          {siteConfig.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <MagneticButton>
            <AnimatedButton href="#gallery" variant="light">
              <span>Explore Our Work</span>
              <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </AnimatedButton>
          </MagneticButton>

          <MagneticButton>
            <AnimatedButton to="/planner" variant="outline">
              <span>Plan Your Wedding</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </AnimatedButton>
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Bottom controls & progress */}
      <div className="absolute bottom-7 inset-x-0 z-10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous slide"
              className="w-11 h-11 rounded-full border border-ivory/50 flex items-center justify-center text-ivory hover:bg-ivory/15 hover:border-gold-light transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next slide"
              className="w-11 h-11 rounded-full border border-ivory/50 flex items-center justify-center text-ivory hover:bg-ivory/15 hover:border-gold-light transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="ml-2 flex items-center gap-3 text-xs tracking-[0.2em] text-ivory/90 font-medium">
              <span>0{current + 1}</span>
              <span className="w-14 sm:w-20 h-[1.5px] bg-ivory/25 relative overflow-hidden">
                <motion.span
                  key={`${current}-${paused}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: paused ? 0.2 : SLIDE_DURATION / 1000,
                    ease: 'linear',
                  }}
                  style={{ transformOrigin: 'left' }}
                  className="absolute inset-0 bg-gold-light"
                />
              </span>
              <span className="text-ivory/60">0{total}</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <AnimatePresence mode="wait">
              <motion.span
                key={activeSlide.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                className="font-serif italic text-2xl text-ivory/95"
              >
                {activeSlide.title}
              </motion.span>
            </AnimatePresence>
          </div>

          <a
            href="#about"
            aria-label="Scroll to About section"
            className="hidden sm:inline-flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-ivory/70 hover:text-gold-light transition-colors"
          >
            <span>Scroll</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-px h-7 bg-current"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
