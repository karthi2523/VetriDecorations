import { useEffect, useRef } from 'react';
import { animationConfig } from '../../config/animations';

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  swayPhase: number;
  swayAmp: number;
  swayFreq: number;
  rotZ: number;
  rotZSpeed: number;
  /** Simulated 3D tumble angles */
  tiltX: number;
  tiltXSpeed: number;
  tiltY: number;
  tiltYSpeed: number;
  opacity: number;
  /** 0 = crisp mid-ground, 1 = soft far/near depth-of-field blur */
  blur: number;
  color: { base: string; tip: string; vein: string };
}

interface FallingPetalsProps {
  className?: string;
  count?: number;
}

function createPetal(width: number, height: number, scatterY = false): Petal {
  const cfg = animationConfig.petals;
  const color = cfg.colors[Math.floor(Math.random() * cfg.colors.length)];
  const depth = Math.random(); // 0 = far, 1 = near
  const size = cfg.minSize + depth * (cfg.maxSize - cfg.minSize);

  // Bias spawn gently away from left headline zone on wide viewports
  const spawnX =
    cfg.avoidLeftTextZone && width > 768 && Math.random() < 0.72
      ? width * 0.42 + Math.random() * width * 0.62
      : Math.random() * width;

  return {
    x: spawnX,
    y: scatterY ? Math.random() * height : -size - Math.random() * 140,
    size,
    speedY: cfg.minSpeedY + depth * (cfg.maxSpeedY - cfg.minSpeedY),
    speedX: (Math.random() - 0.35) * cfg.windIntensity,
    swayPhase: Math.random() * Math.PI * 2,
    swayAmp: 0.35 + Math.random() * 0.75,
    swayFreq: cfg.swayFrequency * (0.7 + Math.random() * 0.7),
    rotZ: Math.random() * Math.PI * 2,
    rotZSpeed: (Math.random() - 0.5) * cfg.rotationSpeed * 1.4,
    tiltX: Math.random() * Math.PI * 2,
    tiltXSpeed: (0.008 + Math.random() * 0.016) * (Math.random() < 0.5 ? 1 : -1),
    tiltY: Math.random() * Math.PI * 2,
    tiltYSpeed: (0.006 + Math.random() * 0.014) * (Math.random() < 0.5 ? 1 : -1),
    opacity:
      cfg.opacityRange[0] +
      (0.35 + depth * 0.65) * (cfg.opacityRange[1] - cfg.opacityRange[0]),
    blur: depth < 0.25 ? 1.4 : depth > 0.88 ? 0.8 : 0,
    color,
  };
}

function drawRosePetal(ctx: CanvasRenderingContext2D, p: Petal) {
  const s = p.size;
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotZ);

  // Realistic 3D tumble via dynamic squash & subtle skew
  const scaleX = Math.max(0.28, Math.abs(Math.cos(p.tiltY)));
  const scaleY = 0.72 + 0.28 * Math.sin(p.tiltX);
  ctx.scale(scaleX, scaleY);

  ctx.globalAlpha = p.opacity;
  if (p.blur > 0 && 'filter' in ctx) {
    ctx.filter = `blur(${p.blur}px)`;
  }

  // Organic multi-lobed rose petal silhouette
  const grad = ctx.createRadialGradient(-s * 0.15, -s * 0.2, s * 0.08, 0, 0, s * 1.1);
  grad.addColorStop(0, p.color.tip);
  grad.addColorStop(0.7, p.color.base);
  grad.addColorStop(1, p.color.vein);

  ctx.beginPath();
  ctx.moveTo(0, s * 0.68);
  ctx.bezierCurveTo(-s * 0.88, s * 0.45, -s * 0.96, -s * 0.42, -s * 0.26, -s * 0.68);
  ctx.bezierCurveTo(-s * 0.08, -s * 0.76, 0, -s * 0.56, 0, -s * 0.52);
  ctx.bezierCurveTo(0, -s * 0.56, s * 0.08, -s * 0.76, s * 0.26, -s * 0.68);
  ctx.bezierCurveTo(s * 0.96, -s * 0.42, s * 0.88, s * 0.45, 0, s * 0.68);
  ctx.closePath();

  ctx.fillStyle = grad;
  ctx.fill();

  // Delicate inner crease / highlight
  ctx.beginPath();
  ctx.moveTo(0, s * 0.55);
  ctx.quadraticCurveTo(s * 0.06, -s * 0.08, 0, -s * 0.44);
  ctx.strokeStyle = p.color.vein;
  ctx.globalAlpha = p.opacity * 0.35;
  ctx.lineWidth = Math.max(0.5, s * 0.04);
  ctx.stroke();

  ctx.restore();
}

export function FallingPetals({ className = '', count }: FallingPetalsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!animationConfig.enabled || !animationConfig.petals.enabled) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let petals: Petal[] = [];
    let rafId = 0;
    let visible = true;
    let tabVisible = !document.hidden;
    let mouseWind = 0;
    let targetMouseWind = 0;

    const init = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = width < 768;
      const targetCount =
        count ??
        (isMobile
          ? animationConfig.petals.mobileCount
          : animationConfig.petals.desktopCount);

      petals = Array.from({ length: targetCount }, () =>
        createPetal(width, height, true),
      );
    };

    const render = () => {
      if (!visible || !tabVisible) {
        rafId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      mouseWind += (targetMouseWind - mouseWind) * 0.04;

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.swayPhase += p.swayFreq;
        const sway = Math.sin(p.swayPhase) * p.swayAmp;

        p.x += p.speedX + sway * 0.45 + mouseWind;
        p.y += p.speedY * (0.85 + 0.15 * Math.cos(p.tiltX));
        p.rotZ += p.rotZSpeed;
        p.tiltX += p.tiltXSpeed;
        p.tiltY += p.tiltYSpeed;

        drawRosePetal(ctx, p);

        if (p.y > height + p.size * 2 || p.x < -p.size * 3 || p.x > width + p.size * 3) {
          petals[i] = createPetal(width, height, false);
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

    const onVisibilityChange = () => {
      tabVisible = !document.hidden;
      if (tabVisible) ensureLoop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const onMouseMove = (e: MouseEvent) => {
      const normalized = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseWind = normalized * 0.45;
    };
    if (!isTouch && animationConfig.cursorParallax.enabled) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
    }

    const onResize = () => init();
    window.addEventListener('resize', onResize, { passive: true });

    init();
    ensureLoop();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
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
