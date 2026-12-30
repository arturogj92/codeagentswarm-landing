// Manual editorial check. No network request from a visitor or a site build.
// Review the diff against the plan tables and both local-language summaries.
import assert from 'node:assert/strict'
import { readFile, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

const target = new URL('../content/antigravity-prices.json', import.meta.url)
const source = 'https://antigravity.google/data/g1-pricing.json'
const page = 'https://antigravity.google/pricing/'

export function regionalPrices(data) {
  const regions = Object.keys(data.countries).sort()
  for (const required of ['US', 'ES', 'MX', 'GB', 'IN']) assert.ok(regions.includes(required), 'Missing ' + required)
  const names = ['en', 'es'].map(locale => new Intl.DisplayNames(locale, { type: 'region' }))
  return regions.map(code => {
    const { currency, pro, ultra } = data.countries[code]
    assert.match(code, /^[A-Z]{2}$/)
    assert.match(currency, /^[A-Z]{3}$/)
    for (const value of [pro, ultra]) {
      assert.ok(Number.isFinite(value) && value > 0 && value === Number(value.toFixed(2)), 'Unexpected price for ' + code)
    }
    assert.ok(ultra > pro, 'Verify the two paid plans for ' + code)
    const [en, es] = names.map(format => format.of(code))
    assert.ok(en && es && en !== code && es !== code)
    return { code, currency, pro, ultra, en, es }
  })
}

async function main() {
  const response = await fetch(source, { signal: AbortSignal.timeout(15000), redirect: 'error' })
  assert.ok(response.ok, 'Pricing data unavailable: HTTP ' + response.status)
  const rows = regionalPrices(await response.json())
  const existing = await readFile(target, 'utf8').then(JSON.parse).catch(err => {
    if (err.code === 'ENOENT') return { rows: [] }
    throw err
  })
  const before = new Map(existing.rows.map(row => [row.code, row]))
  const changed = rows.filter(row => JSON.stringify(before.get(row.code)) !== JSON.stringify(row))
  const removed = existing.rows.filter(row => !rows.some(next => next.code === row.code))
  console.log(rows.length, 'regions,', changed.length, 'changed or new,', removed.length, 'removed')
  if (!(changed.length || removed.length)) return
  if (process.argv[2] !== '--write') {
    console.table(changed)
    console.table(removed)
    process.exitCode = 1
    return
  }
  assert.ok(rows.length >= existing.rows.length * 0.9, 'Check for an incomplete catalog before replacing prices')
  const date = new Date().toISOString().slice(0, 10)
  const metadata = JSON.stringify({ page, source, date }, null, 2).slice(0, -2)
  const lines = rows.map(row => '    ' + JSON.stringify(row)).join(',\n')
  await writeFile(target, metadata + ',\n  "rows": [\n' + lines + '\n  ]\n}\n')
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main()
