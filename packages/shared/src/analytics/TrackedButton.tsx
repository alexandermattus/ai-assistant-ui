import React from 'react';
import { analytics } from './tracker';
import { ComponentTracker } from './types';

/**
 * Props for TrackedButton component
 */
interface TrackedButtonProps 
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
          ComponentTracker {
  children: React.ReactNode;
}

/**
 * Button component that automatically tracks user interactions
 * 
 * @example
 * ```tsx
 * <TrackedButton 
 *   trackId="send-message" 
 *   trackAction="click"
 *   trackMetadata={{ conversationId: '123' }}
 * >
 *   Send
 * </TrackedButton>
 * ```
 */
export function TrackedButton({
  trackId,
  trackAction = 'click',
  trackMetadata,
  children,
  onClick,
  ...props
}: TrackedButtonProps) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // Track the interaction
    analytics.track(trackId, trackAction, trackMetadata);
    
    // Call original onClick if provided
    onClick?.(e);
  };
  
  return (
    <button onClick={handleClick} {...props}>
      {children}
    </button>
  );
}
