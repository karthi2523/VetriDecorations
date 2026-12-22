import { motion } from 'framer-motion';
import { AmbientLighting } from '../animations/AmbientLighting';
import { GoldenParticles } from '../animations/GoldenParticles';
import { FloralDecoration } from '../animations/FloralDecoration';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  italicWord?: string;
  description?: string;
}

export function PageHero({ eyebrow, title, italicWord, description }: PageHeroProps) {
  return (
    <section className="pt-32 pb-16 sm:pt-40 sm:pb-20 bg-burgundy text-ivory relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(217,190,131,0.16),transparent_55%)]"
      />
      <AmbientLighting variant="dark" />
      <div className="absolute inset-0 pointer-events-none opacity-75">
        <GoldenParticles count={14} />
      </div>
      <FloralDecoration position="top-right" tone="light" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3.5 text-[11px] font-medium uppercase tracking-[0.28em] text-gold-light"
        >
          <span className="w-10 h-px bg-gold-light" aria-hidden="true" />
          <span>{eyebrow}</span>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 font-serif text-5xl sm:text-6xl lg:text-7xl font-normal leading-[1.02] text-ivory max-w-3xl"
        >
          {title}{' '}
          {italicWord && (
            <em className="font-serif italic text-blush font-normal">{italicWord}</em>
          )}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="mt-5 text-[15px] text-ivory/80 max-w-xl leading-relaxed"
          >
            {description}
          </motion.p>
        )}
      </div>
    </section>
  );
}
