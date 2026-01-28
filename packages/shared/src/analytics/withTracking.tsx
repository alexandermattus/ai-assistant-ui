import React, { useEffect, useRef } from 'react';
import { analytics } from './tracker';

/**
 * Higher-Order Component that adds analytics tracking to any component
 * Tracks mount, unmount, and click events automatically
 * 
 * @param Component - The component to wrap with tracking
 * @param trackId - Unique identifier for tracking this component
 * @returns Wrapped component with analytics tracking
 * 
 * @example
 * ```tsx
 * const TrackedCard = withTracking(Card, 'feature-card');
 * 
 * function MyComponent() {
 *   return <TrackedCard title="Feature" />;
 * }
 * ```
 */
export function withTracking<P extends object>(
  Component: React.ComponentType<P>,
  trackId: string
) {
  const TrackedComponent = function TrackedComponent(props: P) {
    const trackRef = useRef<HTMLDivElement>(null);
    
    useEffect(() => {
      const element = trackRef.current;
      if (!element) return;
      
      // Track component mount
      analytics.track(trackId, 'mount');
      
      // Track clicks
      const handleClick = () => {
        analytics.track(trackId, 'click');
      };
      
      element.addEventListener('click', handleClick);
      
      return () => {
        analytics.track(trackId, 'unmount');
        element.removeEventListener('click', handleClick);
      };
    }, []);
    
    return (
      <div ref={trackRef}>
        <Component {...props} />
      </div>
    );
  };
  
  // Set display name for better debugging in React DevTools
  TrackedComponent.displayName = `withTracking(${Component.displayName || Component.name || 'Component'})`;
  
  return TrackedComponent;
}
