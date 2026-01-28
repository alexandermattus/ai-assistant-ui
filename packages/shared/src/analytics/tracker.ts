import { TrackingEvent } from './types';

/**
 * Generate a UUID compatible with both browser and SSR environments
 */
function generateUUID(): string {
  // Use crypto.randomUUID if available (browser)
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  
  // Fallback for SSR or older browsers
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/**
 * Analytics tracker class for collecting user interaction events
 */
class AnalyticsTracker {
  private events: TrackingEvent[] = [];
  private sessionId: string;
  
  constructor() {
    this.sessionId = generateUUID();
    this.loadStoredEvents();
  }
  
  /**
   * Track a user interaction event
   * @param component - Component identifier
   * @param action - Action performed
   * @param metadata - Additional context data
   */
  track(
    component: string,
    action: string,
    metadata?: Record<string, any>
  ): void {
    const event: TrackingEvent = {
      id: generateUUID(),
      component,
      action,
      metadata,
      timestamp: Date.now(),
      userId: this.getCurrentUserId(),
      sessionId: this.sessionId,
    };
    
    this.events.push(event);
    this.persistEvents();
    
    // Send to backend if available
    this.syncToBackend([event]);
  }
  
  /**
   * Get all tracked events
   * @returns Array of all tracking events
   */
  getEvents(): TrackingEvent[] {
    return [...this.events];
  }
  
  /**
   * Get events for specific component
   * @param component - Component identifier
   * @returns Filtered array of events for the component
   */
  getComponentEvents(component: string): TrackingEvent[] {
    return this.events.filter(e => e.component === component);
  }
  
  /**
   * Clear all events from memory and storage
   */
  clearEvents(): void {
    this.events = [];
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('analytics_events');
    }
  }
  
  /**
   * Get current user ID from auth store
   * @private
   */
  private getCurrentUserId(): string | undefined {
    // Get from auth store
    return undefined;
  }
  
  /**
   * Load events from localStorage
   * @private
   */
  private loadStoredEvents(): void {
    if (typeof localStorage === 'undefined') return;
    
    const stored = localStorage.getItem('analytics_events');
    if (stored) {
      try {
        this.events = JSON.parse(stored);
      } catch (error) {
        console.error('Failed to load analytics events:', error);
      }
    }
  }
  
  /**
   * Persist events to localStorage
   * @private
   */
  private persistEvents(): void {
    if (typeof localStorage === 'undefined') return;
    
    try {
      localStorage.setItem('analytics_events', JSON.stringify(this.events));
    } catch (error) {
      console.error('Failed to persist analytics events:', error);
    }
  }
  
  /**
   * Sync events to backend API
   * @private
   * @param events - Events to sync
   */
  private async syncToBackend(events: TrackingEvent[]): Promise<void> {
    try {
      // await api.analytics.track(events);
      console.log('Analytics synced:', events);
    } catch (error) {
      console.error('Analytics sync failed:', error);
    }
  }
}

/**
 * Global analytics tracker instance
 */
export const analytics = new AnalyticsTracker();
