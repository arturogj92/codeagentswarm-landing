// The two-film test on the new home, against a local build made with
// NEXT_PUBLIC_HOME_HERO=swarm NEXT_PUBLIC_HOME_FILM=split. Nothing leaves this computer.
const assert = require('node:assert/strict')
const path = require('node:path')
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || require.resolve('playwright', {
  paths: [process.cwd(), path.resolve(__dirname, '../../codeagentswarm-app')],
}))
const origin = new URL(process.env.GUIDE_TEST_URL || 'http://127.0.0.1:3016')
assert.ok(['localhost', '127.0.0.1'].includes(origin.hostname) && origin.protocol === 'http:')
const evidence = process.env.GUIDE_EVIDENCE_DIR
const standIn = path.resolve(__dirname, '../public/videos/list-mode-demo.mp4')

async function visit(browser, locale, phone, roll) {
  const context = await browser.newContext(phone
    ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }
    : { viewport: { width: 1440, height: 900 } })
  const videos = [], errors = []
  await context.addInitScript(roll => {
    if (roll !== undefined) Math.random = () => roll
    window.seen = []
    window.umami = { track: (name, data) => window.seen.push([name, data]) }
  }, roll)
  await context.route('**/*', route => {
    const url = new URL(route.request().url())
    if (url.pathname.endsWith('.mp4')) {
      const file = url.pathname.split('/').pop()
      if (/^(core-horizon|panel)-/.test(file)) videos.push(file) // other sections load their own clips
      return route.fulfill({ path: standIn, contentType: 'video/mp4', headers: { 'Access-Control-Allow-Origin': '*' } })
    }
    if (url.origin !== origin.origin) return route.abort()
    if (url.pathname.startsWith('/api/')) return route.fulfill({ json: [] })
    return route.continue()
  })
  const page = await context.newPage()
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', m => /hydrat|did not match/i.test(m.text()) && errors.push(m.text()))
  await page.goto(new URL('/' + locale, origin).href, { waitUntil: 'load' })
  const film = await page.evaluate(() => document.documentElement.dataset.film)
  const button = page.locator('section[aria-labelledby=swarm-title] button[aria-haspopup=dialog]').first()
  await page.waitForFunction(() => [...document.querySelectorAll('section[aria-labelledby=swarm-title] button[aria-haspopup=dialog] img')].some(i => i.offsetWidth && i.naturalWidth))
  const shown = await button.evaluate(b => [...b.querySelectorAll('img')].filter(i => i.offsetWidth).map(i => i.currentSrc.split('/').pop()))
  if (evidence) await page.screenshot({ path: path.join(evidence, `${locale}-${phone ? 'phone' : 'desktop'}-${film}.png`) })
  await button.click()
  await page.waitForFunction(() => window.seen.some(([n]) => n === 'horizon_play'), null, { timeout: 20000 })
  const seen = await page.evaluate(() => window.seen)
  const label = await page.locator('dialog video track').getAttribute('src')
  await context.close()
  assert.deepEqual(errors, [])
  const data = name => seen.find(([n]) => n === name)[1]
  return { film, shown, videos: [...new Set(videos)], label, open: data('horizon_open'), play: data('horizon_play'),
    exposures: seen.map(([n]) => n).filter(n => n.startsWith('home_film')) }
}

(async () => {
  const browser = await chromium.launch()
  try {
    for (const locale of ['es', 'en']) {
      const [core, panel, phone] = await Promise.all([
        visit(browser, locale, false, 0.1), visit(browser, locale, false, 0.9), visit(browser, locale, true, 0.9)])
      assert.deepEqual([core.film, panel.film, phone.film], ['core', 'panel', 'core'])
      assert.deepEqual([core.shown, panel.shown, phone.shown], [['keys.webp'], ['panel.webp'], ['keys-mobile.webp']])
      assert.deepEqual(core.videos, [`core-horizon-${locale}-horizontal-v1.mp4`])
      assert.deepEqual(panel.videos, [`panel-${locale}-horizontal-v1.mp4`])
      assert.deepEqual(phone.videos, [`core-horizon-${locale}-vertical-v1.mp4`])
      assert.deepEqual([core.label, panel.label], [`/images/swarm/core-${locale}.vtt`, `/images/swarm/panel-${locale}.vtt`])
      assert.deepEqual([core.exposures, panel.exposures, phone.exposures], [['home_film_v1_core'], ['home_film_v1_panel'], []])
      assert.deepEqual([core.play.film, panel.play.film, panel.open.film], ['core', 'panel', 'panel'])
      console.log('ok', locale, 'both films on desktop, one exposure each, phones unchanged')
    }
    const picks = []
    for (let i = 0; i < 4; i++) picks.push(...await Promise.all([1, 2, 3].map(() => visit(browser, 'es', false))))
    assert.deepEqual(new Set(picks.map(p => p.film)), new Set(['core', 'panel']))
    console.log('ok real draw:', picks.filter(p => p.film === 'panel').length, 'of 12 got the panel film')
  } finally {
    await browser.close()
  }
})().catch(e => { console.error(e); process.exitCode = 1 })
