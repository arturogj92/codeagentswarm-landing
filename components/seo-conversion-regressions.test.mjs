import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { stripTypeScriptTypes } from 'node:module'
import test from 'node:test'

const guideTypesSource = await readFile(new URL('../content/guides/types.ts', import.meta.url), 'utf8')
const guideTypesUrl = `data:text/javascript,${encodeURIComponent(stripTypeScriptTypes(guideTypesSource, { mode: 'transform' }))}`
const { pickRelatedGuideMeta } = await import(guideTypesUrl)

const guide = (slug, ctaAgent = 'codex') => ({
  meta: { slug, ctaAgent, locale: 'en', title: `Title ${slug}`, intro: `Intro ${slug}` },
  sections: [],
})

test('related-guide selection stays on topic and returns metadata only', () => {
  const current = guide('b')
  const result = pickRelatedGuideMeta([current, guide('c'), guide('a'), guide('other', 'opencode')], current)

  assert.deepEqual(result, { slug: 'a', title: 'Title a', intro: 'Intro a' })
  assert.equal(pickRelatedGuideMeta([current, guide('other', 'opencode')], current), null)
})

test('editorial next steps can cross agent groups but never languages or self-link', () => {
  const current = guide('a')
  const target = guide('next', 'multi')
  const fallback = guide('b')
  const spanish = { ...target, meta: { ...target.meta, locale: 'es' } }
  current.meta.relatedSlug = 'next'

  assert.equal(pickRelatedGuideMeta([current, fallback, spanish, target], current).slug, 'next')
  assert.equal(pickRelatedGuideMeta([current, fallback, spanish], current).slug, 'b')
  current.meta.relatedSlug = 'a'
  assert.equal(pickRelatedGuideMeta([current, fallback], current).slug, 'b')
  current.meta.relatedSlug = 'missing'
  assert.equal(pickRelatedGuideMeta([current, fallback], current).slug, 'b')
  assert.equal(pickRelatedGuideMeta([current, spanish], current), null)
})

