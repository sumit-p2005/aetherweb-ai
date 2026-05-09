import { forwardRef } from 'react';
import { cn } from '../../lib/utils';
import type { HTMLMotionProps } from 'framer-motion';
import { motion } from 'framer-motion';

export interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    
    const variants = {
      primary: "bg-gradient-to-r from-primary to-secondary text-white shadow-lg hover:shadow-primary/50",
      secondary: "bg-white/10 text-white backdrop-blur-md hover:bg-white/20 border border-white/10",
      outline: "border border-primary text-primary hover:bg-primary/10",
      ghost: "text-white/70 hover:text-white hover:bg-white/10"
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-base",
      lg: "px-8 py-4 text-lg font-semibold"
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={cn(
          "relative inline-flex items-center justify-center rounded-full transition-all duration-300 overflow-hidden group",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        <span className="relative z-10 flex items-center gap-2">{children as React.ReactNode}</span>
        {variant === 'primary' && (
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
        )}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
export { Button };
