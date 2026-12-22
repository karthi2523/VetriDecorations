import { useEffect, useRef } from 'react';
import { animationConfig } from '../../config/animations';

interface Particle {
  x: number;
  y: number;
  r: number;
  speedY: number;
  driftX: number;
  phase: number;
  twinkleSpeed: number;
  baseOpacity: number;
  color: string;
}

interface GoldenParticlesProps {
  className?: string;
  count?: number;
}

export function GoldenParticles({ className = '', count }: GoldenParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!animationConfig.enabled || !animationConfig.goldParticles.enabled) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cfg = animationConfig.goldParticles;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let rafId = 0;
    let visible = true;
    let tabVisible = !document.hidden;

    const spawn = (randomY: boolean): Particle => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 8,
      r: cfg.minRadius + Math.random() * (cfg.maxRadius - cfg.minRadius),
      speedY: cfg.minSpeedY + Math.random() * (cfg.maxSpeedY - cfg.minSpeedY),
      driftX: (Math.random() - 0.5) * 0.16,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: cfg.twinkleSpeed * (0.65 + Math.random() * 0.7),
      baseOpacity: 0.2 + Math.random() * (cfg.maxOpacity - 0.2),
      color: cfg.colors[Math.floor(Math.random() * cfg.colors.length)],
    });

    const init = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = width < 768;
      const total = count ?? (isMobile ? cfg.mobileCount : cfg.desktopCount);
      particles = Array.from({ length: total }, () => spawn(true));
    };

    const render = () => {
      if (!visible || !tabVisible) {
        rafId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        pt.y -= pt.speedY;
        pt.x += pt.driftX + Math.sin(pt.phase) * 0.08;
        pt.phase += pt.twinkleSpeed;

        const alpha = pt.baseOpacity * (0.45 + 0.55 * Math.sin(pt.phase));

        const glow = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, pt.r * 3.8);
        glow.addColorStop(0, pt.color);
        glow.addColorStop(0.45, `${pt.color}55`);
        glow.addColorStop(1, 'transparent');

        ctx.save();
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r * 3.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (pt.y < -12) {
          particles[i] = spawn(false);
        }
      }

      rafId = requestAnimationFrame(render);
    };

    const ensureLoop = () => {
      if (visible && tabVisible && !rafId) {
        rafId = requestAnimationFrame(render);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) ensureLoop();
      },
      { threshold: 0.05 },
    );
    observer.observe(canvas);

    const onVisibility = () => {
      tabVisible = !document.hidden;
      if (tabVisible) ensureLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', init, { passive: true });

    init();
    ensureLoop();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', init);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none w-full h-full ${className}`}
    />
  );
}
