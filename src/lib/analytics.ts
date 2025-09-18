// Simple analytics/logging scaffold.
// In production you can route these events to an external service.

export type AnalyticsEvent = {
  name: string;
  properties?: Record<string, any>;
  timestamp?: string;
};

const isProd = process.env.NODE_ENV === 'production';

export function logEvent(event: AnalyticsEvent) {
  const payload = { ...event, timestamp: event.timestamp || new Date().toISOString() };
  if (!isProd) {
    // eslint-disable-next-line no-console
    console.log('[analytics:event]', payload);
  } else {
    // Placeholder: send to real endpoint or third-party
    fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {});
  }
}

export function logError(message: string, meta?: Record<string, any>) {
  const payload = { message, meta, timestamp: new Date().toISOString() };
  if (!isProd) {
    // eslint-disable-next-line no-console
    console.error('[analytics:error]', payload);
  } else {
    // Future: send to error tracking service
  }
}

// Convenience wrappers
export const trackHeroCta = (target: string) => logEvent({ name: 'hero_cta_click', properties: { target } })
export const trackProjectView = (slug: string) => logEvent({ name: 'project_view', properties: { slug } })
