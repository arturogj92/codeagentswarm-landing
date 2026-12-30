import { useEffect, useState } from 'react'
import { useLocale } from 'next-intl'
import { ChevronDown } from 'lucide-react'
import { compareWeeklyReadings, dailyShare } from './quota-share'

function repeatAdvice(
  reading: ReturnType<typeof compareWeeklyReadings>,
  es: boolean,
) {
  if (!reading) return es
    ? 'El porcentaje ha subido. Comprueba la cuenta y vuelve a medir desde el último reinicio.'
    : 'The percentage went up. Check the account and start again from the last reset.'
  const { left, afterRepeat } = reading
  if (left === 0) return es
    ? 'Ya no queda margen en el presupuesto de hoy.'
    : 'You have no room left in today’s budget.'
  if (afterRepeat === null) return es
    ? 'Aún no se aprecia consumo. Vuelve a medir cuando se actualice la cuota.'
    : 'No change is visible yet. Measure again when the usage meter updates.'
  if (afterRepeat === 0) return es
    ? 'Otra tanda con el mismo consumo agotaría justo el presupuesto de hoy.'
    : 'One more run at the same cost would use exactly today’s budget.'
  const n = Math.abs(afterRepeat)
  const amount = es
    ? String(n).replace('.', ',') + (n === 1 ? ' punto' : ' puntos')
    : n + (n === 1 ? ' point' : ' points')
  if (afterRepeat < 0) return es
    ? `Otra tanda igual superaría el presupuesto de hoy en ${amount}.`
    : `Another run at the same cost would exceed today’s budget by ${amount}.`
  return es
    ? `Otra tanda igual cabe en el presupuesto de hoy. Te quedarían ${amount}.`
    : `Another run at the same cost fits today’s budget. You’d have ${amount} left.`
}

