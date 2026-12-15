export type AnalyticsProperties = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    glmAnalytics?: {
      track: (event: string, properties?: AnalyticsProperties) => void
    }
  }
}

/**
 * Sends a lightweight event that an analytics tool can listen for later.
 * No third-party script is loaded by this function.
 */
export function trackEvent(event: string, properties: AnalyticsProperties = {}): void {
  if (typeof window === 'undefined') return

  window.dispatchEvent(
    new CustomEvent('glm:analytics', {
      detail: { event, ...properties },
    }),
  )

  window.glmAnalytics?.track(event, properties)
}
