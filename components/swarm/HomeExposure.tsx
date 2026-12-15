'use client'

import { useEffect, useRef } from 'react'

export default function HomeExposure({ variant }: { variant: 'classic' | 'swarm' }) {
  const reported = useRef(false)
  useEffect(() => {
    // The tracker loads after hydration. It can arrive before or after this effect.
    // Count the visible page once, including visits that never interact with the film.
    const report = () => {
      if (reported.current || document.visibilityState !== 'visible' || !window.umami) return
      reported.current = true
      window.umami.track(`home_horizon_v1_${variant}`, {
        locale: document.documentElement.lang,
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
  }, [variant])
  return null
}
