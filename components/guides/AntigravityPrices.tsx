import { useEffect, useState } from 'react'
import { useLocale } from 'next-intl'
import { MapPin } from 'lucide-react'
import data from '../../content/antigravity-prices.json'
import { comparePrices, priceText } from './regional-prices'

// Use the same names and order in server HTML and in the browser, independent
// of the user's location, system language or installed ICU version.
const ordered = (locale: 'es' | 'en') => {
  const sortKey = (name: string) => name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  return data.rows.map(row => ({ ...row, key: sortKey(row[locale]) }))
    .sort((a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0)
}
const choices = { en: ordered('en'), es: ordered('es') }

export default function AntigravityPrices() {
  const es = useLocale() === 'es'
  const language = es ? 'es' : 'en'
  const [country, setCountry] = useState(es ? 'ES' : 'US')
  const [months, setMonths] = useState(1)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])

  const countries = choices[language]
  const row = countries.find(item => item.code === country) ?? countries[0]
  const totals = comparePrices(row, months)
  const money = (value: number) => priceText(value, row.currency, es)
  const controls = 'mt-1 min-h-11 w-full min-w-0 cursor-pointer rounded-lg border border-white/20 bg-neutral-900 px-2 text-base text-white'
  const period = months === 1 ? (es ? '1 mes' : '1 month') : months + (es ? ' meses' : ' months')

  return (
    <fieldset disabled={!ready} data-regional-prices="" className="min-w-0 rounded-xl border border-white/15 bg-neutral-950 p-4 text-sm text-white [color-scheme:dark] sm:p-6">
      <legend className="px-2 text-base font-semibold">
        <MapPin className="mr-2 inline h-4 w-4 text-neon-cyan" aria-hidden="true" />
        {es ? 'De Pro a Ultra' : 'From Pro to Ultra'}
      </legend>
      <div className="grid gap-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <label className="min-w-0">{es ? 'País o territorio' : 'Country or territory'}
          <select className={controls} value={country} onChange={event => setCountry(event.currentTarget.value)}>
            {countries.map(item => <option key={item.code} value={item.code}>{item[language]}</option>)}
          </select>
        </label>
        <label className="min-w-0">{es ? 'Meses' : 'Months'}
          <select className={controls} value={months} onChange={event => setMonths(Number(event.currentTarget.value))}>
            {[1, 3, 6, 12].map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </label>
      </div>
      <output className="mt-4 block space-y-2 tabular-nums" aria-live="polite">
        <span className="block text-white/75">{row[language]} · {period}</span>
        <span className="flex flex-wrap justify-between gap-x-3">
          <span>Google AI Pro</span><strong>{money(totals.pro)}</strong>
        </span>
        <span className="flex flex-wrap justify-between gap-x-3">
          <span>Google AI Ultra (5×)</span><strong>{money(totals.ultra)}</strong>
        </span>
        <span className="block border-t border-white/15 pt-3">
          <span className="block text-white/80">{es ? 'Coste adicional de Ultra en ese periodo' : 'Extra cost for Ultra over that period'}</span>
          <strong className="mt-1 block text-2xl leading-tight text-neon-cyan">{money(totals.difference)}</strong>
        </span>
      </output>
      <p className="mt-4 text-xs leading-relaxed text-white/75">
        {es ? 'Tarifas mensuales de ' : 'Monthly rates from '}
        <a href={data.page} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Google</a>
        {' · '}<time dateTime={data.date}>{data.date}</time>.{' '}
        {es ? 'Mismo precio cada mes. Sin promociones, créditos ni descuentos anuales. Comprueba el total en tu cuenta.' : 'Assumes unchanged monthly prices. Excludes offers, credits and annual discounts. Check your account for the final total.'}
      </p>
      <noscript><p className="mt-2 text-white/75">{es ? 'Activa JavaScript para elegir otro país o periodo.' : 'Enable JavaScript to change country or period.'}</p></noscript>
    </fieldset>
  )
}
