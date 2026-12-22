'use client'

import { useEffect, useRef } from 'react'
import { useLocale } from 'next-intl'

/** Counts the visible page once under `event`. Pass null while there is nothing to count. */
export default function HomeExposure({ event }: { event: string | null }) {
  const locale = useLocale()
  const visit = locale + ':' + event
  const reported = useRef<string | null>(null)
  useEffect(() => {
    if (!event) return
    // The tracker loads after hydration. It can arrive before or after this effect.
    // Count the visible page once, including visits that never interact with the film.
    const report = () => {
      if (reported.current === visit || document.visibilityState !== 'visible' || !window.umami) return
      reported.current = visit
      window.umami.track(event, {
        locale,
        entry: window.location.hash === '#download' ? 'download' : 'home',
      })
      stop()
    }
    const stop = () => {
      document.removeEventListener('visibilitychange', report)
      document.removeEventListener('load', report, true)
    }
    document.addEventListener('visibilitychange', report)
    document.addEventListener('load', report, true)
    report()
    return stop
  }, [event, locale, visit])
  return null
}
