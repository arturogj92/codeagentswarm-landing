// Shared release/download helpers used by the home download section (CTASection)
// and the guide download CTAs. Single source of truth for backend URLs.

export interface DownloadAsset {
  fileName: string
  fileUrl: string
  fileSize: number
}

export interface Release {
  version: string
  releaseDate: string
  formattedDownloads: {
    macArm: DownloadAsset | null
    macIntel: DownloadAsset | null
  }
  // Raw per-(platform-arch) map from the backend, e.g. 'win32-x64', 'win32-arm64'
  downloads?: Record<string, DownloadAsset>
}

export type DownloadSource = 'guide' | 'home' | 'guides_index'
export type DownloadPosition = 'inline' | 'product_block' | 'final' | 'feature_videos' | 'after_first_group' | 'download_section' | 'hero' | 'header' | 'film_end'
export type InstallerSource = `${DownloadSource}_${DownloadPosition}` | 'demo_section' | 'beta_download_section' | 'home_archive' | 'beta_archive'

export const LINUX_TARGETS = ['linux_x64_deb', 'linux_x64_appimage', 'linux_arm64_deb', 'linux_arm64_appimage'] as const
export type DownloadTarget = 'silicon' | 'intel' | 'windows_x64' | 'windows_arm64' | (typeof LINUX_TARGETS)[number]
export const DOWNLOAD_TARGETS: DownloadTarget[] = ['silicon', 'intel', 'windows_x64', 'windows_arm64', ...LINUX_TARGETS]

export const BACKEND_BASE = 'https://codeagentswarm-backend-production.up.railway.app'

// Both installer redirects accept a source of up to 32 lowercase characters.
// Only label the link itself. Locale fallbacks and email links have their own flow.
export function getDirectDownloadUrl(version: string, arch: string, source?: InstallerSource) {
  return `${BACKEND_BASE}/api/releases/download-dmg/${version}/${arch}${source ? `?source=${source}` : ''}`
}

// Routes the download through the backend so it is counted server-side
// (app_downloads); platform must be silicon | intel | windows-x64 | windows-arm64
export function getTrackedDownloadUrl(version: string, platform: string, source?: InstallerSource) {
  return `${BACKEND_BASE}/api/releases/download/${version}/${platform}${source ? `?source=${source}` : ''}`
}

export function notifyLandingEvent(event: string, data: Record<string, string>) {
  fetch(`${BACKEND_BASE}/api/notifications/landing-event`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ event, data }),
  }).catch(() => {})
}

export const osOfTarget = (target: DownloadTarget) => (target.startsWith('windows') ? 'windows' : target.startsWith('linux') ? 'linux' : 'mac')

// One direct installer click: the Umami event (download_app_<source>_<target>,
// whose {source, position} says which button earned it) plus the backend ping.
export function trackAppDownload(source: DownloadSource, target: DownloadTarget, version: string | null, attribution: Record<string, string>) {
  window.umami?.track(`download_app_${source}_${target}`, { ...attribution, version: version ?? '' })
  notifyLandingEvent('download_app', { architecture: ARCHITECTURE_BY_TARGET[target], version: version ?? '', ...attribution })
}

// Umami/notification architecture labels, matching what the home sends today.
// They are also the backend platform keys (windows-x64, linux-x64-deb...).
export const ARCHITECTURE_BY_TARGET = Object.fromEntries(
  DOWNLOAD_TARGETS.map((target) => [target, target.replaceAll('_', '-')])
) as Record<DownloadTarget, string>

// A release can be a patch for just one CPU. Pick the most recent asset
// for this exact target, including its own version and file size.
export function resolveDownloadForTarget(
  releases: Release[],
  target: DownloadTarget,
  source?: InstallerSource,
): { href: string; version: string; asset: DownloadAsset } | null {
  if (target.startsWith('linux')) {
    const linux = getLinuxDownloads(releases, source).find((d) => d.target === ARCHITECTURE_BY_TARGET[target])
    return linux ? { href: linux.href, version: linux.version, asset: linux.asset } : null
  }
  if (target === 'silicon' || target === 'intel') {
    const key = target === 'silicon' ? 'macArm' : 'macIntel'
    const arch = target === 'silicon' ? 'arm64' : 'x64'
    const mac = releases.find(r => r.formattedDownloads?.[key])
    const asset = mac?.formattedDownloads[key]
    return mac && asset ? { href: getDirectDownloadUrl(mac.version, arch, source), version: mac.version, asset } : null
  }
  const key = target === 'windows_x64' ? 'win32-x64' : 'win32-arm64'
  const win = releases.find(r => r.downloads?.[key])
  const asset = win?.downloads?.[key]
  return win && asset
    ? { href: getTrackedDownloadUrl(win.version, ARCHITECTURE_BY_TARGET[target], source), version: win.version, asset }
    : null
}

// Linux downloads are public since 2.4.1. Set the build variable to 'false' to hide them again.
export const LINUX_DOWNLOADS_ENABLED = process.env.NEXT_PUBLIC_LINUX_DOWNLOADS_ENABLED !== 'false'

export function getLinuxDownloads(releases: Pick<Release, 'downloads' | 'version'>[], source?: InstallerSource) {
  if (!LINUX_DOWNLOADS_ENABLED) return []
  return (['x64', 'arm64'] as const).flatMap(arch =>
    (['deb', 'appimage'] as const).flatMap(format => {
      const target = `linux-${arch}-${format}`
      const release = releases.find(r => r.downloads?.[target])
      if (!release) return []
      return [{ target, arch, format, version: release.version,
        href: getTrackedDownloadUrl(release.version, target, source),
        asset: release.downloads![target],
      }]
    })
  )
}

export function publicReleases(releases: Release[]): Release[] {
  if (LINUX_DOWNLOADS_ENABLED) return releases
  return releases.map(release => ({
    ...release,
    downloads: Object.fromEntries(Object.entries(release.downloads || {}).filter(([key]) => !key.startsWith('linux-'))),
    formattedDownloads: Object.fromEntries(Object.entries(release.formattedDownloads || {}).filter(([key]) => !key.toLowerCase().startsWith('linux'))) as Release['formattedDownloads'],
  })).filter(release => Object.keys(release.downloads).length || release.formattedDownloads.macArm || release.formattedDownloads.macIntel)
}
