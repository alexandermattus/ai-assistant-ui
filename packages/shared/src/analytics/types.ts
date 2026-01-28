/**
 * Tracking event structure
 */
export interface TrackingEvent {
  id: string;
  component: string;
  action: string;
  metadata?: Record<string, any>;
  timestamp: number;
  userId?: string;
  sessionId: string;
}

/**
 * Component tracking interface
 */
export interface ComponentTracker {
  trackId: string;
  trackAction?: string;
  trackMetadata?: Record<string, any>;
}

/**
 * @deprecated Legacy analytics event type - use TrackingEvent instead
 */
export interface AnalyticsEvent {
  component: string;
  action: string;
  metadata?: Record<string, unknown>;
  timestamp: number;
}
