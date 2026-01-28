import * as React from 'react';
import { cn } from '@ai-assistant/shared';

/**
 * ChatContainer - Main container for the chat interface
 * 
 * Features:
 * - Full height container with flex column layout
 * - Messages area (grows to fill space)
 * - Input area fixed at bottom
 * - Centers content when empty
 */
export interface ChatContainerProps {
  children: React.ReactNode;
  className?: string;
}

export const ChatContainer = React.forwardRef<HTMLDivElement, ChatContainerProps>(
  ({ children, className }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'flex flex-col h-screen w-full',
          'bg-[var(--bg-primary)] text-[var(--fg-primary)]',
          className
        )}
      >
        {children}
      </div>
    );
  }
);
ChatContainer.displayName = 'ChatContainer';
