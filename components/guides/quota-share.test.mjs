import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { stripTypeScriptTypes } from 'node:module'

const src = await readFile(new URL('./quota-share.ts', import.meta.url), 'utf8')
const { dailyShare } = await import('data:text/javascript,' + encodeURIComponent(stripTypeScriptTypes(src)))

test('the first reading is in percentage points of the whole week', () => {
  assert.equal(dailyShare(60, 4, 10), 12.5)
  assert.equal(dailyShare(52, 3, 10), 14)
  assert.equal(dailyShare(100, 7, 0), 14.3)
  assert.equal(dailyShare(25, 1.5, 0), 16.7)
  assert.equal(dailyShare(11, 5, 10), 0.2) // estimate before desktop enforcement
})

test('there is no daily share inside the reserve, even on the last day', () => {
  assert.equal(dailyShare(0, 7, 0), 0)
  assert.equal(dailyShare(10, 4, 10), 0)
  assert.equal(dailyShare(8, 0.1, 10), 0)
  assert.equal(dailyShare(20, 1, 10), 10)
  assert.equal(dailyShare(20, 0.5, 10), 10)
})

test('each slider combination stays inside the pool and a larger reserve never increases the share', () => {
  for (let remaining = 0; remaining <= 100; remaining++) {
    for (let tenths = 1; tenths <= 70; tenths++) {
      let previous = remaining
      for (let reserve = 0; reserve <= 50; reserve += 10) {
        const share = dailyShare(remaining, tenths / 10, reserve)
        assert.ok(share >= 0 && share <= Math.max(0, remaining - reserve))
        assert.ok(share <= previous)
        previous = share
      }
    }
  }
})
