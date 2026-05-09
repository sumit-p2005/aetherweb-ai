import { forwardRef } from 'react';
import { cn } from '../../lib/utils';
import type { HTMLMotionProps } from 'framer-motion';
import { motion } from 'framer-motion';

export interface GlassCardProps extends HTMLMotionProps<"div"> {
  hoverEffect?: boolean;
}

const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, hoverEffect = true, children, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        whileHover={hoverEffect ? { y: -5, scale: 1.02 } : undefined}
        className={cn(
          "glass-card p-6 relative overflow-hidden group",
          className
        )}
        {...props}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative z-10">{children as React.ReactNode}</div>
      </motion.div>
    );
  }
);

GlassCard.displayName = 'GlassCard';
export { GlassCard };
