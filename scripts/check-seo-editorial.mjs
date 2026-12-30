// Run after npm run build. Check the catalog and the actual rendered bilingual pages.
import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import { stripTypeScriptTypes } from 'node:module'

const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8')
const moduleUrl = source => 'data:text/javascript,' + encodeURIComponent(stripTypeScriptTypes(source))
const cdn = moduleUrl(await read('lib/cdn.ts'))
const { pickRelatedGuideMeta } = await import(moduleUrl(await read('content/guides/types.ts')))
const { filterGuides, guideDirectory } = await import(moduleUrl(await read('content/guides/directory.ts')))
const catalog = []
for (const locale of ['en', 'es']) {
  for (const file of await readdir(new URL(`../content/guides/${locale}/`, import.meta.url))) {
    if (!file.endsWith('.ts')) continue
    const source = (await read(`content/guides/${locale}/${file}`)).replace("'@/lib/cdn'", JSON.stringify(cdn))
    catalog.push((await import(moduleUrl(source))).default)
  }
}
const pathOf = meta => `/${meta.locale}/${meta.locale === 'es' ? 'guias' : 'guides'}/${meta.slug}`
const paths = new Map(catalog.map(g => [pathOf(g.meta), g]))
function checkGuideShell(html, path, alternate) {
  const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '')
  assert.equal((markup.match(/<main\b/g) ?? []).length, 1, path)
  // The unprefixed root uses browser preferences. A reader following a
  // guide's body link should keep the language of that article.
  assert.doesNotMatch(markup, /<a\b[^>]*\shref="(?:https:\/\/www\.codeagentswarm\.com)?\/(?:[?#][^"]*)?"/, path)
  const otherHome = path.startsWith('/en/') ? '/es' : '/en'
  assert.ok(!markup.includes('href="' + otherHome + '"'), 'Wrong homepage locale in ' + path)
  const header = markup.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)?.[1] ?? ''
  const links = [...header.matchAll(/<a\b[^>]*>/g)].map(m => m[0])
  const switcher = links.find(tag => tag.includes('href="' + alternate + '"'))
  assert.ok(switcher, path + ' needs a direct translated link to ' + alternate)
  assert.ok(switcher.toLowerCase().includes('hreflang="' + alternate.slice(1, 3) + '"'), path)
  assert.doesNotMatch(html, /\\"(?:interactiveDemo|beta|scheduled250|modeCompare|roadmap)\\":\{/, path + ' includes homepage translations')
  assert.doesNotMatch(markup, /\b(?:guides\.downloadCta|guides\.productBlock|localeSwitcher|cta\.mobileEmail)\.[\w.]+/, path + ' untranslated controls')
  const product = markup.match(/<aside\b[^>]*data-guide-product-block[^>]*>([\s\S]*?)<\/aside>/)?.[1]
  if (product) {
    const video = product.match(/<video\b[^>]*>/)?.[0]
    if (video) {
      assert.match(video, /poster="[^"]+"/, path)
      assert.match(video, /preload="none"/, path)
      assert.match(video, /\bcontrols\b/, path)
      assert.doesNotMatch(video, /autoplay/i, path)
    }
    assert.doesNotMatch(product, /<dialog\b[^>]*>[\s\S]*?<(?:video|img)\b/, path + ' media in a closed dialog')
  }
}
for (const locale of ['en', 'es']) {
  for (const route of ['/about', '/beta', '/cookies', '/privacy', '/terms', '/survey', '/ios']) {
    const page = await read(`.next/server/app/${locale}${route}.html`)
    const markup = page.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '')
    assert.equal((markup.match(/<main\b/g) ?? []).length, 1, locale + route)
    assert.equal((markup.match(/<h1\b/g) ?? []).length, 1, locale + route)
    if (route !== '/beta' && route !== '/ios') {
      const header = markup.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)?.[1] ?? ''
      for (const id of ['feature-videos', 'pricing', 'faq', 'download']) {
        const href = `href="/${locale}#${id}"`
        assert.equal(header.split(href).length - 1, 2, locale + route + ' desktop and mobile ' + href)
      }
    }
    assert.doesNotMatch(markup, /\b(?:beta|survey|header|common|footer|localeSwitcher)\.[\w.]+/, locale + route)
  }
  const base = locale === 'en' ? '/en/guides' : '/es/guias'
  const guides = catalog.filter(guide => guide.meta.locale === locale)
  const cards = guideDirectory(guides)
  const html = await read(`.next/server/app${base}.html`)
  checkGuideShell(html, base, locale === 'en' ? '/es/guias' : '/en/guides')
  const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '')
  assert.equal((markup.match(/<h1\b/g) ?? []).length, 1, base)
  assert.ok(markup.includes('<details') && markup.includes('id="topics"'), 'Topic navigation without JS')
  const links = [...markup.matchAll(/<a\b[^>]* href="(\/[^"]+)"/g)].map(m => m[1])
  const sections = new Map([...markup.matchAll(/<section id="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)].map(m => [m[1], m[2]]))
  for (const card of cards) {
    const path = base + '/' + card.slug
    assert.deepEqual(Object.keys(card).sort(), ['highlightedWords', 'metaDescription', 'slug', 'title', 'topic'])
    assert.equal(links.filter(link => link === path).length, 1, path)
    assert.ok(markup.includes(`href="#${card.topic}"`), 'Missing topic link for ' + path)
    assert.ok(sections.get(card.topic)?.includes(`href="${path}"`), 'Misplaced guide ' + path)
  }
  const topic = slug => cards.find(card => card.slug === (locale === 'en' ? slug : paths.get('/en/guides/' + slug).meta.alternateSlug))?.topic
  for (const [slug, section] of [
    ['ai-cli-agent-swarm', 'shipping-lab'],
    ['claude-code-weekly-limit-daily-budget', 'quota-calculator'],
    ['claude-code-history', 'session-finder'],
    ['antigravity-plans-and-pricing', locale === 'es' ? 'precio-por-pais' : 'price-by-country'],
  ]) {
    const meta = paths.get('/en/guides/' + slug).meta
    const destination = base + '/' + (locale === 'en' ? meta.slug : meta.alternateSlug)
    assert.ok(links.includes(destination + '#' + section), 'Missing shortcut in ' + base)
    assert.ok(paths.get(destination).sections.some(s => s.id === section), destination + '#' + section)
  }
  assert.equal(filterGuides(cards, '   '), cards)
  assert.equal(filterGuides(cards, 'no_such_tool_1234').length, 0)
  const found = filterGuides(cards, '  WINDOWS  codex  ')
  assert.ok(found.some(g => g.slug === (locale === 'es' ? 'codex-cli-en-windows' : 'codex-cli-on-windows')))
  if (locale === 'es') {
    assert.ok(filterGuides(cards, 'limite CLAUDE').some(g => g.slug === 'limite-semanal-claude-code-presupuesto-diario'))
    assert.deepEqual(filterGuides(cards, 'limite'), filterGuides(cards, 'límite'))
  }
  for (const slug of ['ai-cli-agent-swarm', 'ai-coding-agent-coordinator', 'auto-kanban-ai-coding-agents']) {
    assert.equal(topic(slug), 'multi')
  }
  assert.equal(topic('best-tools-to-run-multiple-ai-coding-agents'), 'comparison')
  assert.equal(topic('schedule-claude-code'), 'scheduled')
  assert.equal(topic('claude-code-dashboard'), 'claude-code')
  assert.equal(topic('codex-gui'), 'codex')
}
const llms = await read('public/llms.txt')
const entries = /^- \[(.+)\]\(https:\/\/www\.codeagentswarm\.com(\/(?:en\/guides|es\/guias)\/[a-z0-9-]+)\)$/gm
const listed = new Set()
for (const [, title, path] of llms.matchAll(entries)) {
  assert.ok(!listed.has(path), `Duplicate guide in llms.txt: ${path}`)
  assert.equal(title, paths.get(path)?.meta.metaTitle, `Unknown guide or stale title in llms.txt: ${path}`)
  listed.add(path)
}
assert.deepEqual([...paths.keys()].filter(path => !listed.has(path)), [], 'Missing guide in llms.txt')
const site = 'https://www.codeagentswarm.com'
const sitemap = await read('.next/server/app/sitemap.xml.body')
const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1])
const published = new Set(sitemapUrls)
assert.equal(published.size, sitemapUrls.length, 'Duplicate URL in the sitemap')
const linkedFromArticle = new Set()
let editorialCount = 0
for (const guide of catalog) {
  const { meta } = guide
  const alternate = catalog.find(g => g.meta.locale !== meta.locale && g.meta.slug === meta.alternateSlug)
  assert.equal(alternate?.meta.alternateSlug, meta.slug)
  // Count rendered links, including the recommended next guide. Navigation
  // from the directory and language alternates alone do not help a reader here.
  const path = pathOf(meta)
  const html = await read(`.next/server/app${path}.html`)
  checkGuideShell(html, path, pathOf(alternate.meta))
  for (const [image] of html.matchAll(/<img\b[^>]*>/g)) {
    const src = image.match(/\ssrc="([^"]+)"/)?.[1]
    assert.ok(src && /\salt="/.test(image), path + ' image without a source or alt attribute')
    const url = new URL(src.replaceAll('&amp;', '&'), site)
    if ((url.searchParams.get('url') || url.pathname).startsWith('/images/guides/')) {
      assert.match(image, /\ssizes="[^"]+"/, path + ' missing responsive sizes')
      assert.match(image, /\ssrcset="[^"]+\s\d+w,/i, path + ' missing responsive sources')
    }
    for (const attribute of ['width', 'height']) {
      assert.match(image, new RegExp(' ' + attribute + '="[1-9][0-9]*"'), path + ' missing ' + attribute + ' for ' + src)
    }
  }
  const canonical = site + path
  assert.ok(published.has(canonical), 'Not in sitemap: ' + path)
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, path)
  assert.equal((html.match(/<link rel="canonical"/g) ?? []).length, 1, path)
  assert.ok(html.includes('rel="canonical" href="' + canonical + '"'), path)
  assert.doesNotMatch(html, /<meta name="(?:robots|googlebot)"[^>]*noindex/i, path)
  for (const lang of ['en', 'es', 'x-default']) {
    const target = meta.locale === (lang === 'es' ? 'es' : 'en') ? canonical : site + pathOf(alternate.meta)
    assert.ok(html.includes(`hrefLang="${lang}" href="${target}"`), path + ' hreflang ' + lang)
  }
  if (guide.sections.length > 1) {
    const menu = html.match(/<details id="guide-sections"[^>]*>([\s\S]*?)<\/details>/)?.[1]
    assert.ok(menu, path + ' missing mobile contents')
    for (const section of guide.sections) {
      assert.ok(menu.includes('href="#' + section.id + '"') && html.includes('id="' + section.id + '"'), path + '#' + section.id)
    }
  }
  for (const [, href] of html.matchAll(/<a\b[^>]*\shref="(\/[^"#?]+)/g)) {
    if (href !== pathOf(meta) && paths.get(href)?.meta.locale === meta.locale) linkedFromArticle.add(href)
  }
  if (meta.relatedSlug) {
    const related = catalog.find(g => g.meta.locale === meta.locale && g.meta.slug === meta.relatedSlug)
    assert.ok(related, `${meta.slug}: editorial destination exists`)
    assert.notEqual(related.meta.slug, meta.slug)
    assert.equal(pickRelatedGuideMeta(catalog, guide)?.slug, related.meta.slug)
    assert.equal(alternate.meta.relatedSlug, related.meta.alternateSlug, 'bilingual editorial intent')
    assert.ok(html.includes(`href="${pathOf(related.meta)}"`), `${meta.slug}: rendered next step`)
    editorialCount++
  }
  for (const [, href] of JSON.stringify(guide).matchAll(/href=\\?"([^"\\]+)\\?"/g)) {
    if (!/^\/(en\/guides|es\/guias)\//.test(href)) continue
    const [path, hash] = href.split('#')
    const target = paths.get(path)
    assert.ok(target, `${meta.slug}: broken link ${href}`)
    if (hash) {
      const ids = target.sections.flatMap(s => [s.id, ...s.content.filter(b => b.type === 'heading').map(b => b.id)])
      assert.ok(ids.includes(decodeURIComponent(hash)), `${meta.slug}: missing fragment ${href}`)
    }
  }
}
assert.deepEqual([...paths.keys()].filter(path => !linkedFromArticle.has(path)), [], 'Missing an incoming link from another guide')
assert.ok(editorialCount >= 130, 'Expected at least 65 bilingual editorial pairs')
// Check the section types in the pairs maintained together. Other translations
// can have a different structure and still share the same search intent.
const budgetGuides = new Set([
  'claude-code-weekly-limit-daily-budget', 'claude-code-plans-and-pricing', 'codex-plans-and-pricing',
])
const corrected = new Set([
  ...budgetGuides,
  'codex-agent-swarm', 'run-multiple-codex-sessions', 'run-multiple-antigravity-cli-sessions',
  'claude-code-yolo-mode-explained',
  'claude-code-agent-teams-vs-codeagentswarm', 'claude-code-agent-swarm',
  'ai-cli-agent-swarm', 'ai-coding-agent-coordinator', 'claude-code-dashboard',
  'claude-code-gui', 'codex-gui', 'git-worktrees-for-ai-coding-agents',
  'git-worktree-vs-branch-parallel-ai-agents', 'cursor-agent-cli-acp-codeagentswarm',
  'cursor-cli-on-windows', 'cursor-cli-on-linux', 'grok-build-vs-cursor',
  'how-to-use-grok-build', 'grok-build-on-windows', 'grok-build-on-linux',
  'opencode-on-windows', 'opencode-on-linux', 'opencode-agent-swarm',
  'run-multiple-opencode-sessions', 'opencode-conversation-history',
  'claude-code-history', 'claude-code-history-complete-guide',
  'codex-cli-conversation-history', 'antigravity-cli-conversation-history',
  'kimi-code-conversation-history', 'grok-build-conversation-history',
  'run-multiple-claude-chats', 'cursor-cli-conversation-history',
  'opencode-vs-cursor', 'opencode-yolo-mode',
  'antigravity-plans-and-pricing', 'antigravity-yolo-mode', 'antigravity-agent-swarm',
  'how-to-use-antigravity-cli', 'antigravity-cli-on-windows', 'antigravity-cli-on-mac', 'antigravity-cli-on-linux',
  't3-code-vs-codeagentswarm', 'paseo-vs-codeagentswarm', 'vibe-kanban-vs-codeagentswarm',
  'nimbalyst-vs-codeagentswarm', 'superset-vs-codeagentswarm', 'claude-squad-vs-codeagentswarm',
  'best-tools-to-run-multiple-ai-coding-agents',
])
const savedLinks = new Map([
  ['opencode-agent-swarm', 'compare-cost'], ['enjambre-de-agentes-opencode', 'comparar-coste'],
  ['run-multiple-opencode-sessions', 'terminal-windows-cons'], ['ejecutar-multiples-sesiones-opencode', 'ventanas-terminal-desventajas'],
  ['run-multiple-codex-sessions', 'compare-history'], ['ejecutar-multiples-sesiones-codex', 'comparar-historial'],
  ['codex-agent-swarm', 'compare-notifications'], ['enjambre-de-agentes-codex', 'comparar-notificaciones'],
  ['run-multiple-antigravity-cli-sessions', 'compare-mixing'], ['ejecutar-multiples-sesiones-antigravity-cli', 'compare-mixing'],
])
for (const guide of catalog.filter(g => corrected.has(g.meta.locale === 'en' ? g.meta.slug : g.meta.alternateSlug))) {
  const path = pathOf(guide.meta)
  const html = await read(`.next/server/app${path}.html`)
  const fragment = savedLinks.get(guide.meta.slug)
  if (fragment) assert.ok(html.includes(`id="${fragment}"`), `Missing saved link ${path}#${fragment}`)
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]))
  const alternate = catalog.find(g => g.meta.locale !== guide.meta.locale && g.meta.slug === guide.meta.alternateSlug)
  const structure = g => g.sections.map(section => section.content.map(item => item.type))
  assert.deepEqual(structure(guide), structure(alternate), `Bilingual section structure for ${path}`)
  assert.equal(schemas.find(s => s['@type'] === 'Article').dateModified, guide.meta.updatedAt)
  assert.deepEqual(schemas.find(s => s['@type'] === 'FAQPage').mainEntity.map(q => ({ question: q.name, answer: q.acceptedAnswer.text })), guide.faq)
  const englishSlug = guide.meta.locale === 'en' ? guide.meta.slug : guide.meta.alternateSlug
  const examples = guide.sections.flatMap(s => s.content.filter(b => b.type === 'code'))
  if (englishSlug === 'opencode-yolo-mode') {
    const config = examples.find(b => b.language === 'json')
    assert.ok(config, path)
    const { permissions } = JSON.parse(config.code)
    assert.deepEqual(permissions.map(rule => [rule.action, rule.resource, rule.effect]), [
      ['shell', '*', 'ask'],
      ['shell', 'git status --short --branch', 'allow'],
      ['shell', 'git push *', 'deny'],
    ])
  }
  if (englishSlug === 'opencode-vs-cursor') {
    const cost = guide.meta.locale === 'es' ? 'comparativa-precios' : 'comparison-pricing'
    assert.ok(html.includes('id="' + cost + '"'), 'Saved cost link for ' + path)
    assert.ok(html.includes('node --test shipping.test.cjs') && html.includes('#shipping-lab'))
  }
  if (englishSlug === 'run-multiple-claude-chats') {
    assert.deepEqual(examples.map(b => b.code), ['claude --worktree shipping-tests', 'claude --worktree shipping-fix', 'git worktree list'])
  }
  if (englishSlug === 'cursor-cli-conversation-history') {
    assert.ok(html.includes('agentCapabilities.loadSession: true') && html.includes('grok sessions search'))
    assert.ok(examples.every(b => !b.code.includes('cursor-agent update')), 'Diagnose before updating')
  }
  if (englishSlug === 'how-to-use-antigravity-cli' || englishSlug.startsWith('antigravity-cli-on-')) {
    const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '')
    for (const text of ['agy login --status', 'agy usage', 'Google AI Studio', 'Google AI Plus',
      '#quota-windows"', '#search-coverage"']) assert.ok(markup.includes(text), path + ' needs ' + text)
    assert.ok(examples.every(b => !b.code.includes('--dangerously-skip-permissions')), path)
    if (englishSlug === 'how-to-use-antigravity-cli') {
      assert.ok(markup.includes('agy install --help') && markup.includes('agy mcp list'), path)
      const check = markup.match(/<fieldset[^>]*data-agy-check[^>]*>([\s\S]*?)<\/fieldset>/)?.[1]
      assert.ok(check?.includes('type -a agy') && check.includes('.local/bin/agy'), path + ' needs a static path check')
      assert.equal((check.match(/aria-pressed=/g) ?? []).length, 3, path + ' needs all three systems')
    } else if (['antigravity-cli-on-linux', 'antigravity-cli-on-mac', 'antigravity-cli-on-windows'].includes(englishSlug)) {
      const command = englishSlug.endsWith('windows') ? 'Get-Command -Name agy' : 'type -a agy'
      assert.ok(examples.some(b => b.code.startsWith(command)), path + ' needs a check before changing PATH')
      assert.ok(markup.includes('#agy-path"'), path + ' needs a link to the diagnosis')
    }
  }
  if (englishSlug === 'antigravity-agent-swarm') {
    assert.ok(html.includes('/swarm board') && html.includes('/agents') && html.includes('shipping.test.cjs'))
  }
  if (englishSlug === 'antigravity-yolo-mode') {
    assert.ok(html.includes('agy --mode=accept-edits') && html.includes('/permissions'))
    assert.ok(examples.every(b => !b.code.includes('--dangerously-skip-permissions')))
  }
  if (englishSlug === 'antigravity-plans-and-pricing') {
    const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '')
    const prices = markup.match(/<fieldset[^>]*data-regional-prices[^>]*>([\s\S]*?)<\/fieldset>/)?.[1]
    const windows = markup.match(/<fieldset[^>]*data-quota-windows[^>]*>([\s\S]*?)<\/fieldset>/)?.[1]
    const catalog = JSON.parse(await read('content/antigravity-prices.json'))
    const es = guide.meta.locale === 'es'
    const { comparePrices, priceText } = await import(moduleUrl(await read('components/guides/regional-prices.ts')))
    const section = guide.sections.find(s => s.id === (es ? 'precio-por-pais' : 'price-by-country'))
    const regionCount = catalog.rows.length + (es ? ' regiones' : ' regions')
    assert.ok(guide.meta.metaDescription.includes(regionCount), path)
    assert.ok(section.content.some(block => block.text?.includes(regionCount)), path)
    // Keep the readable fallback table in sync after a regional price refresh.
    const listed = section.content.find(block => block.type === 'table').rows
    for (const [country, pro, ultra] of listed) {
      const rate = catalog.rows.find(item => item[guide.meta.locale] === country)
      assert.ok(rate, 'Unknown territory: ' + country)
      assert.deepEqual([pro, ultra], [rate.pro, rate.ultra].map(n => priceText(n, rate.currency, es)), country)
    }
    assert.ok(prices?.includes(catalog.date) && windows, path)
    const options = prices.match(/<select[^>]*>([\s\S]*?)<\/select>/)?.[1] ?? ''
    assert.equal((options.match(/<option\b/g) ?? []).length, catalog.rows.length, path)
    const row = catalog.rows.find(item => item.code === (es ? 'ES' : 'US'))
    const { difference } = comparePrices(row, 1)
    assert.ok(prices.includes(priceText(difference, row.currency, es)), 'Local monthly default: ' + path)
    for (const months of [1, 12]) {
      const amount = priceText(comparePrices(row, months).difference, row.currency, es).split(' ')[0]
      const local = es ? amount + ' €' : '$' + amount
      assert.ok(section.content.some(block => block.text?.includes(local)), 'Update the price example for ' + path)
    }
    assert.ok(windows.includes('44%') && windows.includes(es ? '4 puntos' : '4 percentage points'))
  }
  assert.doesNotMatch(JSON.stringify(guide), /Turbo(?: mode)? (?:auto-approves|aprueba solo|aprueba automáticamente)/i)
  if (englishSlug === 'claude-code-yolo-mode-explained') {
    assert.ok(html.includes('Block selected Git commands') && html.includes('bypassPermissions'))
    assert.doesNotMatch(html, /Block Dangerous Git|permissions-global-presets\.png/)
  }
  if (englishSlug === 'run-multiple-codex-sessions') {
    for (const command of ['codex --worktree', 'codex resume --all', 'codex agents', 'tui.notifications']) {
      assert.ok(html.includes(command), path + ' missing ' + command)
    }
  }
  if (englishSlug === 'run-multiple-antigravity-cli-sessions') {
    assert.ok(html.includes('agy agentview') && html.includes('1.6.0') && html.includes('1.5.29'))
  }
  if (englishSlug === 'claude-code-history') {
    const example = html.match(/<section id="session-finder"[^>]*>([\s\S]*?)<\/section>/)?.[1]
    assert.ok(example?.includes('data-history-example'), path + ' needs the history exercise')
    assert.equal((example.match(/<summary\b/g) ?? []).length, 3, path + ' initial matches without JS')
    for (const folder of ['shipping-tests', 'shipping-fix', 'tutorial']) assert.ok(example.includes(folder))
    assert.match(example, /<input[^>]*type="search"[^>]*value="shipping\.cjs"/)
    const coverage = html.match(/<section id="search-coverage"[^>]*>([\s\S]*?)<\/section>/)?.[1]
    assert.ok(coverage?.includes('2.6.0'))
    for (const name of ['Claude Code', 'Codex CLI', 'Pi', 'Devin CLI', 'Muse Code', 'Cline', 'GitHub Copilot CLI',
      'Antigravity CLI', 'OpenCode 1', 'Kimi Code', 'Grok Build', 'Cursor Agent']) {
      assert.ok(coverage.includes(name), 'Missing agent from history table: ' + name)
    }
  }
  if (['claude-code-history-complete-guide', 'codex-cli-conversation-history',
    'opencode-conversation-history', 'antigravity-cli-conversation-history'].includes(englishSlug)) {
    const demo = paths.get('/en/guides/claude-code-history').meta
    const slug = guide.meta.locale === 'en' ? demo.slug : demo.alternateSlug
    assert.ok(html.includes('href="' + pathOf({ locale: guide.meta.locale, slug }) + '#session-finder"'), path)
  }
  if (budgetGuides.has(englishSlug)) {
    const section = html.match(/<section id="quota-calculator"[^>]*>([\s\S]*?)<\/section>/)?.[1]
    assert.ok(section, path + ' needs a quota calculator')
    assert.equal((section.match(/type="range"/g) ?? []).length, 3, path)
    const results = [...section.matchAll(/<output[^>]*>([\s\S]*?)<\/output>/g)]
    const es = guide.meta.locale === 'es'
    assert.ok(results[0]?.[1].includes(es ? '12,5' : '12.5'), 'Initial allowance in ' + path)
    assert.ok(results[1]?.[1].includes(es ? '0,5' : '0.5'), 'Budget after another run in ' + path)
  }
  if (englishSlug === 'ai-cli-agent-swarm') {
    for (const [ref, result] of [['lab/tests', '2/3'], ['lab/fix', guide.meta.locale === 'es' ? 'Sin tests' : 'No tests'], ['main', '3/3']]) {
      const start = html.indexOf('data-snapshot="' + ref + '"')
      const end = html.indexOf('</table>', start)
      assert.ok(start > 0 && end > start && html.slice(start, end).includes(result), path + ' missing lab output for ' + ref)
    }
  }
  assert.doesNotMatch(JSON.stringify(guide), /agent teams are sub-?agents|agent teams.*sharing that session|Los agent teams.*son subagentes/i)
  assert.ok(html.includes('<details'), 'FAQs usable before hydration')
  assert.ok(html.includes(`href="#${guide.sections[0].id}"`), 'native contents navigation')
  if (guide.meta.slug.includes('claude-code') && guide.meta.slug.includes('vs-codeagentswarm')) {
    assert.ok(html.includes('CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS'))
  }
  if (guide.meta.ctaAgent === 'opencode') {
    const body = JSON.stringify(guide)
    assert.doesNotMatch(body, /npm install -g opencode-ai|opencode\.ai\/install\b/)
    if (/windows|linux/.test(guide.meta.slug)) {
      assert.ok(body.includes('npm install -g @opencode/cli'), path)
      const diagnostic = guide.sections.find(s => s.id === (guide.meta.locale === 'es' ? 'que-opencode' : 'which-opencode'))
      const commands = diagnostic.content.find(block => block.type === 'code').code
      assert.ok(commands.includes('npm ls -g --depth=0 @opencode/cli opencode-ai'), path)
      assert.ok(commands.includes('npm config get ignore-scripts'), path)
      assert.doesNotMatch(commands, /npm (?:config set|install|uninstall)|Set-ExecutionPolicy/i, path)
    }
    if (/multiple|multiples/.test(guide.meta.slug)) assert.ok(body.includes('git worktree add'))
    if (/swarm|enjambre/.test(guide.meta.slug)) assert.ok(body.includes('mode: subagent'))
    if (/history|historial/.test(guide.meta.slug)) {
      assert.ok(body.includes('opencode session list') && body.includes('--max-count 125'), path)
    }
  }
}
console.log(`${catalog.length} guides: directory, sitemap, llms.txt links and titles, reciprocal alternates, mobile navigation, internal links/fragments, ${editorialCount} editorial next steps, FAQ/schema parity and canonical URLs passed.`)
