/**
 * Centralized animation configuration for Vetri Decor.
 * Tune particle counts, speeds, wind, opacity, and palette here.
 */
export const animationConfig = {
  enabled: true,

  petals: {
    enabled: true,
    desktopCount: 16,
    mobileCount: 8,
    minSize: 10,
    maxSize: 21,
    minSpeedY: 0.42,
    maxSpeedY: 1.05,
    windIntensity: 0.35,
    swayFrequency: 0.008,
    rotationSpeed: 0.018,
    opacityRange: [0.42, 0.78] as const,
    /** Keep most petals gently drifting in the open right/outer areas away from hero headline */
    avoidLeftTextZone: true,
    colors: [
      { base: '#EFC9C4', tip: '#FAF0EC', vein: '#D9A19C' }, // Blush pink
      { base: '#F4EAE0', tip: '#FFFCF7', vein: '#DFCDBB' }, // Warm ivory
      { base: '#8C3349', tip: '#C77A87', vein: '#671F31' }, // Soft burgundy
      { base: '#E6B8B1', tip: '#F8DFDA', vein: '#C98E86' }, // Dusty rose
    ],
  },

  goldParticles: {
    enabled: true,
    desktopCount: 28,
    mobileCount: 14,
    minRadius: 0.9,
    maxRadius: 2.3,
    minSpeedY: 0.14,
    maxSpeedY: 0.42,
    twinkleSpeed: 0.016,
    maxOpacity: 0.55,
    colors: ['#D6BA7C', '#EFE0BD', '#C69F52'],
  },

  florals: {
    enabled: true,
    strokeColor: '#B68D40',
    opacity: 0.22,
    drawDuration: 2.1,
  },

  ambientLighting: {
    enabled: true,
    opacity: 0.26,
  },

  cursorParallax: {
    enabled: true,
    /** Pixels of max subtle shift on background decorative layers */
    strength: 18,
    /** Interpolation smoothness (0.04 = silky slow, 0.15 = responsive) */
    smoothing: 0.06,
  },

  scrollReveal: {
    duration: 0.75,
    distance: 22,
    ease: [0.22, 1, 0.36, 1] as const,
  },
} as const;
