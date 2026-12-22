import { useRef, type MouseEvent, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { spatialConfig } from '../../config/spatialConfig';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';

interface MagneticButtonProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

export function MagneticButton({
  children,
  strength = spatialConfig.magnetic.strengthPx,
  className = '',
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPreference();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, {
    stiffness: spatialConfig.magnetic.springStiffness,
    damping: spatialConfig.magnetic.springDamping,
  });
  const springY = useSpring(y, {
    stiffness: spatialConfig.magnetic.springStiffness,
    damping: spatialConfig.magnetic.springDamping,
  });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    x.set(nx * strength);
    y.set(ny * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={reduced ? undefined : { x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}
