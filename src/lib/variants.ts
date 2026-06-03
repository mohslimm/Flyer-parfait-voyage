import { Variants } from 'framer-motion';

export const DURATION = { fast: 0.15, base: 0.3, slow: 0.6, cinematic: 1.2 };
export const EASE = { smooth: [0.22, 1, 0.36, 1], snap: [0.34, 1.56, 0.64, 1] };

export const containerVariants: Variants = {
  animate: { transition: { staggerChildren: 0.08 } },
};

export const fadeInUp: Variants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: DURATION.slow, ease: EASE.smooth } },
};
