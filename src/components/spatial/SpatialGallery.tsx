import { SmartImage } from '../common/SmartImage';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Expand } from 'lucide-react';
import type { GalleryItem } from '../../types';
import { spatialConfig } from '../../config/spatialConfig';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';

interface SpatialGalleryProps {
  items: GalleryItem[];
  onOpenLightbox: (index: number) => void;
}

export function SpatialGallery({ items, onOpenLightbox }: SpatialGalleryProps) {
  const [active, setActive] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const reduced = useReducedMotionPreference();
  const total = items.length;

  if (total === 0) return null;

  const go = (delta: number) => {
    setActive((prev) => (prev + delta + total) % total);
  };

  const getRelativeIndex = (idx: number): number => {
    let diff = idx - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const cfg = spatialConfig.carousel3d;

  return (
    <div
      className="mb-16 sm:mb-20 select-none"
      onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchStartX === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 45) go(dx > 0 ? -1 : 1);
        setTouchStartX(null);
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(-1);
        if (e.key === 'ArrowRight') go(1);
      }}
      tabIndex={0}
      aria-label="3D featured gallery carousel"
    >
      <div
        className="relative h-[300px] sm:h-[400px] lg:h-[460px] flex items-center justify-center overflow-hidden"
        style={{ perspective: cfg.perspectivePx }}
      >
        {items.map((item, idx) => {
          const offset = getRelativeIndex(idx);
          const isCenter = offset === 0;
          const isAdjacent = Math.abs(offset) === 1;
          const isVisible = Math.abs(offset) <= 1;

          const xPct = offset * cfg.sideOffsetPercent;
          const rotateY = reduced ? 0 : offset * -cfg.sideRotateYDeg;
          const scale = isCenter ? 1 : isAdjacent ? cfg.sideScale : 0.65;
          const opacity = isCenter ? 1 : isAdjacent ? cfg.sideOpacity : 0;
          const zIndex = isCenter ? 30 : isAdjacent ? 20 : 10;

          return (
            <motion.div
              key={item.id}
              initial={false}
              animate={{
                x: `${xPct}%`,
                rotateY,
                scale,
                opacity,
                zIndex,
              }}
              transition={{
                type: 'spring',
                stiffness: 180,
                damping: 26,
                mass: 0.9,
              }}
              style={{
                position: 'absolute',
                transformStyle: 'preserve-3d',
              }}
              className={`w-[82%] sm:w-[62%] lg:w-[54%] max-w-2xl aspect-[16/10.2] overflow-hidden border shadow-[0_28px_65px_-16px_rgba(28,20,24,0.32)] bg-espresso ${
                isCenter ? 'border-gold/70 cursor-pointer' : 'border-beige-deep/60 cursor-pointer'
              } ${!isVisible ? 'pointer-events-none' : ''}`}
              onClick={() => (isCenter ? onOpenLightbox(idx) : setActive(idx))}
            >
              <SmartImage
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-contain"
              />
              <div
                aria-hidden="true"
                className={`absolute inset-0 transition-opacity duration-500 bg-gradient-to-t from-espresso/55 via-transparent to-transparent ${
                  isCenter ? 'opacity-100' : 'opacity-45'
                }`}
              />
              {isCenter && (
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-7 flex items-end justify-between gap-4 text-ivory">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.26em] text-gold-light">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-4xl leading-tight mt-0.5">
                      {item.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenLightbox(idx);
                    }}
                    aria-label={`Expand ${item.title}`}
                    className="glass-dark w-10 h-10 rounded-full flex items-center justify-center text-ivory hover:border-gold-light transition-colors shrink-0"
                  >
                    <Expand className="w-4 h-4" />
                  </button>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous featured look"
          className="glass-light w-10 h-10 rounded-full flex items-center justify-center text-burgundy hover:border-gold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`Focus ${item.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === active ? 'w-8 bg-burgundy' : 'w-2 bg-beige-deep hover:bg-gold'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next featured look"
          className="glass-light w-10 h-10 rounded-full flex items-center justify-center text-burgundy hover:border-gold transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
