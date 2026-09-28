import { Variants } from 'framer-motion';

export const DURATION = { fast: 0.15, base: 0.3, slow: 0.6, cinematic: 1.2 };
export const EASE = { 
  smooth: [0.22, 1, 0.36, 1] as const, 
  snap: [0.34, 1.56, 0.64, 1] as const 
};

export const containerVariants: Variants = {
  initial: {},
  animate: { 
    transition: { 
      staggerChildren: 0.08,
      delayChildren: 0.1
    } 
  },
};

export const fadeInUp: Variants = {
  initial: { opacity: 0, y: 24 },
  animate: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: DURATION.slow, 
      ease: EASE.smooth 
    } 
  },
};

export const fadeInScale: Variants = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { 
    opacity: 1, 
    scale: 1, 
    transition: { 
      duration: DURATION.base, 
      ease: EASE.smooth 
    } 
  },
};

export const cardHover = {
  hover: { 
    y: -4, 
    transition: { duration: 0.25, ease: EASE.smooth } 
  },
};
