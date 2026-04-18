import { type Variants } from "framer-motion";

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const fadeInUp: Variants = {
  hidden: { opacity: 0.72, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0.74 },
  visible: {
    opacity: 1,
    transition: { duration: 0.45, ease },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0.78, scale: 0.955 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.62, ease },
  },
};

export const slideDown: Variants = {
  hidden: { opacity: 0.82, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease },
  },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

export const heroStagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};

export const viewportConfig = {
  once: true,
  amount: 0.12 as number,
  margin: "0px 0px -10% 0px",
};
