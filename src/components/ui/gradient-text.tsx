import { cn } from '@/lib/utils';

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'blue' | 'electric' | 'white' | 'navy-to-blue';
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'h4' | 'p';
}

const variantMap: Record<NonNullable<GradientTextProps['variant']>, string> = {
  blue: 'bg-gradient-to-r from-[#2572de] via-[#60a5fa] to-[#2424ae] bg-clip-text text-transparent',
  electric: 'text-gradient-electric',
  white:
    'bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent',
  'navy-to-blue':
    'bg-gradient-to-r from-[#2424ae] to-[#2572de] bg-clip-text text-transparent',
};

/**
 * GradientText — wraps any inline text in an animated gradient.
 * Server component — no 'use client' needed.
 */
export function GradientText({
  children,
  className,
  variant = 'blue',
  as: Tag = 'span',
}: GradientTextProps) {
  return <Tag className={cn(variantMap[variant], className)}>{children}</Tag>;
}
