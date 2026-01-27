import * as React from 'react';
import { Logo } from './Logo';
import { cn } from '@ai-assistant/shared';

/**
 * EmptyState - Centered content shown when there are no messages
 * 
 * Features:
 * - Logo centered vertically and horizontally
 * - Optional welcome message
 * - Lots of whitespace as per reference design
 */
export interface EmptyStateProps {
  message?: string;
  className?: string;
}

export const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ message, className }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'flex-1 flex flex-col items-center justify-center',
          'px-4 py-16',
          className
        )}
      >
        <Logo size={48} className="mb-4" />
        {message && (
          <p className="text-[var(--fg-tertiary)] text-sm text-center max-w-md">
            {message}
          </p>
        )}
      </div>
    );
  }
);
EmptyState.displayName = 'EmptyState';
