import type { Variants, Transition } from "framer-motion";

/**
 * Shared Animation Tokens for Target Environmental Services
 * Optimized for high-FPS rendering, subtle micro-interactions,
 * and zero layout shift.
 */

export const EASINGS = {
  // Ultra smooth natural decel curve
  easeOutCubic: [0.22, 1, 0.36, 1] as const,
  // Snappy modern entry
  easeOutExpo: [0.16, 1, 0.3, 1] as const,
  // Soft gentle ease
  easeInOutSmooth: [0.4, 0, 0.2, 1] as const,
  // Spring presets
  springBouncy: { type: "spring", stiffness: 380, damping: 26 } as const,
  springGentle: { type: "spring", stiffness: 220, damping: 24 } as const,
  springSnappy: { type: "spring", stiffness: 400, damping: 30 } as const,
};

export const DURATIONS = {
  instant: 0.15,
  snappy: 0.25,
  standard: 0.45,
  gentle: 0.65,
  heroMoment: 1.2,
};

export const TRANSITIONS = {
  snappy: {
    duration: DURATIONS.snappy,
    ease: EASINGS.easeOutExpo,
  } satisfies Transition,
  standard: {
    duration: DURATIONS.standard,
    ease: EASINGS.easeOutCubic,
  } satisfies Transition,
  gentle: {
    duration: DURATIONS.gentle,
    ease: EASINGS.easeOutCubic,
  } satisfies Transition,
};

/**
 * Standard Reusable Motion Variants
 */
export const fadeInUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
    filter: "blur(4px)",
  },
  visible: (custom: { delay?: number; duration?: number } = {}) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: custom.duration ?? DURATIONS.standard,
      delay: custom.delay ?? 0,
      ease: EASINGS.easeOutCubic,
    },
  }),
};

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (custom: { delay?: number; duration?: number } = {}) => ({
    opacity: 1,
    transition: {
      duration: custom.duration ?? DURATIONS.standard,
      delay: custom.delay ?? 0,
      ease: EASINGS.easeOutCubic,
    },
  }),
};

export const scaleInVariants: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: (custom: { delay?: number } = {}) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: DURATIONS.standard,
      delay: custom.delay ?? 0,
      ease: EASINGS.easeOutCubic,
    },
  }),
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (custom: { stagger?: number; delayChildren?: number } = {}) => ({
    opacity: 1,
    transition: {
      staggerChildren: custom.stagger ?? 0.08,
      delayChildren: custom.delayChildren ?? 0.05,
    },
  }),
};

export const staggerItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
    filter: "blur(2px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: DURATIONS.standard,
      ease: EASINGS.easeOutCubic,
    },
  },
};
