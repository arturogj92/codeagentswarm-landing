// Run against a local landing server. All download/email writes are intercepted.
// PLAYWRIGHT_MODULE may point to an existing Playwright installation.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || require.resolve('playwright', { paths: [process.cwd(), path.resolve(__dirname, '../../codeagentswarm-app')] }))
const base = process.env.GUIDE_TEST_URL || 'http://127.0.0.1:3016'
assert.ok(['localhost', '127.0.0.1'].includes(new URL(base).hostname), 'Use a local server')
const output = process.env.GUIDE_EVIDENCE_DIR || '/tmp/guide-download-evidence'
const asset = { fileName: 'installer', fileUrl: 'https://example.invalid/installer', fileSize: 100 }
const releases = [
  { version: '2.3.1', formattedDownloads: { macArm: null, macIntel: null }, downloads: { 'win32-x64': asset, 'win32-arm64': asset, 'linux-x64-deb': asset, 'linux-x64-appimage': asset, 'linux-arm64-deb': asset, 'linux-arm64-appimage': asset } },
  { version: '2.3.0', formattedDownloads: { macArm: asset, macIntel: asset } },
  { version: '2.2.9', formattedDownloads: { macArm: asset, macIntel: asset }, downloads: { 'win32-x64': asset, 'win32-arm64': asset } },
].map(release => ({ ...release, releaseDate: '2026-07-26T12:00:00Z' }))
const windows = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/140.0.0.0 Safari/537.36'
const linux = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/140.0.0.0 Safari/537.36'
const mac = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/18.0 Safari/605.1.15'
const iphone = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1'
let emailReply = { status: 200, body: { queued: true, emailSent: true } }
const emailRequests = [], notifications = [], errors = []
async function prepare(browser, userAgent, width = 1440, architecture, touchPoints = width < 768 ? 5 : 0) {
  const mobile = width < 768
  const context = await browser.newContext({
    userAgent, viewport: { width, height: mobile ? 844 : 1050 }, hasTouch: touchPoints > 0, isMobile: mobile,
  })
  await context.addInitScript(({ architecture, touchPoints }) => {
    window.guideEvents = []
    window.umami = { track: (name, data) => window.guideEvents.push({ name, data }) }
    // On Windows, Chromium can expose host touch points even with hasTouch off.
    // Model the simulated device so a desktop Mac is distinct from iPadOS.
    Object.defineProperty(navigator, 'maxTouchPoints', { value: touchPoints })
    Object.defineProperty(navigator, 'userAgentData', { value: architecture ? { getHighEntropyValues: async () => ({ architecture }) } : undefined })
  }, { architecture, touchPoints })
  await context.route('**/*', async route => {
    const req = route.request(), url = new URL(req.url())
    if (url.pathname === '/api/releases') return route.fulfill({ json: { releases } })
    if (url.pathname === '/api/download-link') {
      emailRequests.push(req.postDataJSON())
      await new Promise(resolve => setTimeout(resolve, 150))
      return route.fulfill({ status: emailReply.status, json: emailReply.body })
    }
    if (url.pathname === '/api/notifications/landing-event') {
      notifications.push(req.postDataJSON())
      return route.fulfill({ json: { ok: true } })
    }
    if (/\/api\/releases\/download/.test(url.pathname)) return route.fulfill({ body: 'test installer', headers: { 'Content-Disposition': 'attachment; filename="test-installer.txt"' } })
    if (/umami|analytics|googletag|google-analytics/.test(url.href)) return route.fulfill({ contentType: 'application/javascript', body: '' })
    if (req.method() !== 'GET' && url.origin !== new URL(base).origin) return route.fulfill({ json: {} })
    return route.continue()
  })
  const page = await context.newPage()
  page.on('pageerror', error => errors.push(error.message))
  return { context, page }
}

