// Run against a local build. The browser never contacts analytics, email, the CDN or a real installer.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || require.resolve('playwright', {
  paths: [process.cwd(), path.resolve(__dirname, '../../codeagentswarm-app')],
}))
const origin = new URL(process.env.GUIDE_TEST_URL || 'http://127.0.0.1:3016')
assert.ok(['localhost', '127.0.0.1'].includes(origin.hostname) && origin.protocol === 'http:')
const evidence = process.env.GUIDE_EVIDENCE_DIR
const media = process.env.HORIZON_MEDIA_DIR
const expected = process.env.HORIZON_EXPECT || 'swarm'
assert.ok(['classic', 'swarm'].includes(expected))
const desktop = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/140.0.0.0 Safari/537.36'
const iphone = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1'
const installer = { fileName: 'installer', fileUrl: 'https://example.invalid/installer', fileSize: 1 }
const releases = [{ version: '2.5.0', releaseDate: '2026-10-01T10:00:00Z', formattedDownloads: { macArm: null, macIntel: null }, downloads: { 'win32-x64': installer } }]
const standIn = path.resolve(__dirname, '../public/videos/list-mode-demo.mp4')

// Fetch HTML only until the real server assigns this case. Navigating away from
// the opposite version while it hydrates can abort its pending /api/releases.
// Keep a single browser navigation and retain every error from that document.
async function selectHome(page, url) {
  if (process.env.HORIZON_SPLIT === '1') {
    for (let attempt = 1; attempt <= 24; attempt++) {
      const response = await page.request.get(url, { maxRedirects: 0 })
      assert.equal(response.status(), 200)
      const html = await response.text()
      const assigned = html.match(/data-home-hero="(classic|swarm)"/)?.[1]
      assert.ok(assigned, 'Missing server-rendered variant')
      if (assigned === expected) {
        await page.route(url, route => route.fulfill({ response }), { times: 1 })
        break
      }
      await response.dispose()
      assert.ok(attempt < 24, 'Expected version was never served: ' + expected)
    }
  }
  await page.goto(url, { waitUntil: 'domcontentloaded' })
}

// Media players may ask for a byte range. Mirror the public bucket for the
// local copies instead of answering every range with an unseekable 200.
function serveClip(route, fixture) {
  const headers = { 'Access-Control-Allow-Origin': '*', 'Accept-Ranges': 'bytes' }
  const range = route.request().headers().range
  if (!range) return route.fulfill({ path: fixture, contentType: 'video/mp4', headers })
  const size = fs.statSync(fixture).size
  const match = /^bytes=(\d*)-(\d*)$/.exec(range)
  if (!match || (!match[1] && !match[2])) return route.fulfill({ status: 416, headers: { ...headers, 'Content-Range': 'bytes */' + size } })
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]))
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1
  if (end < start) return route.fulfill({ status: 416, headers: { ...headers, 'Content-Range': 'bytes */' + size } })
  headers['Content-Range'] = 'bytes ' + start + '-' + end + '/' + size
  return route.fulfill({ status: 206, contentType: 'video/mp4', headers, body: fs.readFileSync(fixture).subarray(start, end + 1) })
}

