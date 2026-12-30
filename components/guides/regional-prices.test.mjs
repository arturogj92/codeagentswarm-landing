import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { stripTypeScriptTypes } from 'node:module'
import { regionalPrices } from '../../scripts/antigravity-prices.mjs'

const src = await readFile(new URL('./regional-prices.ts', import.meta.url), 'utf8')
const { comparePrices, priceText } = await import('data:text/javascript,' + encodeURIComponent(stripTypeScriptTypes(src)))
const catalog = JSON.parse(await readFile(new URL('../../content/antigravity-prices.json', import.meta.url), 'utf8'))
const byCountry = new Map(catalog.rows.map(row => [row.code, row]))

test('each territory has two usable local rates with no duplicate options or conversion', () => {
  assert.equal(byCountry.size, catalog.rows.length)
  assert.ok(catalog.date.match(/^\d{4}-\d{2}-\d{2}$/))
  assert.equal(regionalPrices({ countries: Object.fromEntries(byCountry) }).length, byCountry.size)
  for (const row of byCountry.values()) {
    assert.ok(row.es && row.en)
    for (const months of [1, 3, 6, 12]) {
      const total = comparePrices(row, months)
      for (const key of ['pro', 'ultra']) assert.equal(Math.round(total[key] * 100), Math.round(row[key] * 100) * months)
      assert.equal(Math.round(total.difference * 100), Math.round(total.ultra * 100) - Math.round(total.pro * 100))
    }
  }
})

test('fixed monthly prices, rounded in hundredths and displayed in language order', () => {
  const pro = 21.99
  const ultra = 99.99
  assert.deepEqual(comparePrices({ pro, ultra }, 12), { pro: 263.88, ultra: 1199.88, difference: 936 })
  assert.equal(priceText(1199.88, 'EUR', true), '1.199,88 EUR')
  assert.equal(priceText(1950, 'INR', false), '1,950 INR')
  assert.equal(priceText(29885.05, 'ARS', true), '29.885,05 ARS')
  assert.equal(priceText(359.9, 'PEN', true), '359,90 PEN')
})

test('unexpected vendor data never overwrites the published snapshot', () => {
  assert.throws(() => regionalPrices({ countries: {} }), /Missing/)
  const countries = Object.fromEntries(byCountry)
  for (const patch of [{ pro: '19.99' }, { pro: 1.001 }, { currency: 'invalid' }, { ultra: null }, { ultra: -1 }, { ultra: 1 }]) {
    assert.throws(() => regionalPrices({ countries: { ...countries, US: { ...countries.US, ...patch } } }))
  }
})