// Guide exercises run locally. A single event records a use, never the
// search text or amounts, even when the visitor makes several edits.
async function checkGuideExamples(browser, locale) {
  const { page, context } = await prepare(browser, iphone, 390)
  const es = locale === 'es'
  const guides = base + (es ? '/es/guias/' : '/en/guides/')
  const uses = () => page.evaluate(() => window.guideEvents
    .filter(event => event.name === 'guide_example_used').map(event => event.data))
  const sample = 'local-only-test-490'
  const leaks = []
  page.on('request', request => {
    const data = decodeURIComponent(request.url()) + (request.postData() || '')
    if (data.includes(sample) || data.includes('91,34')) leaks.push(request.resourceType())
  })
  try {
    await page.goto(guides + (es ? 'historial-claude-code' : 'claude-code-history') + '#session-finder')
    const history = page.locator('[data-history-example]')
    const search = history.locator('input[type=search]')
    await history.locator('fieldset:enabled').waitFor()
    assert.deepEqual(await uses(), [])
    assert.equal(await history.locator('details').count(), 3)
    await history.locator('select').first().selectOption('shop')
    assert.equal(await history.locator('details').count(), 2)
    await search.fill('490')
    await history.locator('summary').tap()
    assert.match(await history.locator('details[open]').innerText(), /shipping-tests/)
    await search.fill(sample)
    assert.equal(await history.locator('details').count(), 0)
    assert.equal(await page.evaluate(text => JSON.stringify([location.href, localStorage,
      sessionStorage, document.cookie, window.guideEvents]).includes(text), sample), false)
    assert.deepEqual(await uses(), [{ example: 'history-search' }])

    await page.goto(guides + (es ? 'planes-y-precios-de-antigravity#precio-por-pais' : 'antigravity-plans-and-pricing#price-by-country'))
    const prices = page.locator('[data-regional-prices]')
    const quota = page.locator('[data-quota-windows]')
    await prices.locator('select:enabled').first().waitFor()
    assert.deepEqual(await uses(), [])
    await prices.locator('select').first().selectOption('ES')
    await prices.locator('select').last().selectOption('12')
    assert.match(await prices.locator('output').innerText(), /936 EUR/)
    await quota.locator('select').selectOption('1')
    assert.match(await quota.locator('[data-quota-period=short] output').innerText(), /20%/)
    await quota.locator('input[type=checkbox]').tap()
    assert.equal(await quota.locator('output').count(), 1)
    await quota.locator('input[type=text]').first().fill('91,34')
    assert.match(await quota.locator('output').innerText(), es ? /20,66%/ : /20\.66%/)
    assert.deepEqual(await uses(), [{ example: 'regional-prices' }, { example: 'quota-windows' }])

    await page.goto(guides + (es ? 'planes-y-precios-de-claude-code' : 'claude-code-plans-and-pricing') + '#quota-calculator')
    const budget = page.locator('#quota-calculator fieldset:enabled')
    await budget.locator('summary').tap()
    const current = budget.locator('details input')
    const repeat = budget.locator('details output')
    assert.match(await repeat.innerText(), es ? /0,5 puntos/ : /0\.5 points/)
    await current.fill('53')
    assert.match(await repeat.innerText(), es ? /1,5 puntos/ : /1\.5 points/)
    await current.fill('65')
    assert.match(await repeat.innerText(), es ? /reinicio/ : /reset/)
    await budget.locator('input').first().fill('70')
    assert.equal(await current.inputValue(), '70')
    assert.deepEqual(await uses(), [{ example: 'quota-calculator' }])

    await page.goto(guides + (es ? 'como-usar-antigravity-cli' : 'how-to-use-antigravity-cli') + '#agy-path')
    const check = page.locator('[data-agy-check]:enabled')
    const choices = check.locator('select')
    for (const [platform, expected, route] of [
      ['Linux / WSL', /type -a agy/, 'linux'],
      ['Windows', /Get-Command -Name agy/, 'windows'],
      ['macOS', /type -a agy/, 'mac'],
    ]) {
      await check.getByRole('button', { name: platform, exact: true }).tap()
      assert.equal(await choices.inputValue(), '')
      assert.match(await check.locator('code').innerText(), expected)
      const link = await check.locator('a').getAttribute('href')
      assert.ok(link.startsWith((es ? '/es/guias/antigravity-cli-en-' : '/en/guides/antigravity-cli-on-') + route + '#'))
      const results = new Set()
      for (const value of ['one', 'outside', 'multiple', 'missing']) {
        await choices.selectOption(value)
        const note = await check.locator('output').innerText()
        assert.ok(note.length > 50)
        results.add(note)
      }
      assert.equal(results.size, 4)
    }
    assert.deepEqual(await uses(), [{ example: 'agy-path' }])
    assert.deepEqual(leaks, [])
  } finally { await context.close() }
}

