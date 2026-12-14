'use client'

import { useEffect, useState } from 'react'
import { detectDownloadTarget } from '@/lib/platform'
import { DOWNLOAD_TARGETS, resolveDownloadForTarget, type DownloadTarget, type InstallerSource, type Release } from '@/lib/releases'

export interface GuideDownloadState {
  href: string
  direct: boolean
  target: DownloadTarget | null
  version: string | null
  options: Array<{ target: DownloadTarget; href: string; version: string }>
}

// One fetch per page load, shared by every CTA instance on the page. The API
// route is CDN-cached for 5 minutes, so this is cheap even at guide scale.
let releasesPromise: Promise<Release[]> | null = null
function fetchReleases(): Promise<Release[]> {
  if (!releasesPromise) {
    releasesPromise = fetch('/api/releases?limit=5&preferDmg=true')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`http_${res.status}`))))
      .then((data) => (Array.isArray(data?.releases) ? (data.releases as Release[]) : []))
      .catch(() => {
        releasesPromise = null
        return []
      })
  }
  return releasesPromise
}

// SSR and the first client render always return the home-#download fallback so
// the crawled HTML is stable; the href upgrades to a direct download after
// hydration when the platform is detected and a matching build exists.
export function useGuideDownload(locale: 'en' | 'es', source: InstallerSource): GuideDownloadState {
  const [state, setState] = useState<GuideDownloadState>({
    href: `/${locale}#download`,
    direct: false,
    target: null,
    version: null,
    options: [],
  })

  useEffect(() => {
    let cancelled = false
    Promise.all([fetchReleases(), detectDownloadTarget()]).then(([releases, target]) => {
      if (cancelled) return
      const options = DOWNLOAD_TARGETS.flatMap((target) => {
        const resolved = resolveDownloadForTarget(releases, target, source)
        return resolved ? [{ target, ...resolved }] : []
      })
      const resolved = options.find((option) => option.target === target)
      // On phones the same article already has an email form. Desktop users
      // without a matching build still need the full platform chooser.
      const inlineForm = source === 'guide_inline' && !target && window.matchMedia('(max-width: 767px)').matches
      setState({
        href: resolved?.href ?? (inlineForm ? '#get-codeagentswarm' : `/${locale}#download`),
        direct: Boolean(resolved),
        target: resolved?.target ?? null,
        version: resolved?.version ?? null,
        options,
      })
    })
    return () => {
      cancelled = true
    }
  }, [locale, source])

  return state
}
