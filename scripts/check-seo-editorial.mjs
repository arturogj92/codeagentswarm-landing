// Run after npm run build. Check the catalog and the actual rendered bilingual pages.
import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import { stripTypeScriptTypes } from 'node:module'

const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8')
const moduleUrl = source => 'data:text/javascript,' + encodeURIComponent(stripTypeScriptTypes(source))
const cdn = moduleUrl(await read('lib/cdn.ts'))
const { pickRelatedGuideMeta } = await import(moduleUrl(await read('content/guides/types.ts')))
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
const llms = await read('public/llms.txt')
const entries = /^- \[(.+)\]\(https:\/\/www\.codeagentswarm\.com(\/(?:en\/guides|es\/guias)\/[a-z0-9-]+)\)$/gm
const listed = new Set()
for (const [, title, path] of llms.matchAll(entries)) {
  assert.ok(!listed.has(path), `Duplicate guide in llms.txt: ${path}`)
  assert.equal(title, paths.get(path)?.meta.metaTitle, `Unknown guide or stale title in llms.txt: ${path}`)
  listed.add(path)
}
assert.deepEqual([...paths.keys()].filter(path => !listed.has(path)), [], 'Missing guide in llms.txt')
const linkedFromArticle = new Set()
let editorialCount = 0
for (const guide of catalog) {
  const { meta } = guide
  const alternate = catalog.find(g => g.meta.locale !== meta.locale && g.meta.slug === meta.alternateSlug)
  assert.equal(alternate?.meta.alternateSlug, meta.slug)
  // Count rendered links, including the recommended next guide. Navigation
  // from the directory and language alternates alone do not help a reader here.
  const html = await read(`.next/server/app${pathOf(meta)}.html`)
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
assert.ok(editorialCount >= 74, 'Expected at least 37 bilingual editorial pairs')
const corrected = [
  'claude-code-agent-teams-vs-codeagentswarm', 'agent-teams-de-claude-code-vs-codeagentswarm',
  'claude-code-agent-swarm', 'enjambre-de-agentes-claude-code',
  'ai-cli-agent-swarm', 'enjambre-de-agentes-cli-ia',
  'opencode-on-windows', 'opencode-en-windows',
  'opencode-on-linux', 'opencode-en-linux',
  'opencode-agent-swarm', 'enjambre-de-agentes-opencode',
  'run-multiple-opencode-sessions', 'ejecutar-multiples-sesiones-opencode',
  'opencode-conversation-history', 'historial-conversaciones-opencode',
  't3-code-vs-codeagentswarm',
  'paseo-vs-codeagentswarm', 'vibe-kanban-vs-codeagentswarm', 'nimbalyst-vs-codeagentswarm',
  'superset-vs-codeagentswarm', 'claude-squad-vs-codeagentswarm',
  'best-tools-to-run-multiple-ai-coding-agents', 'mejores-herramientas-agentes-ia-en-paralelo',
]
const savedLinks = new Map([
  ['opencode-agent-swarm', 'compare-cost'], ['enjambre-de-agentes-opencode', 'comparar-coste'],
  ['run-multiple-opencode-sessions', 'terminal-windows-cons'], ['ejecutar-multiples-sesiones-opencode', 'ventanas-terminal-desventajas'],
])
for (const guide of catalog.filter(g => corrected.includes(g.meta.slug))) {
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
  assert.ok(html.includes(`rel="canonical" href="https://www.codeagentswarm.com${path}"`))
  assert.doesNotMatch(JSON.stringify(guide), /agent teams are sub-?agents|agent teams.*sharing that session|Los agent teams.*son subagentes/i)
  assert.ok(html.includes('<details'), 'FAQs usable before hydration')
  assert.ok(html.includes(`href="#${guide.sections[0].id}"`), 'native contents navigation')
  if (guide.meta.slug.includes('claude-code') && guide.meta.slug.includes('vs-codeagentswarm')) {
    assert.ok(html.includes('CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS'))
  }
  if (guide.meta.ctaAgent === 'opencode') {
    const body = JSON.stringify(guide)
    assert.doesNotMatch(body, /npm install -g opencode-ai|opencode\.ai\/install\b/)
    if (/windows|linux/.test(guide.meta.slug)) assert.ok(body.includes('npm install -g @opencode/cli'))
    if (/multiple|multiples/.test(guide.meta.slug)) assert.ok(body.includes('git worktree add'))
    if (/swarm|enjambre/.test(guide.meta.slug)) assert.ok(body.includes('mode: subagent'))
    if (/history|historial/.test(guide.meta.slug)) assert.ok(body.includes('opencode session list'))
  }
}
console.log(`${catalog.length} guides: llms.txt links and titles, reciprocal alternates, internal links/fragments, ${editorialCount} editorial next steps, FAQ/schema parity and canonical URLs passed.`)
