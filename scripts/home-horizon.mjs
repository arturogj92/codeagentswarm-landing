#!/usr/bin/env node
// Read-only Umami report. Keep session IDs, URLs with queries and individual events in memory.
import { pathToFileURL } from 'node:url'
import { DOWNLOAD_EVENT, SITE, umamiEvents, umamiLogin, umamiReader } from './ai-traffic-report.mjs'
import { metricRows } from './seo-daily-report.mjs'

const DAY = 86_400_000
const isHome = path => /^\/(?:en|es)\/?(?:[?#]|$)/.test(path)
const hosts = new Set(['www.codeagentswarm.com', 'codeagentswarm.com'])
const exposure = /^home_horizon_v1_(classic|swarm)$/
const isInstaller = name => DOWNLOAD_EVENT.exec(name)?.[1] === 'home'
const pct = (n, d) => d ? Number((100 * n / d).toFixed(2)) : null
const channel = device => {
  if (['desktop', 'laptop'].includes(device)) return 'desktop'
  if (['mobile', 'tablet'].includes(device)) return 'mobile'
  return 'other'
}

export function dates(from, through, now = Date.now()) {
  const utc = value => {
    const ms = Date.parse(`${value}T00:00:00Z`)
    if (!Number.isFinite(ms) || new Date(ms).toISOString().slice(0, 10) !== value) {
      throw new Error('Dates must be YYYY-MM-DD in UTC')
    }
    return ms
  }
  const start = utc(from)
  const end = utc(through) + DAY
  if (end > now || end <= start || end - start > 90 * DAY) throw new Error('Select 1–90 complete UTC days')
  return [start, end - 1]
}

// Newcombe's interval for the difference between two independent proportions.
// Report uncertainty even for small samples or zero successes in one arm.
function difference(a, b, field) {
  if (!a.sessions || !b.sessions) return null
  const score = arm => {
    const n = arm.sessions
    const p = arm[field] / n
    const z = 1.96
    const scale = 1 + z * z / n
    const center = (p + z * z / (2 * n)) / scale
    const radius = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / scale
    return { p, low: center - radius, high: center + radius }
  }
  const classic = score(a)
  const swarm = score(b)
  const delta = swarm.p - classic.p
  const pp = value => Number((100 * value).toFixed(2))
  return {
    deltaPp: pp(delta),
    interval95Pp: [
      pp(delta - Math.hypot(swarm.p - swarm.low, classic.high - classic.p)),
      pp(delta + Math.hypot(swarm.high - swarm.p, classic.p - classic.low)),
    ],
  }
}

function row() {
  return {
    sessions: 0, homeClicks: 0, demoClicks: 0, installerClicks: 0, emailSent: 0,
    filmOpen: 0, filmPlay: 0, filmComplete: 0, filmError: 0, filmFallback: 0, filmEndClick: 0, filmEndEmail: 0, featureDemo: 0,
  }
}

// Umami stores some section links as distinct paths, e.g. /en#feature-videos.
// The events API matches paths exactly. Header, footer and demo links can also
// generate custom events without a pageview, so they may be absent from path metrics.
export async function readHomeEvents(read, startAt, endAt) {
  const query = new URLSearchParams({ startAt, endAt, type: 'path', limit: 10000 })
  const sections = ['', '#feature-videos', '#agents', '#features', '#pricing', '#faq', '#roadmap', '#demo', '#download']
  const paths = new Set(['/en', '/es'].flatMap(base => sections.map(section => base + section)))
  for (const { x } of metricRows(await read(`websites/${SITE}/metrics?${query}`))) {
    if (isHome(x)) paths.add(x)
  }
  const readEvents = umamiEvents(read, startAt, endAt)
  const events = []
  for (const path of paths) {
    for (const event of await readEvents({ path })) events.push(event)
  }
  return events
}

export function summarize(events, baseline = false) {
  const sessions = new Map()
  for (const e of events) {
    if (!isHome(e.urlPath) || !hosts.has(e.hostname)) continue
    const list = sessions.get(e.sessionId) ?? []
    list.push({ name: e.eventType === 1 ? 'view' : e.eventName, time: Date.parse(e.createdAt), device: channel(e.device) })
    sessions.set(e.sessionId, list)
  }
  const arms = baseline ? ['baseline'] : ['classic', 'swarm']
  const result = Object.fromEntries(arms.map(arm => [arm, { desktop: row(), mobile: row(), other: row() }]))
  let missingExposure = 0, multipleVariants = 0, repeatHomeViews = 0
  for (const list of sessions.values()) {
    list.sort((a, b) => a.time - b.time)
    const first = list.find(e => baseline ? e.name === 'view' : exposure.test(e.name))
    if (!first) { missingExposure++; continue }
    const arm = baseline ? 'baseline' : exposure.exec(first.name)[1]
    const metrics = result[arm][first.device]
    metrics.sessions++
    if (list.filter(e => e.name === 'view').length > 1) repeatHomeViews++
    // Intention to treat. A second page load cannot create a new opportunity to convert.
    const names = new Set(list.filter(e => e.time >= first.time).map(e => e.name))
    if (names.has('home_horizon_v1_classic') && names.has('home_horizon_v1_swarm')) multipleVariants++
    const direct = [...names].some(isInstaller)
    const demo = [...names].some(name => name?.startsWith('download_app_demo_') && isInstaller(name.replace('demo_', 'home_')))
    if (direct) metrics.homeClicks++
    if (demo) metrics.demoClicks++
    if (direct || demo) metrics.installerClicks++
    if (names.has('mobile_link_submit')) metrics.emailSent++
    if (names.has('horizon_open')) metrics.filmOpen++
    if (names.has('horizon_play')) metrics.filmPlay++
    if (names.has('horizon_complete') && names.has('horizon_play')) metrics.filmComplete++
    if (names.has('horizon_error')) metrics.filmError++
    if (names.has('horizon_fallback')) metrics.filmFallback++
    if (names.has('horizon_end_download')) metrics.filmEndClick++
    if (names.has('horizon_end_email') && names.has('mobile_link_submit')) metrics.filmEndEmail++
    if (names.has('video_thumbnail_click')) metrics.featureDemo++
  }
  for (const byDevice of Object.values(result)) {
    for (const m of Object.values(byDevice)) {
      m.installerPct = pct(m.installerClicks, m.sessions)
      m.homePct = pct(m.homeClicks, m.sessions)
      m.emailPct = pct(m.emailSent, m.sessions)
      m.playPct = pct(m.filmPlay, m.sessions)
      m.completionPctOfPlayers = pct(m.filmComplete, m.filmPlay)
    }
  }
  const comparison = baseline ? null : {
    desktopInstaller: difference(result.classic.desktop, result.swarm.desktop, 'installerClicks'),
    mobileEmail: difference(result.classic.mobile, result.swarm.mobile, 'emailSent'),
  }
  return { observedSessions: sessions.size, missingExposure, multipleVariants, repeatHomeViews, result, comparison }
}

async function main([from, through, mode, ...rest]) {
  if (rest.length || (mode !== undefined && mode !== '--baseline')) throw new Error('Use FROM THROUGH [--baseline]')
  const [start, end] = dates(from, through)
  const events = await readHomeEvents(umamiReader(await umamiLogin()), start, end)
  const totals = summarize(events, mode === '--baseline')
  if (totals.observedSessions === totals.missingExposure) throw new Error('No matching home exposures in this window')
  console.log(JSON.stringify({ from, through, timeZone: 'UTC', ...totals }, null, 2))
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch(error => { console.error(error.message); process.exitCode = 1 })
}
