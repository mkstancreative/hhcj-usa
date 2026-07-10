import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CollageCardProps {
  children?: ReactNode;
  className?: string;
  rotation?: number;
  imageSrc?: string;
}

/**
 * Collage-style card component
 * Used for program areas and values sections
 */
export function CollageCard({
  children,
  className,
  rotation = 0,
  imageSrc,
}: CollageCardProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl bg-card shadow-lg',
        className,
      )}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      {imageSrc && (
        <div className="w-full h-full">
          <img src={imageSrc} alt="" className="w-full h-full object-cover" />
        </div>
      )}
      {children}
    </div>
  );
}
