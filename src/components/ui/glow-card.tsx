'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: 'blue' | 'navy' | 'white';
  intensity?: 'sm' | 'md' | 'lg';
}

const glowMap = {
  blue: {
    glow: 'rgba(37,114,222,0.5)',
    border: 'rgba(37,114,222,0.25)',
    hoverBorder: 'rgba(37,114,222,0.7)',
  },
  navy: {
    glow: 'rgba(36,36,174,0.5)',
    border: 'rgba(36,36,174,0.25)',
    hoverBorder: 'rgba(36,36,174,0.7)',
  },
  white: {
    glow: 'rgba(255,255,255,0.2)',
    border: 'rgba(255,255,255,0.1)',
    hoverBorder: 'rgba(255,255,255,0.3)',
  },
};

const intensityMap = {
  sm: 15,
  md: 30,
  lg: 50,
};

/**
 * Reusable dark card with animated blue glow border that intensifies on hover.
 * Uses Framer Motion for the hover glow transition.
 */
export function GlowCard({
  children,
  className,
  glowColor = 'blue',
  intensity = 'md',
}: GlowCardProps) {
  const glow = glowMap[glowColor];
  const spread = intensityMap[intensity];

  return (
    <motion.div
      className={cn(
        'relative rounded-3xl overflow-hidden',
        'bg-[#0d0d0d]',
        className,
      )}
      style={{
        border: `1px solid ${glow.border}`,
      }}
      whileHover={{
        boxShadow: `0 0 ${spread}px ${glow.glow}, 0 0 ${spread * 2}px ${glow.glow}40, inset 0 0 ${spread / 2}px ${glow.glow}20`,
        borderColor: glow.hoverBorder,
        y: -4,
      }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {/* Inner glow top edge */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${glow.border}, transparent)`,
        }}
      />
      {children}
    </motion.div>
  );
}
