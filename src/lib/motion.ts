import type { Variants, Transition } from "framer-motion";

export const MOTION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const MOTION_DURATION = {
  fast: 0.4,
  base: 0.8,
  slow: 1.2,
} as const;

export const MOTION_STAGGER = 0.06;

export const SPRING_ISLAND = {
  type: "spring" as const,
  stiffness: 300,
  damping: 30,
};

export const baseTransition: Transition = {
  duration: MOTION_DURATION.base,
  ease: MOTION_EASE,
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: MOTION_STAGGER,
    },
  },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_DURATION.base, ease: MOTION_EASE },
  },
};

export const blurIn: Variants = {
  hidden: { opacity: 0, y: 36, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: MOTION_DURATION.base, ease: MOTION_EASE },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: MOTION_DURATION.fast, ease: MOTION_EASE },
  },
};

export const maskReveal: Variants = {
  hidden: { opacity: 0, clipPath: "inset(0 0 100% 0)" },
  visible: {
    opacity: 1,
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: MOTION_DURATION.base, ease: MOTION_EASE },
  },
};
