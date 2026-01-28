import * as React from 'react';
import { cn } from '@ai-assistant/shared';

/**
 * AppShell - Main application container
 * 
 * Provides the outer shell for the application with:
 * - Optional header
 * - Centered main content area with max-width
 * - Responsive full-width on mobile
 */
export interface AppShellProps {
  children: React.ReactNode;
  header?: React.ReactNode;
  className?: string;
}

export const AppShell = React.forwardRef<HTMLDivElement, AppShellProps>(
  ({ children, header, className }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('min-h-screen bg-[var(--bg-primary)]', className)}
      >
        {header && (
          <header className="border-b border-[var(--border-subtle)]">
            {header}
          </header>
        )}
        <main className="flex-1 w-full">
          {children}
        </main>
      </div>
    );
  }
);
AppShell.displayName = 'AppShell';
