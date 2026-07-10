'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: RevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20% 0px -20% 0px' });

  const getHiddenVariants = () => {
    switch (direction) {
      case 'up':
        return { opacity: 0, y: 36 };
      case 'down':
        return { opacity: 0, y: -36 };
      case 'left':
        return { opacity: 0, x: -36 };
      case 'right':
        return { opacity: 0, x: 36 };
      case 'none':
      default:
        return { opacity: 0 };
    }
  };

  const getVisibleVariants = () => {
    switch (direction) {
      case 'up':
      case 'down':
        return { opacity: 1, y: 0 };
      case 'left':
      case 'right':
        return { opacity: 1, x: 0 };
      case 'none':
      default:
        return { opacity: 1 };
    }
  };

  return (
    <motion.div
      ref={ref}
      initial={getHiddenVariants()}
      animate={isInView ? getVisibleVariants() : getHiddenVariants()}
      transition={{
        duration: 0.8,
        delay: delay / 1000,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`w-full ${className}`}
    >
      {children}
    </motion.div>
  );
}
