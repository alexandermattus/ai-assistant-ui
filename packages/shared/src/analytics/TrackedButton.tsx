import React, { ButtonHTMLAttributes, ReactNode } from 'react';
import { track } from './tracker';

interface TrackedButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  trackId: string;
  trackAction?: string;
  trackMetadata?: Record<string, unknown>;
  children: ReactNode;
}

export function TrackedButton({
  trackId,
  trackAction = 'click',
  trackMetadata,
  children,
  onClick,
  ...props
}: TrackedButtonProps) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    track({
      component: trackId,
      action: trackAction,
      metadata: trackMetadata,
      timestamp: Date.now(),
    });
    onClick?.(e);
  };

  return (
    <button onClick={handleClick} {...props}>
      {children}
    </button>
  );
}
