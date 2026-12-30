import assert from 'node:assert/strict'
import { checkHomeGuides } from './home-guide-checks.mjs'

// Sample fresh HTML responses only. No JS, media, tracking or form submissions.
const origin = new URL(process.env.GUIDE_TEST_URL || 'http://127.0.0.1:3016')
assert.ok(['localhost', '127.0.0.1'].includes(origin.hostname) && origin.protocol === 'http:')

for (const locale of ['es', 'en']) {
  const versions = new Set()
  for (let attempt = 0; attempt < 24 && versions.size < 2; attempt++) {
    const url = new URL('/' + locale + '?utm_source=localcheck', origin)
    const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(15000) })
    assert.equal(response.status, 200)
    assert.equal(response.headers.get('set-cookie'), null)
    assert.match(response.headers.get('cache-control') ?? '', /no-store/)
    const html = await response.text()
    checkHomeGuides(html, locale)
    const variants = [...html.matchAll(/data-home-hero="(classic|swarm)"/g)]
    assert.equal(variants.length, 1, 'Only the assigned variant should be in the DOM')
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1)
    assert.equal((html.match(/<main(?:\s|>)/g) || []).length, 1)
    assert.ok(html.includes('rel="canonical" href="https://www.codeagentswarm.com/' + locale + '"'))
    assert.equal(html.includes('id="swarm-title"'), variants[0][1] === 'swarm')
    assert.doesNotMatch(html, /<video[^>]+src="[^"]*core-horizon-/)
    versions.add(variants[0][1])
  }
  assert.deepEqual(versions, new Set(['classic', 'swarm']))
  console.log('Both server-rendered versions with unchanged URL and no shared cache:', locale)
}
