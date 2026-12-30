import assert from 'node:assert/strict'
import test from 'node:test'
import { comparisonWindows, guideDownloads, installerRequests, releaseWindows } from './seo-downloads.mjs'

const now = Date.parse('2026-03-04T10:20:00Z')
const [previous, current] = comparisonWindows('2026-03-03', now)
const linux = '/en/guides/opencode-on-linux'
const win = '/es/guias/opencode-en-windows'

test('compare adjacent complete UTC weeks, rejecting future, incomplete and normalized dates', () => {
  assert.equal(previous.startAt, Date.parse('2026-01-07T00:00:00Z'))
  assert.equal(previous.endAt + 1, current.startAt)
  assert.equal(current.endAt, Date.parse('2026-03-03T23:59:59.999Z'))
  assert.equal(current.endAt - current.startAt + 1, 28 * 86400000)
  for (const date of ['2026-03-04', '2026-03-05', '2026-02-30', '2026/02/23']) {
    assert.throws(() => comparisonWindows(date, now))
  }
})

test('release comparisons omit launch day, even across New Year, and wait for complete days', () => {
  for (const [days, start, end, ready] of [
    [7, '2026-12-23', '2027-01-06', '2027-01-07'],
    [28, '2026-12-02', '2027-01-27', '2027-01-28'],
  ]) {
    const when = Date.parse(ready + 'T00:00:00Z')
    assert.throws(() => releaseWindows('2026-12-30', days, when - 1), new RegExp(ready))
    const [before, after] = releaseWindows('2026-12-30', days, when)
    assert.deepEqual(before, {
      startAt: Date.parse(start + 'T00:00:00Z'), endAt: Date.parse('2026-12-29T23:59:59.999Z'),
    })
    assert.deepEqual(after, {
      startAt: Date.parse('2026-12-31T00:00:00Z'), endAt: Date.parse(end + 'T23:59:59.999Z'),
    })
  }
  assert.throws(() => releaseWindows('2026-02-29', 7, now), /UTC date/)
  for (const days of [0, -7, 7.5, 14, NaN]) assert.throws(() => releaseWindows('2026-01-01', days, now), /release/)
})

test('Google guide report uses views, counts only direct clicks and keeps each OS separate', async () => {
  const result = await guideDownloads(current, [], async path => {
    const url = new URL(path, 'https://example.invalid')
    assert.equal(url.searchParams.get('referrer'), 'google.com')
    assert.equal(Number(url.searchParams.get('startAt')), current.startAt)
    assert.equal(Number(url.searchParams.get('endAt')), current.endAt)
    if (url.pathname.endsWith('/expanded')) return [
      { name: linux, pageviews: '120', visitors: 12 }, { name: win, pageviews: 80 },
      { name: '/en/guides', pageviews: 20 }, { name: win + '#a', pageviews: 18 },
    ]
    assert.equal(url.searchParams.get('path'), null)
    return [
      { x: 'download_app_guide_linux_arm64_deb', y: 1 }, { x: 'download_app_guide_windows_x64', y: 3 },
      { x: 'download_app_guide_intel', y: 2 }, { x: 'download_app_guide_silicon', y: 1 },
      { x: 'download_app_guide_linux_x64_appimage', y: 2 }, { x: 'guide_cta_click', y: 20 },
      { x: 'download_app_guides_index_windows_x64', y: 3 }, { x: 'download_app_home_silicon', y: 8 },
    ]
  })
  assert.deepEqual(result, { from: '2026-02-04', through: '2026-03-03', views: 200, windows: 3,
    mac: 3, linux: 3, total: 9, clicksPer100Views: 4.5, exampleUses: null, relatedGuideClicks: null })
})

test('article interactions are reported separately from downloads, without reading event properties', async () => {
  const result = await guideDownloads(current, [linux, win, win], async path => {
    const url = new URL(path, 'https://example.invalid')
    if (url.pathname.endsWith('/expanded')) return [{ name: linux, pageviews: 100 }, { name: win, pageviews: 25 }]
    assert.ok(url.pathname.endsWith('/metrics'))
    assert.equal(url.searchParams.get('type'), 'event')
    return url.searchParams.get('path') === linux
      ? [{ x: 'guide_example_used', y: 8 }, { x: 'guide_related_click', y: 2 }]
      : [{ x: 'guide_example_used', y: 5 }, { x: 'download_app_guide_silicon', y: 1 }]
  })
  assert.equal(result.views, 125)
  assert.equal(result.exampleUses, 13)
  assert.equal(result.relatedGuideClicks, 2)
  assert.equal(result.total, 1)
  assert.equal(result.clicksPer100Views, 0.8)
})

test('duplicate path filters count once and zero views leave the rate unknown', async () => {
  const hits = []
  const result = await guideDownloads(current, [linux, linux], async path => {
    const url = new URL(path, 'https://example.invalid')
    if (url.pathname.endsWith('/expanded')) return [{ name: win, pageviews: 10 }]
    hits.push(url.searchParams.get('path'))
    return []
  })
  assert.deepEqual(hits, [linux])
  assert.equal(result.views, 0)
  assert.equal(result.clicksPer100Views, null)
  await assert.rejects(guideDownloads(current, ['/en'], async () => []), /canonical/)
  await assert.rejects(guideDownloads(current, [], async () => [{ name: win, pageviews: null }]), /invalid/)
  await assert.rejects(guideDownloads(current, [], async () => Array(10000).fill({ name: win, pageviews: 3 })), /Incomplete/)
})

test('installer requests keep all channels separate from Google clicks and skip partial days', () => {
  const daily = [
    { date: '2026-02-03', count: 8, by_platform: { intel: 8 } },
    { date: '2026-02-04', count: 6, by_platform: { 'windows-arm64': 2, intel: 1, silicon: 2, universal: 1 } },
    { date: '2026-03-03', count: 3, by_platform: { 'linux-arm64-appimage': 1, 'linux-x64-deb': 2 } },
    { date: '2026-03-04', count: 42, by_platform: { silicon: 42 } },
  ]
  assert.deepEqual(installerRequests(current, daily, now), { windows: 2, mac: 3, linux: 3, other: 1, total: 9 })
  assert.equal(installerRequests(previous, daily, now).total, 8)
  assert.equal(installerRequests(previous, daily, previous.startAt + 90 * 86400000 + 1), null)
  assert.throws(() => installerRequests(current, [...daily, daily[1]], now), /Duplicate/)
  assert.throws(() => installerRequests(current, [{ ...daily[1], count: 0 }], now), /match/)
  assert.throws(() => installerRequests(current, [{ ...daily[1], by_platform: { intel: -1 } }], now), /Invalid/)
})
