import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { animationConfig } from '../../config/animations';

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  variant?: 'up' | 'fade' | 'image';
  className?: string;
}

export function ScrollReveal({
  children,
  delay = 0,
  variant = 'up',
  className = '',
}: ScrollRevealProps) {
  const { duration, distance, ease } = animationConfig.scrollReveal;

  const variants = {
    up: {
      hidden: { opacity: 0, y: distance },
      visible: { opacity: 1, y: 0 },
    },
    fade: {
      hidden: { opacity: 0 },
      visible: { opacity: 1 },
    },
    image: {
      hidden: { opacity: 0, scale: 1.04 },
      visible: { opacity: 1, scale: 1 },
    },
  }[variant];

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={variants}
      transition={{ duration, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
