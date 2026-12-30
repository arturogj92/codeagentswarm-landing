// Compare remaining percentages within ONE quota window. Never add amounts
// from different windows or treat a replenishment as negative consumption.
function hundredths(value: string) {
  const match = /^(\d{1,3})(?:[.,](\d{1,2}))?$/.exec(value.trim())
  if (!match) return null
  const n = Number(match[1]) * 100 + Number((match[2] ?? '').padEnd(2, '0'))
  return n <= 10000 ? n : null
}

export function quotaWindow(before: string, after: string, repeats: number) {
  const initial = hundredths(before)
  const current = hundredths(after)
  if (initial === null || current === null || !Number.isInteger(repeats) || repeats < 1 || repeats > 4) {
    return { state: 'invalid' } as const
  }
  if (current > initial) return { state: 'reset' } as const
  if (current === 0) return { state: 'empty' } as const
  if (current === initial) return { state: 'unchanged' } as const
  const cost = initial - current
  const difference = current - cost * repeats
  return {
    state: difference < 0 ? 'short' : difference === 0 ? 'exact' : 'remaining',
    spent: cost / 100,
    amount: Math.abs(difference) / 100,
    remaining: Math.max(0, difference) / 100,
    consumed: Math.min(current, cost * repeats) / 100,
  } as const
}
