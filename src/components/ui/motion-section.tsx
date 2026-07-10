'use client';

import { motion, Variants } from 'framer-motion';
import { cn } from '@/lib/utils';

type MotionVariant = 'fadeUp' | 'fadeLeft' | 'fadeRight' | 'scale' | 'none';

interface MotionSectionProps {
  children: React.ReactNode;
  className?: string;
  variant?: MotionVariant;
  delay?: number;
  as?: 'section' | 'div' | 'article';
}

const sectionVariants: Record<MotionVariant, Variants> = {
  fadeUp: {
    hidden: { opacity: 0, y: 48 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  },
  fadeLeft: {
    hidden: { opacity: 0, x: -48 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  },
  fadeRight: {
    hidden: { opacity: 0, x: 48 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.92 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  },
  none: {
    hidden: {},
    visible: {},
  },
};

/**
 * MotionSection — wraps content in scroll-triggered Framer Motion reveals.
 * Clean DRY abstraction: use once across every section.
 */
export function MotionSection({
  children,
  className,
  variant = 'fadeUp',
  delay = 0,
  as: Tag = 'div',
}: MotionSectionProps) {
  const MotionTag = motion[Tag];

  return (
    <MotionTag
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={sectionVariants[variant]}
      transition={{ delay }}
      className={cn(className)}
    >
      {children}
    </MotionTag>
  );
}
