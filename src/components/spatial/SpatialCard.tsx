import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { spatialConfig } from '../../config/spatialConfig';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';

interface SpatialCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function SpatialCard({
  children,
  className = '',
  maxTilt = spatialConfig.card3d.maxTiltDeg,
}: SpatialCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPreference();
  const [hovered, setHovered] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springCfg = { stiffness: 220, damping: 24, mass: 0.6 };
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [maxTilt, -maxTilt]), springCfg);
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-maxTilt, maxTilt]), springCfg);

  const sheenX = useTransform(rawX, [-0.5, 0.5], ['10%', '90%']);
  const sheenY = useTransform(rawY, [-0.5, 0.5], ['10%', '90%']);
  const sheenBg = useTransform(
    [sheenX, sheenY],
    ([x, y]) =>
      `radial-gradient(420px circle at ${x} ${y}, rgba(201,166,107,${spatialConfig.card3d.sheenOpacity}), rgba(232,197,192,0.08) 40%, transparent 72%)`,
  );

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    setHovered(false);
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      style={{ perspective: spatialConfig.card3d.perspectivePx }}
      className="h-full"
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleLeave}
        style={
          reduced
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        whileHover={reduced ? undefined : { scale: spatialConfig.card3d.hoverScale }}
        transition={{ duration: 0.3 }}
        className={`relative rounded-2xl overflow-hidden h-full will-change-transform ${className}`}
      >
        {children}

        {/* Subtle champagne light reflection following cursor */}
        {!reduced && (
          <motion.div
            aria-hidden="true"
            style={{ background: sheenBg }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.35 }}
            className="pointer-events-none absolute inset-0 z-20"
          />
        )}

        {/* Delicate gold border illumination on hover */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-2xl z-20 border transition-colors duration-300 ${
            hovered ? 'border-gold/70' : 'border-transparent'
          }`}
        />
      </motion.div>
    </div>
  );
}