async function check(browser, locale, width, height, options = {}) {
  const mobile = width < 768
  const context = await browser.newContext({
    userAgent: mobile ? iphone : desktop, viewport: { width, height }, hasTouch: mobile, isMobile: mobile,
    reducedMotion: options.reduced ? 'reduce' : 'no-preference', serviceWorkers: 'block',
  })
  // These cases describe the Core film. Pin it when the build is also splitting the two films.
  await context.addInitScript(() => { Math.random = () => 0.1 })
  const errors = [], films = [], clips = [], mail = [], notices = []
  let failOnce = options.retry
  const record = async name => {
    if (evidence) await page.screenshot({ path: path.join(evidence, [expected, locale, width, name].join('-') + '.png') })
  }
  await context.addInitScript(({ mobile, late }) => {
    window.records = []
    window.installTracker = () => { window.umami = { track: (name, data) => window.records.push({ name, data }) } }
    if (!late) window.installTracker()
    Object.defineProperty(navigator, 'maxTouchPoints', { value: mobile ? 5 : 0 })
    Object.defineProperty(navigator, 'userAgentData', { value: mobile ? undefined : { getHighEntropyValues: async () => ({ architecture: 'x86' }) } })
  }, { mobile, late: !!options.late })
  await context.route('**/*', async route => {
    const req = route.request()
    const url = new URL(req.url())
    if (url.pathname === '/api/releases') return route.fulfill({ json: { releases } })
    if (url.pathname === '/api/download-link') {
      mail.push(req.postDataJSON())
      return route.fulfill({ json: { emailSent: mail.length > 1 } })
    }
    if (url.pathname === '/api/notifications/landing-event') {
      notices.push(req.postDataJSON())
      return route.fulfill({ json: { ok: true } })
    }
    if (url.pathname.startsWith('/api/releases/download')) return route.fulfill({
      body: 'fixture', headers: { 'Content-Disposition': 'attachment; filename="test.txt"' },
    })
    const film = url.pathname.includes('/videos/core-horizon-')
    if (film || url.pathname.includes('/videos/feature-')) {
      const file = path.basename(url.pathname)
      ;(film ? films : clips).push(file)
      if (film && failOnce) {
        failOnce = false
        return route.fulfill({ status: 404, body: '' })
      }
      const fixture = film && media ? path.join(media, file) : standIn
      return serveClip(route, fixture)
    }
    if (url.hostname.startsWith('umami-')) return route.fulfill({ contentType: 'application/javascript', body: '' })
    if (req.method() !== 'GET' || url.origin !== origin.origin) return route.fulfill({ json: {} })
    return route.continue()
  })
  const page = await context.newPage()
  page.setDefaultTimeout(12000)
  const isRelease = req => new URL(req.url()).pathname === '/api/releases'
  let requested = 0, finished = 0, documents = 0
  page.on('request', req => {
    if (isRelease(req)) requested++
    if (req.isNavigationRequest() && req.frame() === page.mainFrame()) documents++
  })
  page.on('requestfinished', req => { if (isRelease(req)) finished++ })
  page.on('requestfailed', req => {
    if (isRelease(req)) errors.push('Release request failed: ' + req.failure()?.errorText)
  })
  page.on('response', response => {
    if (isRelease(response.request()) && !response.ok()) errors.push('Release HTTP ' + response.status())
  })
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', e => {
    if (e.type() === 'error' && !/Failed to load resource/.test(e.text())) errors.push(e.text().slice(0, 200))
  })
  const events = name => page.evaluate(name => window.records.filter(e => e.name === name), name)
  const wait = name => page.waitForFunction(name => window.records.some(e => e.name === name), name)
  try {
    await selectHome(page, origin.origin + '/' + locale)
    await page.locator('[data-home-hero="' + expected + '"]').waitFor()
    if (options.late) {
      await page.locator('a[href$="?source=home_hero"]').waitFor({ state: 'attached' })
      await page.evaluate(() => {
        window.installTracker()
        document.querySelector('script[src*="umami-"]').dispatchEvent(new Event('load'))
      })
    }
    const seen = 'home_horizon_v1_' + expected
    await wait(seen)
    await page.evaluate(() => { document.dispatchEvent(new Event('visibilitychange')) })
    assert.equal((await events(seen)).length, 1)
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(850)
    await record('home')
    assert.equal(documents, 1, 'Only the selected document was opened')
    assert.ok(requested > 0, 'The installer list was requested')
    assert.equal(finished, requested, 'All installer requests must finish')
    console.log('Home requests', { expected, locale, width, documents, requested, finished })
    assert.deepEqual(films, [], 'No film request on page load')
    assert.equal(await page.locator('h1').count(), 1)
    assert.equal(await page.locator('#feature-videos').count(), 1)
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'No horizontal overflow')
    if (expected === 'classic') {
      assert.equal(await page.locator('#swarm-title').count(), 0)
      assert.deepEqual(errors, [])
      return
    }
    assert.deepEqual(clips, [], 'No automatic demo playback')
    const hero = page.locator('section[aria-labelledby=swarm-title]')
    const watch = hero.getByRole('button', { name: /0:33/ })
    const email = hero.getByRole('button', { name: /por correo|Email me/ })
    const dialog = hero.locator('dialog')
    const player = dialog.locator('video')
    const demo = page.locator('#feature-videos')
    const link = hero.locator('a[href$="?source=home_hero"]')
    if (!mobile) await link.waitFor()
    assert.equal(await email.isVisible(), mobile)
    assert.equal(await link.isVisible(), !mobile)
    assert.ok(await watch.isVisible())
    assert.equal(await demo.locator('button[aria-pressed]').count(), 7)
    if (options.reduced) assert.equal(await hero.getByRole('button', { name: /animation|animación/ }).count(), 0)
    if (options.layoutOnly) {
      assert.deepEqual(errors, [])
      return
    }
    if (mobile) {
      await email.click()
      await dialog.locator('input[type=email]').waitFor()
      assert.deepEqual(films, [])
      await page.keyboard.press('Escape')
      await dialog.waitFor({ state: 'hidden' })
    }
    await watch.click()
    await dialog.waitFor()
    if (options.retry) {
      await wait('horizon_error')
      const retry = dialog.getByRole('button', { name: /Reintentar|Try again/ })
      await retry.waitFor()
      await record('unavailable')
      if (mobile) {
        await dialog.getByRole('button', { name: /por correo|Email me/ }).click()
        await dialog.locator('input[type=email]').waitFor()
        await wait('horizon_fallback')
        assert.equal(mail.length, 0)
        assert.equal((await events('horizon_complete')).length, 0)
        await page.keyboard.press('Escape')
        await dialog.waitFor({ state: 'hidden' })
        await watch.click()
      } else {
        assert.ok(await dialog.locator('a[href="#download"]').isVisible())
        await retry.click()
      }
    }
    await wait('horizon_play')
    const aspect = mobile ? 'vertical' : 'horizontal'
    assert.deepEqual([...new Set(films)], ['core-horizon-' + locale + '-' + aspect + '-v1.mp4'])
    assert.equal(await player.locator('track').getAttribute('srclang'), locale)
    assert.ok(await player.evaluate(v => v.playsInline && v.controls && !v.muted))
    if (media) {
      const dimensions = await player.evaluate(v => [v.videoWidth, v.videoHeight, Math.round(v.duration * 10)])
      assert.deepEqual(dimensions, mobile ? [1080, 1920, 333] : [1920, 1080, 333])
      await record('player')
    }
    // Always observe full playback of the web deliveries. Only the small
    // stand-in skips to the end. A real 33.3 s film needs its own timeout.
    const finish = async count => {
      if (!media) await player.evaluate(v => { v.currentTime = v.duration - 0.35 })
      await page.waitForFunction(
        count => window.records.filter(e => e.name === 'horizon_complete').length >= count,
        count, { timeout: media ? 90000 : 12000 },
      )
    }
    await finish(1)
    if (media) {
      const milestones = (await events('horizon_progress')).map(e => e.data.pct)
      assert.deepEqual(milestones, [25, 50, 75])
      assert.ok(await player.evaluate(v => v.ended && v.currentTime >= 33))
      console.log('Full playback completed', { locale, aspect, milestones })
    }
    await dialog.locator('h2').waitFor()
    await record('end')
    if (mobile) {
      const form = dialog.locator('form')
      await form.locator('input[type=email]').fill('preview@example.invalid')
      await form.locator('button[type=submit]').click()
      await wait('mobile_link_error')
      assert.equal((await events('mobile_link_submit')).length, 0)
      await form.locator('button[type=submit]').click()
      await wait('mobile_link_submit')
      await wait('horizon_end_email')
      assert.equal(mail.length, 2)
      const success = await events('mobile_link_submit')
      assert.deepEqual(success.map(e => e.data), [{ source: 'home', position: 'film_end' }])
      assert.ok(!(await page.evaluate(() => JSON.stringify(window.records))).includes('example.invalid'))
    } else {
      const endLink = dialog.locator('a[href$="?source=home_film_end"]')
      await endLink.waitFor()
      await Promise.all([page.waitForEvent('download'), endLink.click()])
      await wait('horizon_end_download')
      assert.equal((await events('download_app_home_windows_x64')).at(-1).data.position, 'film_end')
      await dialog.waitFor({ state: 'hidden' })
      await watch.click()
      await page.waitForFunction(() => window.records.filter(e => e.name === 'horizon_play').length >= 2)
      await finish(2)
      await dialog.locator('h2').waitFor()
    }
    await dialog.getByRole('button', { name: /Volver a ver|Replay/ }).click()
    await wait('horizon_replay')
    await page.keyboard.press('Escape')
    await dialog.waitFor({ state: 'hidden' })
    await page.waitForFunction(() => !document.querySelector('[aria-labelledby=swarm-title] video').hasAttribute('src'))
    assert.ok(await watch.evaluate(btn => document.activeElement === btn), 'Escape returns focus to trigger')
    await demo.locator('button[aria-pressed]').nth(1).click()
    await page.waitForFunction(() => document.querySelector('#feature-videos video').readyState >= 2)
    assert.equal(clips.at(-1), 'feature-mobile-2612.mp4')
    assert.equal((await events('video_thumbnail_click')).length, 1)
    assert.ok(mobile ? notices.length === 0 : notices.some(n => n.data?.position === 'film_end'))
    assert.deepEqual(errors, [])
    console.log('PASS', { locale, width, aspect, film: media ? 'real' : 'fixture' })
  } catch (error) {
    const state = await page.evaluate(() => {
      const v = document.querySelector('dialog[data-horizon] video')
      if (!v) return null
      return { seconds: v.currentTime, duration: v.duration, paused: v.paused, ended: v.ended, seeking: v.seeking,
        ready: v.readyState, errorCode: v.error?.code, bufferedTo: v.buffered.length ? v.buffered.end(v.buffered.length - 1) : 0 }
    }).catch(() => null)
    console.error('Media state at failure', state)
    await record('error')
    console.error({ locale, width, documents, requested, finished, errors, films, clips, events: await page.evaluate(() => window.records?.map(e => e.name)) })
    throw error
  } finally { await context.close() }
}

