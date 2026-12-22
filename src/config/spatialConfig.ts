/**
 * Centralized spatial UI depth hierarchy and interaction limits for Vetri Decor.
 */
export const spatialConfig = {
  layers: {
    background: 0,
    ambientLighting: 2,
    decorativeParticles: 4,
    photography: 5,
    content: 10,
    floatingInteractive: 40,
    navbar: 50,
    modal: 80,
  },

  card3d: {
    /** Maximum subtle rotation in degrees (kept refined: 4–6° range) */
    maxTiltDeg: 5,
    perspectivePx: 1100,
    hoverScale: 1.015,
    /** Specular sheen strength on hover */
    sheenOpacity: 0.22,
  },

  magnetic: {
    /** Max subtle pull distance in pixels */
    strengthPx: 7,
    springStiffness: 260,
    springDamping: 22,
  },

  carousel3d: {
    perspectivePx: 1350,
    sideRotateYDeg: 28,
    sideScale: 0.78,
    sideOpacity: 0.62,
    sideOffsetPercent: 58,
  },
} as const;