export default function QuotaCalculator() {
  const es = useLocale() === 'es'
  const [ready, setReady] = useState(false)
  const [remaining, setRemaining] = useState(60)
  const [current, setCurrent] = useState(54)
  const [days, setDays] = useState(4)
  const [reserve, setReserve] = useState(10)
  useEffect(() => setReady(true), [])

  const share = dailyShare(remaining, days, reserve)
  const reading = compareWeeklyReadings(remaining, current, share)
  const available = Math.max(0, remaining - reserve)
  const format = (n: number) => String(n).replace('.', es ? ',' : '.')
  const dayLabel = days === 1 ? (es ? 'día' : 'day') : (es ? 'días' : 'days')
  const slices = [
    { label: es ? 'Consumido' : 'Used', value: 100 - remaining, color: 'bg-neutral-600' },
    { label: es ? 'Hoy' : 'Today', value: share, color: 'bg-neon-cyan' },
    { label: es ? 'Otros días' : 'Later', value: Math.round((available - share) * 10) / 10, color: 'bg-emerald-400' },
    { label: es ? 'En reserva' : 'Held back', value: Math.min(remaining, reserve), color: 'bg-sky-400' },
  ]

  return (
    <fieldset disabled={!ready} className="min-w-0 rounded-xl border border-white/15 bg-neutral-950 p-4 [color-scheme:dark] sm:p-6">
      <legend className="px-2 font-semibold text-white">
        {es ? 'Calculadora de cuota semanal' : 'Weekly quota calculator'}
      </legend>
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-8">
        <div className="space-y-3 text-sm text-white/85">
          <label className="block">
            <span className="flex items-center justify-between gap-2">
              {es ? 'Cuota restante al empezar el día' : 'Remaining at the start of today'}
              <strong className="shrink-0 tabular-nums text-white">{remaining}%</strong>
            </span>
            <input type="range" min="0" max="100" step="1" value={remaining}
              aria-valuetext={remaining + '%'} onChange={event => {
                const start = event.currentTarget.valueAsNumber
                setRemaining(start)
                setCurrent(start)
              }}
              className="block h-11 w-full cursor-pointer accent-neon-cyan" />
          </label>
          <label className="block">
            <span className="flex items-center justify-between gap-2">
              {es ? 'Tiempo hasta el reinicio' : 'Time until reset'}
              <strong className="shrink-0 tabular-nums text-white">{format(days)} {dayLabel}</strong>
            </span>
            <input type="range" min="0.1" max="7" step="0.1" value={days}
              aria-valuetext={format(days) + ' ' + dayLabel} onChange={event => setDays(event.currentTarget.valueAsNumber)}
              className="block h-11 w-full cursor-pointer accent-neon-cyan" />
          </label>
          <label className="flex items-center justify-between gap-2">
            {es ? 'Reserva semanal' : 'Weekly reserve'}
            <span className="relative">
              <select
                className="min-h-11 min-w-24 cursor-pointer appearance-none rounded-lg border border-white/20 bg-neutral-900 pl-3 pr-9 text-base text-white"
                value={reserve}
                onChange={event => setReserve(Number(event.currentTarget.value))}
              >
                {[0, 10, 20, 30, 40, 50].map(n => <option key={n} value={n}>{n}%</option>)}
              </select>
              <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2" />
            </span>
          </label>
        </div>
        <div className="border-t border-white/10 pt-5 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
          <output className="block" aria-live="polite">
            <span className="block text-3xl font-semibold tabular-nums text-neon-cyan">{format(share)}%</span>
            <span className="text-sm text-white/75">{es ? 'de la cuota semanal para hoy' : 'of the weekly quota for today'}</span>
          </output>
          <div className="my-4 flex h-2 overflow-hidden rounded-full" aria-hidden="true">
            {slices.map(({ label, value, color }) => (
              <span key={label} className={color} style={{ width: value + '%' }} />
            ))}
          </div>
          <dl className="space-y-2 text-sm text-white/80">
            {slices.map(({ label, value, color }) => (
              <div key={label} className="flex items-center justify-between gap-2">
                <dt className="flex items-center gap-2"><span className={'h-2 w-2 rounded-full ' + color} />{label}</dt>
                <dd className="tabular-nums">{format(value)}%</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-relaxed text-white/75">
        {available === 0
          ? (es ? 'Has alcanzado la reserva o agotado la cuota. No queda margen para repartir.' : 'You have reached the reserve or exhausted the quota. There is no share left to allocate.')
          : days < 1
            ? (es ? 'Falta menos de un día. Hoy puedes repartir como máximo lo que queda fuera de la reserva.' : 'Less than one day remains. Today’s share is capped at the amount outside the reserve.')
            : es
              ? `Quedan ${available} puntos para repartir entre ${format(days)} ${dayLabel}. La cuota de hoy se comparte entre las sesiones de la misma cuenta.`
              : `Spread ${available} points over ${format(days)} ${dayLabel}. All sessions on this account share today’s allowance.`}
      </p>
      <details className="group mt-3 rounded-lg border border-white/15 bg-white/[0.03] px-3 text-sm text-white/85">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-2 py-2 font-semibold text-white [&::-webkit-details-marker]:hidden">
          {es ? '¿Me queda cuota para repetir el trabajo?' : 'Can I run the same workload again today?'}
          <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 text-neon-cyan group-open:rotate-180" />
        </summary>
        <p className="pb-3 leading-relaxed text-white/75">
          {es
            ? 'Mide lo que queda después de trabajar. Usa la misma cuenta y semana, sin reinicios ni cambios de plan. Incluye el consumo de todas las sesiones.'
            : 'Check what remains after a run. Use the same account and week, without a reset or plan change. This counts all sessions together.'}
        </p>
        <label className="block">
          <span className="flex items-center justify-between gap-2">
            {es ? 'Cuota semanal restante ahora' : 'Weekly quota remaining now'}
            <strong className="shrink-0 tabular-nums text-white">{current}%</strong>
          </span>
          <input type="range" min="0" max="100" step="1" value={current}
            aria-valuetext={current + '%'} onChange={event => setCurrent(event.currentTarget.valueAsNumber)}
            className="block h-11 w-full cursor-pointer accent-neon-cyan" />
        </label>
        <output className="block pb-4 leading-relaxed" aria-live="polite" aria-atomic="true">
          {reading && (
            <span className="mb-1 block font-medium tabular-nums text-neon-cyan">
              {es
                ? `Consumo de hoy: ${format(reading.used)} de ${format(share)} puntos`
                : `Used today: ${format(reading.used)} of ${format(share)} points`}
            </span>
          )}
          {repeatAdvice(reading, es)}
        </output>
      </details>
      <noscript>
        <p className="mt-2 text-sm text-white/75">
          {es ? 'Activa JavaScript para cambiar los valores del ejemplo.' : 'Enable JavaScript to change the example values.'}
        </p>
      </noscript>
    </fieldset>
  )
}
