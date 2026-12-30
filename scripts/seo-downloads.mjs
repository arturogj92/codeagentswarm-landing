#!/usr/bin/env node
// Read-only comparison. Only aggregated metrics, no messages or raw sessions.
import { pathToFileURL } from 'node:url'
import { DOWNLOAD_EVENT, SITE, umamiJson, umamiLogin } from './ai-traffic-report.mjs'
import { installerStats, metricRows } from './seo-daily-report.mjs'

const DAY = 86_400_000
const DAYS = 28
const guidePath = /^\/(en\/guides|es\/guias)\/[a-z0-9-]+$/
const date = ms => new Date(ms).toISOString().slice(0, 10)

export function comparisonWindows(through, now = Date.now()) {
  const end = Date.parse(`${through}T00:00:00Z`) + DAY
  if (!Number.isFinite(end) || date(end - DAY) !== through || end > now) {
    throw new Error('Use a completed UTC date in YYYY-MM-DD format')
  }
  return [1, 0].map(offset => ({
    startAt: end - (offset + 1) * DAYS * DAY,
    endAt: end - offset * DAYS * DAY - 1,
  }))
}

export async function guideDownloads(range, paths, read) {
  const selected = new Set(paths)
  if (paths.some(path => !guidePath.test(path))) throw new Error('Expected canonical EN/ES guide paths')
  const base = `websites/${SITE}/metrics`
  const query = new URLSearchParams({ ...range, referrer: 'google.com', limit: 10000 })
  const rows = await read(`${base}/expanded?${query}&type=path`)
  // Expanded metrics expose views. Basic path metrics count visitors.
  const views = metricRows(rows.map(({ name, pageviews }) => ({
    x: name, y: typeof pageviews === 'string' && /^\d+$/.test(pageviews) ? Number(pageviews) : pageviews,
  }))).reduce((n, { x, y }) => n + (guidePath.test(x) && (!selected.size || selected.has(x)) ? y : 0), 0)
  const clicks = { windows: 0, mac: 0, linux: 0 }
  // Only count recorded interactions. An older window without an event
  // cannot distinguish zero uses from a page that lacked instrumentation.
  const interactions = { exampleUses: null, relatedGuideClicks: null }
  // Event names already distinguish guides from the index, homepage and demo.
  // For a subset request each path explicitly so other articles cannot leak in.
  for (const path of selected.size ? selected : ['']) {
    const filter = path ? `&path=${encodeURIComponent(path)}` : ''
    const events = metricRows(await read(`${base}?${query}&type=event${filter}`))
    for (const { x, y } of events) {
      if (x === 'guide_example_used') interactions.exampleUses = (interactions.exampleUses ?? 0) + y
      if (x === 'guide_related_click') interactions.relatedGuideClicks = (interactions.relatedGuideClicks ?? 0) + y
      const match = DOWNLOAD_EVENT.exec(x)
      if (match?.[1] !== 'guide') continue
      const target = match[2]
      const os = target.startsWith('windows_') ? 'windows' : target.startsWith('linux_') ? 'linux' : 'mac'
      clicks[os] += y
    }
  }
  const total = clicks.windows + clicks.mac + clicks.linux
  return {
    from: date(range.startAt), through: date(range.endAt), views, ...clicks, total,
    clicksPer100Views: views ? Number((100 * total / views).toFixed(2)) : null,
    ...interactions,
  }
}

// The server provides at most 90 rolling days. The oldest one may be partial.
// These totals include every channel and must never be attributed to Google.
export function installerRequests({ startAt, endAt }, daily, now = Date.now()) {
  if (startAt < now - 90 * DAY) return null
  const counts = { windows: 0, mac: 0, linux: 0, other: 0, total: 0 }
  const seen = new Set()
  for (const row of daily) {
    if (row.date < date(startAt) || row.date > date(endAt)) continue
    if (seen.has(row.date)) throw new Error('Duplicate installer date')
    seen.add(row.date)
    let total = 0
    for (const [platform, n] of Object.entries(row.by_platform)) {
      if (!Number.isSafeInteger(n) || n < 0) throw new Error('Invalid platform count')
      const os = platform.startsWith('windows-') ? 'windows' : platform.startsWith('linux-') ? 'linux'
        : ['silicon', 'intel'].includes(platform) ? 'mac' : 'other'
      counts[os] += n
      total += n
    }
    if (total !== row.count) throw new Error('Installer counts do not match the daily total')
    counts.total += total
  }
  return counts
}

async function main([through = date(Date.now() - DAY), ...paths]) {
  const windows = comparisonWindows(through)
  let token, refreshed = 0
  const read = async path => {
    if (!token || Date.now() - refreshed > 60_000) {
      token = await umamiLogin()
      refreshed = Date.now()
    }
    return umamiJson(path, token)
  }
  const previous = await guideDownloads(windows[0], paths, read)
  const current = await guideDownloads(windows[1], paths, read)
  const report = { referrer: 'google.com', paths: [...new Set(paths)], previous, current }
  if (!paths.length) {
    const daily = await installerStats(90)
    report.siteInstallerRequestsAllChannels = {
      previous: installerRequests(windows[0], daily),
      current: installerRequests(windows[1], daily),
    }
  }
  console.log(JSON.stringify(report, null, 2))
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch(error => {
    console.error(error.message)
    process.exitCode = 1
  })
}
