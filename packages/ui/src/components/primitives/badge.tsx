import * as React from 'react';
import { cn } from '@ai-assistant/shared';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'success' | 'warning' | 'error';
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
          'transition-colors',
          {
            'bg-[var(--interactive-default)] text-[var(--fg-inverse)]':
              variant === 'default',
            'bg-[var(--bg-tertiary)] text-[var(--fg-secondary)]':
              variant === 'secondary',
            'border border-[var(--border-default)] bg-transparent':
              variant === 'outline',
            'bg-[var(--success-fg)] text-white': variant === 'success',
            'bg-[var(--warning-fg)] text-white': variant === 'warning',
            'bg-[var(--error-fg)] text-white': variant === 'error',
          },
          className
        )}
        {...props}
      />
    );
  }
);
Badge.displayName = 'Badge';

export { Badge };
