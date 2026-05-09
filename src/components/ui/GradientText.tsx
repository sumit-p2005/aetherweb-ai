import type { HTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

interface GradientTextProps extends HTMLAttributes<HTMLSpanElement> {
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p';
}

export function GradientText({ className, as: Component = 'span', children, ...props }: GradientTextProps) {
  return (
    <Component
      className={cn("text-gradient", className)}
      {...props}
    >
      {children}
    </Component>
  );
}
