import { useEffect, useRef } from 'react';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';

type DepthLayer = 'background' | 'midground' | 'foreground';

interface Petal {
  layer: DepthLayer;
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftX: number;
  swayPhase: number;
  swayAmp: number;
  swayFreq: number;
  rotZ: number;
  rotZSpeed: number;
  tiltX: number;
  tiltXSpeed: number;
  tiltY: number;
  tiltYSpeed: number;
  opacity: number;
  blur: number;
  mouseFactor: number;
  palette: { tip: string; mid: string; base: string; vein: string };
}

interface RosePetalEffectProps {
  desktopCount?: number;
  mobileCount?: number;
  className?: string;
}

const PETAL_PALETTES = [
  // Deep crimson red rose
  { tip: '#C84B5C', mid: '#9A2135', base: '#5E1120', vein: '#781829' },
  // Romantic blush pink rose
  { tip: '#FBF0EC', mid: '#F0C7C2', base: '#D79893', vein: '#C4817B' },
  // Soft ivory rose
  { tip: '#FFFCF8', mid: '#F4EAE0', base: '#DDD0BF', vein: '#CBB9A3' },
  // Dusty velvet rose
  { tip: '#E7B4AF', mid: '#C88084', base: '#8B3F4C', vein: '#A0505C' },
];

const LAYER_ORDER: DepthLayer[] = ['background', 'midground', 'foreground'];

function createPetal(
  width: number,
  height: number,
  layer: DepthLayer,
  scatterY: boolean,
): Petal {
  const palette = PETAL_PALETTES[Math.floor(Math.random() * PETAL_PALETTES.length)];

  const specs = {
    background: {
      size: [8, 12] as const,
      speedY: [0.28, 0.48] as const,
      opacity: [0.28, 0.44] as const,
      blur: 0.7,
      mouseFactor: 0.18,
    },
    midground: {
      size: [12, 18] as const,
      speedY: [0.46, 0.76] as const,
      opacity: [0.5, 0.74] as const,
      blur: 0,
      mouseFactor: 0.45,
    },
    foreground: {
      size: [18, 25] as const,
      speedY: [0.68, 1.05] as const,
      opacity: [0.42, 0.62] as const,
      blur: 1.5,
      mouseFactor: 0.85,
    },
  }[layer];

  const rand = (min: number, max: number) => min + Math.random() * (max - min);
  const size = rand(specs.size[0], specs.size[1]);

  // Gently bias spawns away from the left headline/CTA zone on desktop
  const spawnX =
    width >= 768 && Math.random() < 0.74
      ? width * 0.4 + Math.random() * width * 0.64
      : Math.random() * width;

  return {
    layer,
    x: spawnX,
    y: scatterY ? Math.random() * height : -size * 1.5 - Math.random() * 140,
    size,
    speedY: rand(specs.speedY[0], specs.speedY[1]),
    driftX: rand(-0.18, 0.28),
    swayPhase: Math.random() * Math.PI * 2,
    swayAmp: rand(0.45, 1.05),
    swayFreq: rand(0.005, 0.011),
    rotZ: Math.random() * Math.PI * 2,
    rotZSpeed: rand(-0.016, 0.016),
    tiltX: Math.random() * Math.PI * 2,
    tiltXSpeed: rand(0.007, 0.015) * (Math.random() < 0.5 ? 1 : -1),
    tiltY: Math.random() * Math.PI * 2,
    tiltYSpeed: rand(0.006, 0.013) * (Math.random() < 0.5 ? 1 : -1),
    opacity: rand(specs.opacity[0], specs.opacity[1]),
    blur: specs.blur,
    mouseFactor: specs.mouseFactor,
    palette,
  };
}

