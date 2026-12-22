import { useEffect, useRef, type ReactNode } from 'react';
import { animationConfig } from '../../config/animations';

interface ParallaxBackgroundProps {
  children: ReactNode;
  /** Multiplier for cursor shift (positive = follow, negative = counter) */
  depth?: number;
  className?: string;
}

export function ParallaxBackground({
  children,
  depth = 1,
  className = '',
}: ParallaxBackgroundProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!animationConfig.enabled || !animationConfig.cursorParallax.enabled) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const el = ref.current;
    if (!el) return;

    const { strength, smoothing } = animationConfig.cursorParallax;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const animate = () => {
      currentX += (targetX - currentX) * smoothing;
      currentY += (targetY - currentY) * smoothing;
      el.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;

      if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetX = nx * strength * depth;
      targetY = ny * strength * depth;
      if (!rafId) rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [depth]);

  return (
    <div
      ref={ref}
      style={{ willChange: 'transform' }}
      className={`pointer-events-none ${className}`}
    >
      {children}
    </div>
  );
}
