'use client'

import { useEffect } from 'react'
import { trackEvent } from '@/lib/analytics'

/**
 * Captures clicks on elements marked with data-glm-event.
 * No analytics vendor is loaded.
 */
export function AnalyticsListener() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return
      const element = event.target.closest<HTMLElement>('[data-glm-event]')
      if (!element) return

      const eventName = element.dataset.glmEvent
      if (!eventName) return

      trackEvent(eventName, {
        location: element.dataset.glmLocation,
        package: element.dataset.glmPackage,
        label: element.dataset.glmLabel,
        href: element.getAttribute('href') ?? undefined,
      })
    }

    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])

  return null
}
