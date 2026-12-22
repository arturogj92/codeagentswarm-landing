import { test } from 'node:test'
import assert from 'node:assert/strict'
import { dates, summarize } from './home-horizon.mjs'
import { umamiEvents } from './ai-traffic-report.mjs'

const classic = 'home_horizon_v1_classic'
const swarm = 'home_horizon_v1_swarm'
const download = 'download_app_home_windows_x64'
const simulation = 'download_app_demo_silicon'
const email = 'mobile_link_submit'

const event = (sessionId, eventName, second = 1, extra = {}) => ({
  sessionId, eventName, device: 'laptop', eventType: eventName ? 2 : 1,
  hostname: 'www.codeagentswarm.com', urlPath: '/en',
  createdAt: new Date(Date.UTC(2026, 9, 1, 0, 0, second)).toISOString(), ...extra,
})

test('one conversion per session across clicks, languages, devices and repeat exposures', () => {
  const events = [
    event('1', download, 4), event('1', classic, 1), event('1', swarm, 3, { urlPath: '/es' }),
    event('1', download, 5), event('1', simulation, 3), event('1', classic, 8),
    event('2', classic), event('2', simulation, 4), event('2', simulation, 5),
    event('3', swarm, 6, { device: 'desktop' }), event('3', download, 1),
    event('3', 'download_app_demo_unknown', 8), event('3', 'hero_claim_access_click', 10),
    event('4', null, 0), event('4', download, 3),
  ]
  const { result, multipleVariants, missingExposure, comparison } = summarize(events)
  assert.equal(result.classic.desktop.sessions, 2)
  assert.equal(result.classic.desktop.homeClicks, 1)
  assert.equal(result.classic.desktop.demoClicks, 2)
  assert.equal(result.classic.desktop.installerClicks, 2)
  assert.equal(result.classic.desktop.installerPct, 100)
  assert.equal(result.swarm.desktop.installerClicks, 0)
  assert.equal(multipleVariants, 1)
  assert.equal(missingExposure, 1)
  assert.equal(comparison.desktopInstaller.deltaPp, -100)
  assert.ok(comparison.desktopInstaller.interval95Pp[1] > 0)
  assert.equal(comparison.mobileEmail, null)
})

test('exclude previews, guide actions and other versions, count successful emails only after exposure', () => {
  const events = [
    event('1', swarm, 1, { device: 'mobile', hostname: 'codeagentswarm.com' }),
    event('1', 'mobile_link_error', 2), event('1', email, 0),
    event('1', email, 2, { urlPath: '/es/guias' }),
    event('2', swarm, 1, { device: 'tablet' }), event('2', email, 3), event('2', email, 4), event('2', 'horizon_end_email', 4),
    event('3', classic, 1, { hostname: 'preview.example' }),
    event('4', 'home_horizon_v2_swarm'), event('4', download),
    event('5', classic, 1, { device: 'smarttv' }),
  ]
  const report = summarize(events)
  assert.equal(report.observedSessions, 4)
  assert.equal(report.missingExposure, 1)
  assert.equal(report.result.swarm.mobile.emailPct, 50)
  assert.equal(report.result.swarm.mobile.filmEndEmail, 1)
  assert.equal(report.result.classic.other.sessions, 1)
  assert.equal(report.result.classic.desktop.installerPct, null)
  assert.equal(report.result.swarm.mobile.installerPct, 0)
})

test('opening, playing, completing, errors and postroll clicks are separate outcomes', () => {
  const events = [
    ...[swarm, 'horizon_open', 'horizon_play', 'horizon_complete', 'horizon_replay',
      'horizon_play', 'horizon_complete', 'horizon_end_download', download,
      'video_thumbnail_click'].map((name, i) => event('a', name, i)),
    event('b', swarm), event('b', 'horizon_open'), event('b', 'horizon_error'), event('b', 'horizon_fallback'),
    event('b', 'horizon_complete'), event('c', swarm), event('c', 'horizon_play', 2),
  ]
  const { desktop } = summarize(events).result.swarm
  assert.equal(desktop.sessions, 3)
  assert.equal(desktop.filmOpen, 2)
  assert.equal(desktop.filmPlay, 2)
  assert.equal(desktop.filmComplete, 1)
  assert.equal(desktop.filmError, 1)
  assert.equal(desktop.filmFallback, 1)
  assert.equal(desktop.completionPctOfPlayers, 50)
  assert.equal(desktop.filmEndClick, 1)
  assert.equal(desktop.installerClicks, 1)
  assert.equal(desktop.featureDemo, 1)
})

