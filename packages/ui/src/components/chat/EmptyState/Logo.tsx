import * as React from 'react';
import { Workflow } from 'lucide-react';
import { cn } from '@ai-assistant/shared';

/**
 * Logo component for the empty state
 * Uses a graph/workflow icon similar to the reference design
 */
export interface LogoProps {
  size?: number;
  className?: string;
}

export const Logo = React.forwardRef<SVGSVGElement, LogoProps>(
  ({ size = 48, className }, ref) => {
    return (
      <Workflow
        ref={ref}
        size={size}
        className={cn('text-[var(--fg-tertiary)]', className)}
        strokeWidth={1.5}
      />
    );
  }
);
Logo.displayName = 'Logo';
