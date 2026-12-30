import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { stripTypeScriptTypes } from 'node:module'

const src = await readFile(new URL('./quota-window.ts', import.meta.url), 'utf8')
const { quotaWindow } = await import('data:text/javascript,' + encodeURIComponent(stripTypeScriptTypes(src)))

test('the same two additional jobs can exceed one window while leaving the other open', () => {
  assert.deepEqual(quotaWindow('68', '44', 2), { state: 'short', spent: 24, amount: 4, remaining: 0, consumed: 44 })
  assert.deepEqual(quotaWindow('62', '56', 2), { state: 'remaining', spent: 6, amount: 44, remaining: 44, consumed: 12 })
  assert.equal(quotaWindow('68', '44', 1).remaining, 20)
})

test('handle exhaustion, a refresh or an unmeasurable sample without predicting more runs', () => {
  assert.deepEqual(quotaWindow('12', '0', 2), { state: 'empty' })
  assert.deepEqual(quotaWindow('0', '0', 4), { state: 'empty' })
  assert.deepEqual(quotaWindow('15.5', '98', 3), { state: 'reset' })
  assert.deepEqual(quotaWindow('56', '56', 2), { state: 'unchanged' })
})

test('accept a decimal comma or point and preserve exact percentage-point boundaries', () => {
  assert.deepEqual(quotaWindow('1,2', '0.90', 3), { state: 'exact', spent: 0.3, amount: 0, remaining: 0, consumed: 0.9 })
  assert.equal(quotaWindow('100.00', ' 99,99 ', 4).remaining, 99.95)
  assert.equal(quotaWindow('4.85', '1,17', 2).amount, 6.19)
})

test('reject incomplete, out-of-range or malformed values instead of treating blanks as zero', () => {
  for (const bad of ['', ' ', '-2', '100.1', '101', '1.999', '1,', '0x10', '1e2', 'NaN', '65%', 'five']) {
    assert.equal(quotaWindow(bad, '2', 1).state, 'invalid')
    assert.equal(quotaWindow('2', bad, 1).state, 'invalid')
  }
  for (const repeats of [0, -1, 2.5, 5, NaN, Infinity]) assert.equal(quotaWindow('2', '1', repeats).state, 'invalid')
})

test('for every whole-percent sample the colored segments stay within the current allowance', () => {
  for (let before = 1; before <= 100; before++) {
    for (let after = 1; after < before; after++) {
      for (let n = 1; n <= 4; n++) {
        const row = quotaWindow(String(before), String(after), n)
        assert.equal(row.consumed + row.remaining, after)
        assert.equal(row.spent, before - after)
        assert.equal(row.remaining, Math.max(0, after - n * (before - after)))
      }
    }
  }
})
