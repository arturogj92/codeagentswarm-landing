type Rates = { pro: number; ultra: number }

// The published snapshot has at most two decimals. Multiply and subtract
// in hundredths of the listed currency, even when it uses whole units.
export function comparePrices({ pro, ultra }: Rates, months: number) {
  const lower = Math.round(pro * 100) * months
  const higher = Math.round(ultra * 100) * months
  return { pro: lower / 100, ultra: higher / 100, difference: (higher - lower) / 100 }
}

export function priceText(value: number, currency: string, es: boolean) {
  const [whole, fraction] = value.toFixed(2).split('.')
  const digits = whole.replace(/\B(?=(\d{3})+(?!\d))/g, es ? '.' : ',')
  const decimals = fraction === '00' ? '' : (es ? ',' : '.') + fraction
  return digits + decimals + ' ' + currency
}
