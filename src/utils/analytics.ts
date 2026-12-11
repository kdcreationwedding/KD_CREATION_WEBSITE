/**
 * Lightweight GA4 & conversion event dispatcher.
 * Safely triggers window.gtag when GA4 Measurement ID is configured.
 */

export function trackConversionEvent(
  eventName: string,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;
  try {
    const gtagFn = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    if (typeof gtagFn === 'function') {
      gtagFn('event', eventName, params);
    }
  } catch {
    // Ignore when analytics blocker or unconfigured
  }
}

export function trackWhatsAppClick(source: string): void {
  trackConversionEvent('whatsapp_click', {
    event_category: 'Conversion',
    event_label: source,
  });
}

export function trackPhoneClick(source: string): void {
  trackConversionEvent('phone_call_click', {
    event_category: 'Conversion',
    event_label: source,
  });
}

export function trackEmailClick(source: string): void {
  trackConversionEvent('email_click', {
    event_category: 'Conversion',
    event_label: source,
  });
}
