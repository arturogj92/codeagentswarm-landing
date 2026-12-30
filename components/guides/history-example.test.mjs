import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { stripTypeScriptTypes } from 'node:module'

const src = await readFile(new URL('./history-example.ts', import.meta.url), 'utf8')
const { findExampleMatch, exampleSessions, filterSessions } =
  await import('data:text/javascript,' + encodeURIComponent(stripTypeScriptTypes(src)))

for (const locale of ['en', 'es']) {
  test(locale + ' identifies the shipping test separately from the fix and docs', () => {
    const rows = exampleSessions(locale)
    const find = (query, project = '', agent = '', whole = false) =>
      filterSessions(rows, { query, project, agent, whole }).map(r => r.folder)
    assert.equal(rows.length, 5)
    assert.deepEqual(find('shipping.cjs'), ['tutorial', 'shipping-tests', 'shipping-fix'])
    assert.deepEqual(find('Shipping.CJS', 'shop'), ['shipping-tests', 'shipping-fix'])
    assert.deepEqual(find(' 490   shipping.cjs ', 'shop'), ['shipping-tests'])
    assert.deepEqual(find('shipping.cjs', 'shop', 'Claude Code'), ['shipping-fix'])
    assert.deepEqual(find('shipping.cjs', 'docs', 'Codex'), [])
    assert.deepEqual(find('EADDRINUSE'), ['local-api'])
    assert.deepEqual(find('3000'), [])
    assert.deepEqual(find(locale === 'es' ? 'copia' : 'old copy', 'docs', 'OpenCode 1'), [])
    assert.deepEqual(find('shipping.cjs', 'docs', 'OpenCode 1'), ['tutorial'])
    assert.deepEqual(find('490'), ['shipping-tests'])
    assert.deepEqual(find('ship', '', '', true), [])
    assert.deepEqual(find('   '), rows.map(s => s.folder))
    assert.deepEqual(find('<script>'), [])
  })
}

test('match offsets refer to the displayed text including punctuation and accents', () => {
  const match = (text, query, whole = false) => {
    const range = findExampleMatch(text, query, whole)
    return range && text.slice(range.start, range.end)
  }
  assert.equal(match('Guía de envío', 'ENVIO'), 'envío')
  assert.equal(match('Prueba \x60error\x60 en código', 'codigo'), 'código')
  assert.equal(match('reenvío y envío.', 'envio', true), 'envío')
  assert.equal(match('a_b b7 5b', 'b', true), null)
  assert.equal(match('Actual tax.cjs', '[a-z]'), null)
  assert.equal(match('One shipping.cjs file', 'shipping.cjs file'), 'shipping.cjs file')
  assert.equal(match('One shipping.cjs file', 'file one'), 'file')
  assert.equal(match('test file', '   '), null)
  assert.equal(match('test file', '\x60'), null)
})

test('words must match in a single title or message and cannot cross a session boundary', () => {
  const rows = [{ title: 'server', message: 'EADDRINUSE', agent: 'Codex', project: 'shop' }]
  const filter = query => filterSessions(rows, { query, project: '', agent: '', whole: false })
  assert.equal(filter('server EADDRINUSE').length, 0)
  assert.equal(filter('SERVER').length, 1)
  assert.equal(filter('server')[0].titleMatch.start, 0)
  assert.equal(filter('EADDRINUSE')[0].messageMatch.start, 0)
  assert.equal(filter('Codex').length, 0)
})