test('guide pages do not import the full content registry into the client bundle', async () => {
  const source = await readFile(new URL('./guides/GuideLayout.tsx', import.meta.url), 'utf8')
  assert.doesNotMatch(source, /from ['"]@\/content\/guides['"]/)
})

// Since Dec 2026 the guide's own pitch lives in the product block, the CTA that
// earns most guide clicks; the inline CTA falls back to the agent copy so the
// page never repeats the same sentence.
test('the guide product block carries each guide-specific conversion message once', async () => {
  const layout = await readFile(new URL('./guides/GuideLayout.tsx', import.meta.url), 'utf8')
  const inline = await readFile(new URL('./guides/GuideInlineCTA.tsx', import.meta.url), 'utf8')
  const product = await readFile(new URL('./guides/GuideProductBlock.tsx', import.meta.url), 'utf8')

  assert.match(layout, /<GuideProductBlock[\s\S]*?ctaText=\{meta\.ctaText\}/)
  assert.doesNotMatch(layout.match(/<GuideInlineCTA[\s\S]*?\/>/)?.[0] ?? '', /ctaText/)
  assert.match(layout, /sections\.length >= 2/)
  assert.equal(layout.match(/meta\.ctaText/g)?.length, 1)
  assert.match(product, /ctaText\?: string/)
  assert.match(product, /\{ctaText \?\? \(compact/)
  assert.match(inline, /t\(`context\.\$\{CTA_AGENT_MESSAGE_KEY\[ctaAgent\]\}`\)/)
})

test('beta conversion links point to the real download section', async () => {
  for (const file of ['./BetaHeroSection.tsx', './BetaPricingSection.tsx']) {
    const source = await readFile(new URL(file, import.meta.url), 'utf8')
    assert.match(source, /href="#download"/)
    assert.doesNotMatch(source, /beta-signup-form/)
  }
})

test('the home validates the free beta instead of selling future plans', async () => {
  const home = await readFile(new URL('../app/[locale]/HomeContent.tsx', import.meta.url), 'utf8')
  const betaAccess = await readFile(new URL('./BetaPricingSection.tsx', import.meta.url), 'utf8')

  assert.match(home, /<BetaPricingSection sectionId="pricing" \/>/)
  assert.doesNotMatch(home, /<PricingSection \/>/)
  assert.match(betaAccess, /track\('beta_pricing_cta_click', \{ section: sectionId \}\)/)
  assert.doesNotMatch(betaAccess, /€6\.99\/mo/)
  assert.match(betaAccess, /min-\[1081px\]:grid-cols/)
  assert.match(betaAccess, /md:grid-cols-2/)
  assert.equal(betaAccess.match(/label: tProposal/g)?.length, 2)
  assert.doesNotMatch(betaAccess, /badges\.|boost|glow|gradient/i)
})

test('shared navigation sends content-page section links to the localized home', async () => {
  const header = await readFile(new URL('./Header.tsx', import.meta.url), 'utf8')
  const footer = await readFile(new URL('./Footer.tsx', import.meta.url), 'utf8')

  assert.match(header, /homeSectionHref/)
  // Both desktop and mobile links must allow the browser to follow localized URLs.
  assert.equal((header.match(/href=\{link\.href\}/g) ?? []).length, 2)
  assert.doesNotMatch(header, /\.preventDefault\(/)
  assert.match(footer, /homeSectionHref/)
})

test('waitlist success is recorded only after an accepted response', async () => {
  const source = await readFile(new URL('./CTASection.tsx', import.meta.url), 'utf8')
  assert.equal(source.match(/setSubmitted\(true\)/g)?.length, 1)
  assert.ok(source.indexOf("window.umami?.track('fomo_email_submit'") > source.indexOf('if (response.ok'))
  assert.match(source, /setFailed\(true\)/)
  assert.match(source, /fomo_email_error/)
})

test('real-user web vitals are sent through the existing Umami tracker', async () => {
  const component = await readFile(new URL('./WebVitals.tsx', import.meta.url), 'utf8')
  const layout = await readFile(new URL('../app/[locale]/layout.tsx', import.meta.url), 'utf8')

  assert.match(component, /useReportWebVitals/)
  assert.match(component, /track\('web_vital'/)
  assert.match(component, /metric\.rating/)
  assert.match(layout, /<WebVitals \/>/)
})

test('the most reused large guide images use responsive Next image output', async () => {
  const source = await readFile(new URL('./guides/ContentRenderer.tsx', import.meta.url), 'utf8')

  for (const image of [
    'resume-conversation.png',
    'task-board-kanban.png',
    'codex-agent-swarm.png',
    'multi-terminal.png',
    'multi-cli-agent-selector.png',
    'antigravity-agent-swarm.png',
    'multi-cli-three-agents.png',
    'opencode-agent-swarm.png',
  ]) {
    assert.match(source, new RegExp(image.replace('.', '\\.')))
  }
  assert.match(source, /<Image[\s\S]*sizes=\{sizes\}/)
})

test('guide and homepage videos avoid downloading obsolete media eagerly', async () => {
  const content = await readFile(new URL('./guides/ContentRenderer.tsx', import.meta.url), 'utf8')
  const hero = await readFile(new URL('./HeroSection.tsx', import.meta.url), 'utf8')

  assert.doesNotMatch(content, /case 'video':[\s\S]*?autoPlay[\s\S]*?case 'callout':/)
  assert.match(content, /case 'video':[\s\S]*?preload="metadata"[\s\S]*?case 'callout':/)
  assert.match(hero, /cdnVideo\(locale === 'es' \? 'promo-es\.mp4' : 'promo-en\.mp4'\)/)
  assert.match(hero, /preload="metadata"/)
  assert.match(hero, /isPlaying=\{isPlaying && inView\}/)
  assert.doesNotMatch(hero, /cdnVideo\('(?:guide-)?terminals\.mp4'\)/)
})

test('guide prerenders include both segments without depending on a parent locale', async () => {
  for (const [locale, route] of [['en', 'guides'], ['es', 'guias']]) {
    const source = await readFile(new URL(`../app/[locale]/${route}/[slug]/page.tsx`, import.meta.url), 'utf8')
    const body = source.match(/export function generateStaticParams\(\) \{([\s\S]*?)\n\}/)?.[1]
    assert.ok(body, 'missing static generator')
    const result = new Function('getGuideSlugs', body)((requestedLocale) => {
      assert.equal(requestedLocale, locale)
      return ['example-guide']
    })
    assert.deepEqual(result, [{ locale, slug: 'example-guide' }])
  }
})

test('about and comparison pages expose current authorship and Mobile Connect facts', async () => {
  const about = await readFile(new URL('../app/[locale]/about/page.tsx', import.meta.url), 'utf8')
  const footer = await readFile(new URL('./Footer.tsx', import.meta.url), 'utf8')
  const guideLayout = await readFile(new URL('./guides/GuideLayout.tsx', import.meta.url), 'utf8')
  const sitemap = await readFile(new URL('../app/sitemap.ts', import.meta.url), 'utf8')
  const comparisons = [
    '../content/guides/en/best-tools-to-run-multiple-ai-coding-agents.ts',
    '../content/guides/en/claude-squad-vs-codeagentswarm.ts',
    '../content/guides/en/conductor-vs-codeagentswarm.ts',
    '../content/guides/en/nimbalyst-vs-codeagentswarm.ts',
    '../content/guides/en/paseo-vs-codeagentswarm.ts',
    '../content/guides/en/superset-vs-codeagentswarm.ts',
    '../content/guides/en/t3-code-vs-codeagentswarm.ts',
    '../content/guides/en/vibe-kanban-vs-codeagentswarm.ts',
    '../content/guides/es/mejores-herramientas-agentes-ia-en-paralelo.ts',
    '../content/guides/es/claude-squad-vs-codeagentswarm.ts',
    '../content/guides/es/conductor-vs-codeagentswarm.ts',
    '../content/guides/es/nimbalyst-vs-codeagentswarm.ts',
    '../content/guides/es/paseo-vs-codeagentswarm.ts',
    '../content/guides/es/superset-vs-codeagentswarm.ts',
    '../content/guides/es/t3-code-vs-codeagentswarm.ts',
    '../content/guides/es/vibe-kanban-vs-codeagentswarm.ts',
  ]

  assert.match(about, /'@type': 'AboutPage'/)
  assert.match(about, /name: 'Arturo García'/)
  assert.match(footer, /href: '\/about', internal: true/)
  assert.match(guideLayout, /href=\{`\/\$\{locale\}\/about`\}/)
  assert.match(sitemap, /\$\{locale\}\/about/)

  for (const file of comparisons) {
    const source = await readFile(new URL(file, import.meta.url), 'utf8')
    assert.match(source, /Mobile Connect/)
    const updatedAt = source.match(/updatedAt: '(\d{4}-\d{2}-\d{2})'/)?.[1]
    assert.ok(updatedAt >= '2026-12-29', file)
    assert.match(source, /apps\.apple\.com\/.+\/id6801180696/, file)
    assert.doesNotMatch(source, /iOS (?:is )?(?:in |en )?(?:private |closed |por invitaci[oó]n|beta by invitation)|iOS by invitation/i, file)
  }
})

test('volatile pricing, token and competitor facts retain review dates at least as recent as the baseline', async () => {
  const pricingFiles = [
    '../content/guides/en/antigravity-plans-and-pricing.ts',
    '../content/guides/en/cursor-cli-pricing.ts',
    '../content/guides/en/kimi-code-plans-and-pricing.ts',
    '../content/guides/en/opencode-plans-and-pricing.ts',
    '../content/guides/en/grok-build-pricing.ts',
    '../content/guides/en/claude-code-plans-and-pricing.ts',
    '../content/guides/en/codex-plans-and-pricing.ts',
    '../content/guides/es/precios-y-uso-cursor-cli.ts',
    '../content/guides/es/planes-y-precios-de-antigravity.ts',
    '../content/guides/es/planes-y-precios-de-kimi-code.ts',
    '../content/guides/es/planes-y-precios-de-opencode.ts',
    '../content/guides/es/precios-y-acceso-grok-build.ts',
    '../content/guides/es/planes-y-precios-de-claude-code.ts',
    '../content/guides/es/planes-y-precios-de-codex.ts',
  ]

  for (const file of pricingFiles) {
    const source = await readFile(new URL(file, import.meta.url), 'utf8')
    const updatedAt = source.match(/updatedAt: '(\d{4}-\d{2}-\d{2})'/)?.[1]
    assert.ok(updatedAt && updatedAt >= '2026-08-25', file + ' is missing a recent review date')
  }

  const llms = await readFile(new URL('../public/llms.txt', import.meta.url), 'utf8')
  const facts = JSON.parse(await readFile(new URL('../scripts/competitor-facts.json', import.meta.url), 'utf8'))

  assert.match(llms, /Available on every xAI plan, including Free/)
  assert.ok(facts.verified_at >= '2026-08-31', 'competitor facts review date went backwards')
})

async function loadGuide(locale, slug) {
  const source = await readFile(new URL(`../content/guides/${locale}/${slug}.ts`, import.meta.url), 'utf8')
  return (await import(`data:text/javascript,${encodeURIComponent(stripTypeScriptTypes(source))}`)).guide
}

test('Cursor and Grok install guides keep different channels and shells separate', async () => {
  const llms = await readFile(new URL('../public/llms.txt', import.meta.url), 'utf8')
  assert.match(llms, /grok agent stdio/)
  assert.match(llms, /cursor-agent acp/)
  assert.doesNotMatch(llms, /x\.ai\/cli\/install\./)
  for (const [slug, installer, platforms] of [
    ['cursor-agent-cli-acp-codeagentswarm', 'cursor.com/install', ['bash', 'powershell']],
    ['cursor-cli-on-windows', 'cursor.com/install', ['powershell']],
    ['cursor-cli-on-linux', 'cursor.com/install', ['bash']],
    ['how-to-use-grok-build', 'x.ai/cli/unified/install', ['bash', 'powershell']],
    ['grok-build-on-windows', 'x.ai/cli/unified/install', ['powershell']],
    ['grok-build-on-linux', 'x.ai/cli/unified/install', ['bash']],
  ]) {
    const en = await loadGuide('en', slug)
    const es = await loadGuide('es', en.meta.alternateSlug)
    const snippets = guide => guide.sections.flatMap(s => s.content.filter(b => b.type === 'code' && b.language !== 'text'))
    assert.deepEqual(snippets(en), snippets(es), slug)
    const installs = snippets(en).filter(b => b.code.includes('https://'))
    assert.deepEqual(installs.map(b => b.language), platforms, slug)
    for (const { code, language } of installs) {
      assert.ok(code.includes('https://' + installer), slug)
      if (language === 'powershell') {
        assert.match(code, /(?:\?win32=true|\.ps1)/)
        assert.doesNotMatch(code, /\| bash/)
      } else {
        assert.match(code, /\| bash$/)
        assert.doesNotMatch(code, /Invoke-Expression/)
      }
    }
    for (const page of [en, es]) {
      assert.doesNotMatch(JSON.stringify(page), /x\.ai\/cli\/install\./)
      assert.ok(snippets(page).some(b => b.code.includes('--version')), slug)
    }
  }
})

test('Codex guides give usable commands and link to existing bilingual destinations', async () => {
  for (const [en, es] of [
    ['codex-yolo-mode', 'modo-yolo-codex'],
    ['codex-gui', 'interfaz-grafica-codex'],
    ['codex-cli-conversation-history', 'historial-conversaciones-codex'],
    ['claude-code-history-complete-guide', 'guia-completa-historial-claude-code'],
  ]) {
    const english = await loadGuide('en', en)
    const spanish = await loadGuide('es', es)
    assert.equal(english.meta.alternateSlug, es)
    assert.equal(spanish.meta.alternateSlug, en)
    assert.deepEqual(english.sections.map(s => s.content.map(b => b.type)), spanish.sections.map(s => s.content.map(b => b.type)))
    for (const [locale, slug, page] of [['en', en, english], ['es', es, spanish]]) {
      assert.equal(page.meta.slug, slug)
      assert.ok(page.meta.ctaText && page.meta.ctaAgent)
      const serialized = JSON.stringify(page)
      for (const [, targetLocale, targetSlug] of serialized.matchAll(/href=\\"\/(en|es)\/(?:guides|guias)\/([^\\"#?]+)/g)) {
        const target = await loadGuide(targetLocale, targetSlug)
        assert.equal(target.meta.slug, targetSlug)
        assert.equal(targetLocale, locale, `cross-language link in ${slug}`)
      }
      if (en === 'codex-yolo-mode') {
        const commands = page.sections[0].content.filter(b => b.type === 'code').map(b => b.code)
        assert.ok(commands.some(c => c.includes('--sandbox workspace-write --ask-for-approval never')))
        assert.ok(serialized.includes('--dangerously-bypass-approvals-and-sandbox'))
        assert.ok(page.faq.some(f => f.question.includes('--yolo')))
      }
      if (en === 'codex-cli-conversation-history') {
        assert.ok(page.sections[0].content.some(b => b.code === 'codex resume'))
        assert.ok(serialized.includes('codex resume --all'))
      }
    }
  }
})

test('home and guide header CTAs start the detected installer, and videos come before the simulator', async () => {
  const hero = await readFile(new URL('./HeroSection.tsx', import.meta.url), 'utf8')
  const header = await readFile(new URL('./Header.tsx', import.meta.url), 'utf8')
  const guidesHeader = await readFile(new URL('./guides/GuidesHeader.tsx', import.meta.url), 'utf8')
  const page = await readFile(new URL('../app/[locale]/HomeContent.tsx', import.meta.url), 'utf8')

  assert.match(hero, /trackAppDownload\('home', download\.target, download\.version, \{ source: 'home', position: 'hero' \}\)/)
  assert.doesNotMatch(hero, /delay: 0\.5/)
  assert.match(header, /trackAppDownload\('home', download\.target, download\.version, \{ source: 'home', position: 'header' \}\)/)
  assert.match(guidesHeader, /const source = slug \? 'guide' : 'guides_index'/)
  assert.match(guidesHeader, /const attribution = \{ source, position: 'header'.*guide: slug/)
  assert.match(guidesHeader, /trackAppDownload\(source, download\.target, download\.version, attribution\)/)
  assert.ok(page.indexOf('<FeatureVideosSection />') < page.indexOf('<InteractiveDemoSection />'))
  assert.ok(page.indexOf('<HeroSection />') < page.indexOf('<FeatureVideosSection />'))
})
