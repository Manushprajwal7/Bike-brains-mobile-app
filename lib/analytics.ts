type EventPayload = Record<string, any>;

class Analytics {
  async logEvent(name: string, payload: EventPayload = {}) {
    try {
      // In production, send to your analytics backend here
      console.log("[analytics]", name, payload);
      // await fetch('https://example-analytics', { method: 'POST', body: JSON.stringify({ name, payload }) });
    } catch {}
  }
}

export const analytics = new Analytics();