async function main() {
  if (evidence) fs.mkdirSync(evidence, { recursive: true })
  const browser = await chromium.launch({ headless: true })
  try {
    if (expected === 'swarm') {
      const probe = await browser.newPage()
      const supported = await probe.evaluate(() => document.createElement('video').canPlayType('video/mp4; codecs="avc1.640029"'))
      await probe.close()
      assert.ok(supported, 'Horizon requires H.264 High 4.1. Select a compatible Chromium via PLAYWRIGHT_MODULE before checking playback.')
    }
    const failures = []
    const exercise = async (...args) => {
      try { await check(browser, ...args) }
      catch (error) { console.error(error); failures.push(error) }
    }
    for (const locale of ['es', 'en']) {
      await exercise(locale, 1440, 900, { late: locale === 'en', retry: locale === 'es' })
      await exercise(locale, 390, 844, { retry: locale === 'es' })
    }
    for (const [width, height] of [[320, 568], [1024, 768]]) {
      await exercise('es', width, height, { layoutOnly: true, reduced: true })
    }
    if (failures.length) throw new AggregateError(failures, 'Home checks failed: ' + failures.length)
    console.log('Home checks complete:', expected)
  } finally { await browser.close() }
}
main().catch(error => { console.error(error); process.exitCode = 1 })