test('historical analysis requires a pageview and never returns individual identifiers', () => {
  const report = summarize([
    event('private-id', null), event('private-id', null, 2), event('private-id', download, 2), event('b', null),
    event('c', download), event('d', null, 1, { urlPath: '/en/beta' }),
  ], true)
  assert.equal(report.result.baseline.desktop.installerPct, 50)
  assert.equal(report.missingExposure, 1)
  assert.equal(report.comparison, null)
  assert.equal(report.repeatHomeViews, 1)
  assert.doesNotMatch(JSON.stringify(report), /private-id|www\.codeagentswarm\.com/)
})

test('UTC windows contain only whole, completed, valid dates up to 90 days', () => {
  const end = Date.UTC(2026, 11, 15, 16)
  assert.deepEqual(dates('2026-12-14', '2026-12-14', end), [Date.UTC(2026, 11, 14), Date.UTC(2026, 11, 15) - 1])
  for (const [from, to] of [['2026-02-29', '2026-03-01'], ['2026-12-14', '2026-12-15'],
    ['2026-12-09', '2026-12-08'], ['2026-01-01', '2026-04-01']]) {
    assert.throws(() => dates(from, to, end))
  }
})

test('a report cannot silently include another path or a repeated page of results', async () => {
  const [start, end] = dates('2026-10-01', '2026-10-01', Date.UTC(2026, 10, 1))
  const row = { ...event('one', null), id: 'one-view' }
  const query = count => umamiEvents(async () => ({ count, data: [row] }), start, end)
  await assert.rejects(query(1)({ path: '/es' }), /ignored/)
  await assert.rejects(query(2)({ path: '/en' }), /duplicate/)
  assert.deepEqual(await query(1)({ path: '/en' }), [row])
  const empty = umamiEvents(async () => ({ count: 0, data: [] }), start, end)
  assert.deepEqual(await empty({ path: '/es' }), [])
  await assert.rejects(empty({ event: download }), /empty/)
})

test('film test: each session keeps the first film it saw, phones stay out and opens are compared', () => {
  const core = 'home_film_v1_core', panel = 'home_film_v1_panel'
  const events = [
    event('1', swarm, 0), event('1', core, 1), event('1', 'horizon_open', 2), event('1', panel, 5), event('1', 'horizon_play', 6),
    event('2', swarm, 0), event('2', panel, 1), event('2', 'horizon_play', 2), event('2', 'horizon_complete', 40), event('2', download, 50),
    event('3', swarm, 0), event('3', panel, 1),
    event('4', swarm, 0, { device: 'mobile' }), event('4', 'horizon_play', 3, { device: 'mobile' }),
  ]
  const { result, missingExposure, multipleVariants, comparison } = summarize(events, false, 'film')
  assert.deepEqual([result.core.desktop.sessions, result.panel.desktop.sessions], [1, 2])
  assert.deepEqual([result.core.desktop.filmPlay, result.panel.desktop.filmPlay], [1, 1])
  assert.equal(result.panel.desktop.filmComplete, 1)
  assert.equal(result.panel.desktop.installerPct, 50)
  assert.equal(missingExposure, 1)
  assert.equal(multipleVariants, 1)
  assert.equal(comparison.desktopPlay.deltaPp, -50)
  assert.equal(comparison.desktopComplete.deltaPp, 50)
  assert.equal(summarize(events).comparison.desktopPlay, undefined)
})
