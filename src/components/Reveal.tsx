import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

type RevealVariant = 'fade-up' | 'mask-up' | 'curtain' | 'scale-fade';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  duration?: number;
  variant?: RevealVariant;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  yOffset = 32,
  duration = 0.75,
  variant = 'fade-up',
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  if (variant === 'mask-up') {
    return (
      <div className={`overflow-hidden ${className}`}>
        <motion.div
          initial={{ opacity: 0, y: '38%' }}
          whileInView={{ opacity: 1, y: '0%' }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{
            duration: duration + 0.08,
            delay,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  if (variant === 'curtain') {
    return (
      <motion.div
        initial={{ opacity: 0, clipPath: 'inset(12% 0% 0% 0%)', scale: 1.03 }}
        whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{
          duration: duration + 0.15,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  if (variant === 'scale-fade') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: yOffset }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{
          duration,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