function drawNaturalRosePetal(ctx: CanvasRenderingContext2D, p: Petal) {
  const s = p.size;
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotZ);

  // Smooth 3D fluttering illusion via foreshortened axes
  const flipX = Math.max(0.24, Math.abs(Math.cos(p.tiltY)));
  const flutterY = 0.68 + 0.32 * Math.sin(p.tiltX);
  ctx.scale(flipX, flutterY);

  ctx.globalAlpha = p.opacity;
  if (p.blur > 0 && 'filter' in ctx) {
    ctx.filter = `blur(${p.blur}px)`;
  }

  // Organic multi-lobed curved rose petal contour
  const grad = ctx.createRadialGradient(-s * 0.14, -s * 0.22, s * 0.06, 0, s * 0.1, s * 1.12);
  grad.addColorStop(0, p.palette.tip);
  grad.addColorStop(0.55, p.palette.mid);
  grad.addColorStop(1, p.palette.base);

  ctx.beginPath();
  ctx.moveTo(0, s * 0.72);
  ctx.bezierCurveTo(-s * 0.9, s * 0.44, -s * 0.98, -s * 0.44, -s * 0.24, -s * 0.7);
  ctx.bezierCurveTo(-s * 0.06, -s * 0.78, -s * 0.01, -s * 0.56, 0, -s * 0.5);
  ctx.bezierCurveTo(s * 0.01, -s * 0.56, s * 0.06, -s * 0.78, s * 0.24, -s * 0.7);
  ctx.bezierCurveTo(s * 0.98, -s * 0.44, s * 0.9, s * 0.44, 0, s * 0.72);
  ctx.closePath();

  ctx.fillStyle = grad;
  ctx.fill();

  // Soft curved center vein
  ctx.beginPath();
  ctx.moveTo(0, s * 0.58);
  ctx.quadraticCurveTo(s * 0.07, -s * 0.05, 0, -s * 0.44);
  ctx.strokeStyle = p.palette.vein;
  ctx.globalAlpha = p.opacity * 0.34;
  ctx.lineWidth = Math.max(0.5, s * 0.036);
  ctx.stroke();

  // Delicate translucent rim highlight
  ctx.beginPath();
  ctx.moveTo(-s * 0.32, -s * 0.48);
  ctx.quadraticCurveTo(-s * 0.62, -s * 0.06, -s * 0.42, s * 0.34);
  ctx.strokeStyle = p.palette.tip;
  ctx.globalAlpha = p.opacity * 0.24;
  ctx.lineWidth = Math.max(0.45, s * 0.032);
  ctx.stroke();

  ctx.restore();
}

export function RosePetalEffect({
  desktopCount = 20,
  mobileCount = 8,
  className = '',
}: RosePetalEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotionPreference();

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    let width = 0;
    let height = 0;
    let petals: Petal[] = [];
    let rafId = 0;
    let isInView = true;
    let isTabVisible = !document.hidden;
    let mouseOffsetX = 0;
    let targetMouseOffsetX = 0;

    const setup = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(rect.width, window.innerWidth);
      height = Math.max(rect.height, window.innerHeight * 0.6);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const total = width < 768 ? mobileCount : desktopCount;
      petals = Array.from({ length: total }, (_, idx) => {
        const layer =
          idx < Math.ceil(total * 0.3)
            ? 'background'
            : idx < Math.ceil(total * 0.78)
              ? 'midground'
              : 'foreground';
        return createPetal(width, height, layer, true);
      });
    };

    const drawFrame = () => {
      if (!isInView || !isTabVisible) {
        rafId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      mouseOffsetX += (targetMouseOffsetX - mouseOffsetX) * 0.045;

      // Render back → mid → foreground for true depth ordering
      for (const layer of LAYER_ORDER) {
        for (let i = 0; i < petals.length; i++) {
          const p = petals[i];
          if (p.layer !== layer) continue;

          p.swayPhase += p.swayFreq;
          const sway = Math.sin(p.swayPhase) * p.swayAmp;
          const flutterDrag = 0.84 + 0.16 * Math.cos(p.tiltX);

          p.x += p.driftX + sway * 0.42 + mouseOffsetX * p.mouseFactor;
          p.y += p.speedY * flutterDrag;
          p.rotZ += p.rotZSpeed;
          p.tiltX += p.tiltXSpeed;
          p.tiltY += p.tiltYSpeed;

          drawNaturalRosePetal(ctx, p);

          if (p.y > height + p.size * 2 || p.x < -p.size * 3 || p.x > width + p.size * 3) {
            petals[i] = createPetal(width, height, p.layer, false);
          }
        }
      }

      rafId = requestAnimationFrame(drawFrame);
    };

    const startLoop = () => {
      if (isInView && isTabVisible && !rafId) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
        if (isInView) startLoop();
      },
      { threshold: 0.05 },
    );
    observer.observe(canvas);

    const onVisibility = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) startLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);

    const onMouseMove = (e: MouseEvent) => {
      const normalized = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseOffsetX = normalized * 0.65;
    };
    if (!isTouch) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
    }

    window.addEventListener('resize', setup, { passive: true });
    setup();
    startLoop();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', setup);
    };
  }, [desktopCount, mobileCount, reduced]);

  if (reduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none w-full h-full ${className}`}
    />
  );
}
