import { motion } from 'framer-motion';
import { animationConfig } from '../../config/animations';

interface FloralDecorationProps {
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  tone?: 'gold' | 'light';
  className?: string;
}

export function FloralDecoration({
  position = 'top-right',
  tone = 'gold',
  className = '',
}: FloralDecorationProps) {
  if (!animationConfig.enabled || !animationConfig.florals.enabled) return null;

  const stroke = tone === 'light' ? '#EFE0BD' : animationConfig.florals.strokeColor;
  const opacity = tone === 'light' ? 0.24 : animationConfig.florals.opacity;

  const posClass = {
    'top-right': 'top-0 right-0',
    'top-left': 'top-0 left-0 -scale-x-100',
    'bottom-right': 'bottom-0 right-0 -scale-y-100',
    'bottom-left': 'bottom-0 left-0 -scale-x-100 -scale-y-100',
  }[position];

  const draw = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (delay: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: {
          duration: animationConfig.florals.drawDuration,
          delay,
          ease: [0.22, 1, 0.36, 1] as const,
        },
        opacity: { duration: 0.6, delay },
      },
    }),
  };

  return (
    <motion.div
      aria-hidden="true"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      style={{ opacity }}
      className={`pointer-events-none select-none absolute w-48 sm:w-64 lg:w-80 h-auto ${posClass} ${className}`}
    >
      <svg
        viewBox="0 0 260 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
      >
        {/* Main sweeping stem */}
        <motion.path
          d="M262 8C214 28 178 58 142 98C112 132 82 152 38 164"
          stroke={stroke}
          strokeWidth="1.2"
          strokeLinecap="round"
          variants={draw}
          custom={0}
        />
        {/* Secondary branch */}
        <motion.path
          d="M174 66C146 58 118 42 96 18"
          stroke={stroke}
          strokeWidth="1"
          strokeLinecap="round"
          variants={draw}
          custom={0.28}
        />
        {/* Lower tendril */}
        <motion.path
          d="M136 104C138 138 156 168 182 188"
          stroke={stroke}
          strokeWidth="1"
          strokeLinecap="round"
          variants={draw}
          custom={0.42}
        />
        {/* Graceful leaves */}
        <motion.path
          d="M196 42C194 22 208 10 224 10C220 26 210 38 196 42Z"
          stroke={stroke}
          strokeWidth="1"
          variants={draw}
          custom={0.5}
        />
        <motion.path
          d="M150 90C130 88 118 76 114 62C130 66 144 76 150 90Z"
          stroke={stroke}
          strokeWidth="1"
          variants={draw}
          custom={0.65}
        />
        <motion.path
          d="M108 130C90 120 76 104 74 88C92 94 104 110 108 130Z"
          stroke={stroke}
          strokeWidth="1"
          variants={draw}
          custom={0.78}
        />
        <motion.path
          d="M148 144C166 138 184 142 194 156C176 160 158 156 148 144Z"
          stroke={stroke}
          strokeWidth="1"
          variants={draw}
          custom={0.85}
        />
        {/* Delicate lotus/rose blossom at branch tip */}
        <motion.path
          d="M96 18C84 10 74 16 74 28C82 32 92 28 96 18Z"
          stroke={stroke}
          strokeWidth="1.05"
          variants={draw}
          custom={0.95}
        />
        <motion.path
          d="M96 18C104 4 94 -2 84 4C84 12 88 18 96 18Z"
          stroke={stroke}
          strokeWidth="1.05"
          variants={draw}
          custom={1.02}
        />
        <motion.path
          d="M38 164C28 154 16 158 14 170C24 174 34 172 38 164Z"
          stroke={stroke}
          strokeWidth="1.05"
          variants={draw}
          custom={1.1}
        />
        <motion.path
          d="M38 164C34 178 24 188 12 184C14 174 24 166 38 164Z"
          stroke={stroke}
          strokeWidth="1.05"
          variants={draw}
          custom={1.16}
        />
      </svg>
    </motion.div>
  );
}
