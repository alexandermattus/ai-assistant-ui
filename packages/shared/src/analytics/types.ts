export interface AnalyticsEvent {
  component: string;
  action: string;
  metadata?: Record<string, unknown>;
  timestamp: number;
}
