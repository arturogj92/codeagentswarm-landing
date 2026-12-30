import assert from 'node:assert/strict'

// Both pre-rendered home pages and the server-side split must work without JS.
export function checkHomeGuides(html, locale) {
  const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '')
  const faq = markup.match(/<section id="faq"[^>]*>([\s\S]*?)<\/section>/)?.[1]
  const featured = markup.match(/<section id="guided-examples"[^>]*>([\s\S]*?)<\/section>/)?.[1]
  assert.ok(faq && featured, 'FAQ and examples in the initial homepage HTML')
  assert.doesNotMatch(faq + featured, /opacity:0\b/, locale + ' invisible until hydration')
  const entries = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(m => JSON.parse(m[1])).find(s => s['@type'] === 'FAQPage')?.mainEntity
  assert.ok(entries?.length, 'Expected FAQ entries in the homepage schema')
  assert.equal((faq.match(/<summary\b/g) ?? []).length, entries.length, 'Expandable FAQ before JS')
  const root = locale === 'es' ? '/es/guias/' : '/en/guides/'
  const shortcuts = [...featured.matchAll(/<a\b[^>]* href="([^"]+)"/g)].map(m => m[1])
  for (const id of ['shipping-lab', 'quota-calculator', 'session-finder', locale === 'es' ? 'precio-por-pais' : 'price-by-country']) {
    assert.ok(shortcuts.some(url => url.startsWith(root) && url.endsWith('#' + id)), 'Missing shortcut in ' + locale + ' for ' + id)
  }
}