async function screenshot(page, name, selector = '[data-guide-product-block]') {
  const block = page.locator(selector)
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(800)
  await block.evaluate(el => scrollTo({ top: el.getBoundingClientRect().top + scrollY - 98, behavior: 'instant' }))
  await page.waitForTimeout(200)
  await page.screenshot({ path: path.join(output, `${name}.png`) })
  if (await block.locator('figure img').count()) {
    const loaded = await block.locator('figure img').evaluate(el => el.complete && el.naturalWidth > 0)
    assert.ok(loaded, 'Workspace image loaded')
  }
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'No horizontal overflow')
}
async function waitForGuideForm(page) {
  // A hash change alone can leave a touch browser at the top of the guide.
  await page.waitForFunction(() => {
    const input = document.querySelector('#get-codeagentswarm input[type=email]')
    const field = input?.getBoundingClientRect()
    // Closed details can retain a layout box. Check that the tap actually reaches the field.
    return !document.querySelector('header details[open]') && field &&
      field.top > document.querySelector('header').getBoundingClientRect().bottom && field.bottom < innerHeight &&
      document.elementFromPoint(field.left + field.width / 2, field.top + field.height / 2) === input
  })
}
async function checkContact(page, scope) {
  const contact = page.locator(`${scope} a[href="mailto:hello@codeagentswarm.com"]`)
  await contact.waitFor()
  await page.evaluate(() => document.fonts.ready)
  // The download section hides overflow, so document.scrollWidth can pass even
  // when part of the address is clipped on a narrow phone.
  const fits = await contact.evaluate(link => {
    const box = link.getBoundingClientRect()
    const address = link.querySelector('span')
    return box.left >= 0 && box.right <= innerWidth &&
      box.width <= link.parentElement.clientWidth + 1 &&
      link.scrollWidth <= link.clientWidth && address.scrollWidth <= address.clientWidth
  })
  assert.ok(fits, `Contact clipped in ${scope} at ${page.viewportSize().width}px on ${page.url()}`)
}
async function submit(page) {
  await page.locator('[data-guide-product-block]').getByRole('button', { name: /Email me the download link/ }).click()
  await page.getByRole('button', { name: 'Sending...' }).waitFor()
}
(async () => {
  fs.mkdirSync(output, { recursive: true })
  const browser = await chromium.launch({ headless: true })
  try {
    const platforms = []
    for (const [name, ua, arch, target] of [
      ['windows', windows, 'x86', 'windows-x64'], ['windows-arm', windows, 'arm', 'windows-arm64'],
      ['mac-silicon', mac, undefined, 'arm64'], ['mac-intel', mac, 'x86', 'x64'],
      ['linux', linux, 'x86', 'linux-x64-deb'], ['linux-arm', linux, 'arm', 'linux-arm64-deb'],
      ['linux-fedora', linux.replace('Linux', 'Fedora Linux'), 'x86', 'linux-x64-appimage'],
      ['linux-fedora-arm', linux.replace('Linux', 'Fedora Linux'), 'arm', 'linux-arm64-appimage'],
    ]) {
      const os = name.startsWith('mac') ? 'Mac' : name.startsWith('linux') ? 'Linux' : 'Windows'
      const { context, page } = await prepare(browser, ua, 1440, arch)
      await page.goto(`${base}/en/guides/${{ Mac: 'how-to-use-kimi-code', Linux: 'opencode-on-linux', Windows: 'opencode-on-windows' }[os]}`)
      const block = page.locator('[data-guide-product-block]')
      const link = block.getByRole('link', { name: `Download for ${os}`, exact: true })
      await link.waitFor()
      const installer = new URL(await link.getAttribute('href'))
      assert.ok(installer.pathname.endsWith(`/${target}`))
      assert.equal(installer.searchParams.get('source'), 'guide_product_block')
      assert.equal(await page.locator('header a[href*="/api/releases/download"]').count(), 1)
      const header = page.locator('header a[href*="/api/releases/download"]')
      assert.equal(new URL(await header.getAttribute('href')).searchParams.get('source'), 'guide_header')
      assert.equal(new URL(await page.locator('article > aside:not([data-download-cta]) a').first().getAttribute('href')).searchParams.get('source'), 'guide_inline')
      assert.ok((await link.getAttribute('href')).includes(name.startsWith('mac') ? '2.3.0' : '2.3.1'), 'Resolve platform-specific latest release')
      assert.equal(await block.getByRole('textbox').isVisible(), false)
      await screenshot(page, name)
      await block.locator('summary').click()
      assert.equal(await block.locator('details a').count(), 7)
      const alternate = block.locator('details a').first()
      // On Linux the first alternative is the other package format, not another system.
      if (os === 'Linux') {
        const format = target.endsWith('-deb') ? 'appimage' : 'deb'
        assert.ok(new URL(await alternate.getAttribute('href')).pathname.endsWith(target.replace(/[^-]+$/, format)))
      }
      const alternateUrl = await alternate.getAttribute('href')
      assert.equal(new URL(alternateUrl).searchParams.get('source'), 'guide_product_block')
      const downloaded = page.waitForEvent('download')
      await alternate.click()
      await downloaded
      assert.ok(notifications.at(-1)?.data.architecture, 'Alternate download has attribution')
      assert.ok(await page.evaluate(() => window.guideEvents.some(e => e.name.startsWith('download_app_guide_'))))
      await block.getByRole('button', { name: 'Enlarge the workspace preview' }).click()
      assert.equal(await block.locator('dialog').evaluate(el => el.open), true)
      await page.keyboard.press('Escape')
      assert.equal(await block.locator('dialog').evaluate(el => el.open), false)
      assert.ok(alternateUrl)
      platforms.push(target)
      await context.close()
    }
    {
      // iPadOS can use exactly the same user agent as desktop Safari.
      const { context, page } = await prepare(browser, mac, 1024, undefined, 5)
      await page.goto(base + '/en/guides/how-to-use-kimi-code')
      const block = page.locator('[data-guide-product-block]')
      await block.locator('summary').waitFor() // The release list has loaded.
      assert.equal(await block.locator('a[href="/en#download"]').count(), 1)
      assert.equal(await block.locator('details a').count(), 8)
      assert.equal(await page.locator('header a[href*="/api/releases/download"]').count(), 0)
      await context.close()
    }
    const { context, page } = await prepare(browser, iphone, 390)
    await page.goto(`${base}/en/guides/opencode-on-windows`)
    const block = page.locator('[data-guide-product-block]')
    await page.getByRole('button', { name: 'Menu', exact: true }).tap()
    await page.locator('header nav').getByRole('link', { name: 'Download CodeAgentSwarm' }).tap()
    await page.waitForURL('**/en/guides/opencode-on-windows#get-codeagentswarm')
    await waitForGuideForm(page)
    assert.ok(await page.evaluate(() => window.guideEvents.some(e => e.name === 'nav_download_guides' && e.data.position === 'mobile_menu' && e.data.guide === 'opencode-on-windows')))
    await screenshot(page, 'mobile')
    const inline = page.locator('article > aside:not([data-download-cta]) a').first()
    assert.equal(await inline.getAttribute('href'), '#get-codeagentswarm')
    await inline.tap()
    await waitForGuideForm(page)
    assert.ok(await page.evaluate(() => window.guideEvents.some(e => e.name === 'guide_cta_click' && e.data.position === 'inline')))
    const input = block.getByRole('textbox', { name: 'Email address' })
    await input.fill('invalid')
    await block.getByRole('button', { name: /Email me the download link/ }).click()
    assert.equal(emailRequests.length, 0, 'Invalid email cannot submit')
    await input.fill('preview@example.com')
    await submit(page)
    await block.getByText('Done, check your inbox', { exact: true }).waitFor()
    assert.deepEqual(emailRequests.at(-1), { email: 'preview@example.com', locale: 'en' })
    assert.ok(await page.evaluate(() => window.guideEvents.some(e => e.name === 'mobile_link_submit' && e.data.guide === 'opencode-on-windows')))
    await page.screenshot({ path: path.join(output, 'mobile-success.png') })
    await block.getByRole('button', { name: 'Use another email' }).click()
    for (const [reply, text] of [
      [{ status: 429, body: {} }, 'You already asked a few times today. Check your inbox (and spam).'],
      [{ status: 500, body: {} }, 'Something went wrong. Try again in a minute.'],
      [{ status: 200, body: { queued: true, emailSent: false } }, 'Something went wrong. Try again in a minute.'],
    ]) {
      emailReply = reply
      await submit(page)
      await block.getByText(text, { exact: true }).waitFor()
      assert.equal(await block.getByText('Done, check your inbox', { exact: true }).count(), 0)
    }
    await page.goto(`${base}/es/guias/${'opencode-en-windows'}`)
    await page.getByRole('button', { name: 'Menú', exact: true }).tap()
    await page.locator('header nav').getByRole('link', { name: 'Descargar CodeAgentSwarm' }).tap()
    await page.waitForURL('**/es/guias/opencode-en-windows#get-codeagentswarm')
    await waitForGuideForm(page)
    await page.locator('[data-guide-product-block]').getByRole('button', { name: /Enviarme el enlace/ }).waitFor()
    await screenshot(page, 'mobile-es')
    await page.goto(`${base}/en#download`)
    const homeInput = page.locator('#download').getByRole('textbox', { name: 'Email address', exact: true })
    await homeInput.waitFor()
    await homeInput.fill('preview@example.com')
    emailReply = { status: 200, body: { emailSent: true } }
    await page.getByRole('button', { name: 'Email me the link', exact: true }).click()
    await page.getByText('Done, check your inbox', { exact: true }).waitFor()
    await context.close()
    for (const [locale, guide, menu, discord, contactLabel] of [
      ['en', 'guides/opencode-on-windows', 'Menu', 'Join our Discord', 'Contact'],
      ['es', 'guias/opencode-en-windows', 'Menú', 'Únete a nuestro Discord', 'Contacto'],
    ]) {
      const { context, page } = await prepare(browser, iphone, 320)
      await page.goto(`${base}/${locale}#download`)
      await page.locator('#download input[type=email]').waitFor()
      await checkContact(page, '#download')
      const contact = page.locator('#download a[href^="mailto:"]')
      await contact.scrollIntoViewIfNeeded()
      // The parent fades in after the download section enters the viewport.
      await page.waitForFunction(() => {
        const row = document.querySelector('#download a[href^="mailto:"]')?.parentElement
        return row && Number(getComputedStyle(row).opacity) >= 0.99
      })
      await contact.screenshot({ path: path.join(output, `contact-${locale}-320.png`) })
      await page.locator('header').getByRole('button', { name: menu, exact: true }).tap()
      await checkContact(page, 'header nav')
      assert.equal((await page.locator('header nav a[href="/discord"]').innerText()).trim(), discord)
      assert.equal(await page.locator('header a[href^="mailto:"][title]').getAttribute('title'), contactLabel)
      await page.goto(`${base}/${locale}/${guide}`)
      const alternate = locale === 'en' ? '/es/guias/opencode-en-windows' : '/en/guides/opencode-on-windows'
      const language = page.locator('header a[hreflang]')
      assert.equal(await language.getAttribute('href'), alternate)
      await language.tap()
      await page.waitForURL(base + alternate)
      await page.locator(`header a[href="/${locale}/${guide}"]`).tap()
      await page.waitForURL(`${base}/${locale}/${guide}`)
      await page.locator('header').getByRole('button', { name: menu, exact: true }).tap()
      await checkContact(page, 'header nav')
      assert.equal(await page.locator('header a[href^="mailto:"][title]').getAttribute('title'), contactLabel)
      await context.close()
    }
    for (const [route, source, position] of [
      ['/en', 'home', 'feature_videos'],
      ['/en/guides', 'guides_index', 'after_first_group'],
      ['/en/guides/opencode-on-windows', 'guide', 'final'],
    ]) {
      const selector = `[data-download-cta="${source}:${position}"]`
      for (const width of [1440, 390]) {
        const { context, page } = await prepare(browser, width === 390 ? iphone : windows, width, 'x86')
        await page.goto(base + route)
        const cta = page.locator(selector)
        await cta.waitFor()
        assert.equal(await cta.count(), 1)
        if (position === 'after_first_group') assert.ok(await cta.evaluate(el => el.previousElementSibling?.tagName === 'SECTION' && el.nextElementSibling?.tagName === 'SECTION'))
        if (position === 'final') assert.equal(await cta.locator('figure, video, dialog').count(), 0)
        if (position === 'feature_videos') {
          assert.ok(await cta.evaluate(el => {
            const previous = el.parentElement.previousElementSibling
            return previous?.id === 'feature-videos' || previous?.lastElementChild?.id === 'feature-videos'
          }), 'The product block immediately follows the last feature video section')
          assert.equal(await page.locator('#feature-videos a[href="#download"]').count(), 0, 'No duplicate download CTA inside the video')
        }
        await screenshot(page, `${source}-${position}-${width}`, selector)
        if (width === 1440) {
          const header = page.locator('header a[href*="/api/releases/download"]')
          await header.waitFor({ state: 'attached' })
          assert.equal(new URL(await header.getAttribute('href')).searchParams.get('source'), `${source}_header`)
          const headerDownload = page.waitForEvent('download')
          await header.click()
          await headerDownload
          const headerEvent = await page.evaluate(() => window.guideEvents.filter(e => e.name.startsWith('download_app_')).at(-1))
          assert.equal(headerEvent.name, `download_app_${source}_windows_x64`)
          assert.equal(headerEvent.data.position, 'header')
          assert.equal(headerEvent.data.guide, source === 'guide' ? 'opencode-on-windows' : undefined)
          if (source === 'home') {
            assert.equal(await page.locator('a[href$="?source=home_hero"]').count(), 1)
            assert.equal(await page.locator('h1').count(), 1, 'Demo keeps the homepage heading unique')
            assert.equal(await page.locator('#download a[href$="?source=home_download_section"]').count(), 8)
            assert.equal(await page.locator('#download a[href$="?source=home_archive"]').count(), 4)
          }
          const link = cta.getByRole('link', { name: 'Download for Windows', exact: true })
          await link.waitFor()
          assert.equal(new URL(await link.getAttribute('href')).searchParams.get('source'), `${source}_${position}`)
          const downloaded = page.waitForEvent('download')
          await link.click()
          await downloaded
          const event = await page.evaluate(() => window.guideEvents.filter(e => e.name.startsWith('download_app_')).at(-1))
          assert.equal(event.name, `download_app_${source}_windows_x64`)
          assert.equal(event.data.source, source)
          assert.equal(event.data.position, position)
          assert.equal(event.data.guide, source === 'guide' ? 'opencode-on-windows' : undefined)
          assert.equal(notifications.at(-1).data.position, position)
        } else {
          await cta.getByRole('textbox', { name: 'Email address' }).fill('preview@example.com')
          emailReply = { status: 200, body: { emailSent: true } }
          await cta.getByRole('button', { name: /Email me the download link/ }).click()
          await cta.getByText('Done, check your inbox', { exact: true }).waitFor()
          const event = await page.evaluate(() => window.guideEvents.filter(e => e.name === 'mobile_link_submit').at(-1))
          assert.equal(event.data.source, source)
          assert.equal(event.data.position, position)
          assert.equal(event.data.guide, source === 'guide' ? 'opencode-on-windows' : undefined)
          assert.ok(await page.locator('input[type=email]').evaluateAll(inputs => new Set(inputs.map(i => i.id)).size === inputs.length))
        }
        await context.close()
      }
    }
    {
      const { context, page } = await prepare(browser, windows, 1440, 'x86')
      // Only ARM gets this patch. Windows x64 and Mac Intel remain downloadable.
      const patch = {
        version: '2.3.2', releaseDate: '2026-07-27T12:00:00Z', formattedDownloads: { macArm: asset, macIntel: null }, downloads: { 'win32-arm64': asset },
      }
      await page.route('**/api/releases?*', route => route.fulfill({ json: { releases: [patch, ...releases] } }))
      await page.goto(base + '/en')
      for (const [arch, version] of [['arm64', '2.3.2'], ['x64', '2.3.0'], ['windows-arm64', '2.3.2'], ['windows-x64', '2.3.1']]) {
        const installer = page.locator(`#download a[href$="/${version}/${arch}?source=home_download_section"]`)
        await installer.waitFor({ state: 'attached' })
        assert.ok((await installer.innerText()).includes(`v${version}`))
      }
      const hero = page.locator('a[href$="/2.3.1/windows-x64?source=home_hero"]')
      await hero.waitFor({ state: 'attached' })
      await context.close()
    }
    {
      const { context, page } = await prepare(browser, windows, 1440, 'x86')
      await page.goto(base + '/es/beta')
      const current = page.locator('#download a[href$="?source=beta_download_section"]')
      await current.first().waitFor({ state: 'attached' })
      const chooser = await page.locator('#download').innerText()
      assert.match(chooser, /Versión 2\.3\.1/)
      assert.match(chooser, /Publicada el/)
      assert.match(chooser, /Acerca de este Mac/)
      assert.match(chooser, /Tipo de sistema/)
      assert.doesNotMatch(chooser, /Invalid Date|Released|bypass Gatekeeper/i)
      assert.equal(await current.count(), 8)
      assert.equal(await page.locator('#download a[href$="?source=beta_archive"]').count(), 4)
      assert.equal(await page.locator('a[href="#beta-what-is"]').count(), 0)
      await context.close()
    }
    for (const [route, text] of [
      ['/en/guides/how-to-use-pi-coding-agent', 'Use Pi in CodeAgentSwarm for macOS, Windows and Linux.'],
      ['/en/guides/how-to-use-devin-cli', 'Use Devin CLI in CodeAgentSwarm for macOS, Windows and Linux.'],
      ['/es/guias/opencode-en-windows', 'Prueba CodeAgentSwarm'],
    ]) {
      const { context, page } = await prepare(browser, iphone, 390)
      await page.goto(base + route)
      const footer = page.locator('[data-download-cta="guide:final"]')
      assert.ok((await footer.innerText()).includes(text))
      await context.close()
    }
    for (const locale of ['en', 'es']) await checkGuideExamples(browser, locale)
    assert.deepEqual(errors, [])
    const result = {
      ok: true, platforms, placements: ['home:feature_videos', 'guides_index:after_first_group', 'guide:final'],
      mobile: ['iPad desktop mode', 'menu', 'inline', 'validation', 'sending', 'success', 'reset', 'rate-limit', 'error', 'email-not-sent', 'Spanish', 'home reuse', 'contact at 320px'],
      emailRequests: emailRequests.length, screenshots: fs.readdirSync(output).filter(f => f.endsWith('.png')), errors,
    }
    fs.writeFileSync(path.join(output, 'result.json'), JSON.stringify(result, null, 2))
    console.log(JSON.stringify(result, null, 2))
  } finally { await browser.close() }
})().catch(error => { console.error(error); process.exitCode = 1 })
