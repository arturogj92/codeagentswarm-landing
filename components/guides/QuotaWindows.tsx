import { useEffect, useState } from 'react'
import { useLocale } from 'next-intl'
import { Clock, RotateCcw } from 'lucide-react'
import { quotaWindow } from './quota-window'

const sample = { short: ['68', '44'], week: ['62', '56'] }

export default function QuotaWindows() {
  const es = useLocale() === 'es'
  const [values, setValues] = useState(sample)
  const [weeklyOnly, setWeeklyOnly] = useState(false)
  const [repeats, setRepeats] = useState(2)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])

  const controls = 'min-h-11 w-full min-w-0 rounded-lg border border-white/20 bg-neutral-900 px-2 text-base text-white'
  const keys = weeklyOnly ? (['week'] as const) : (['short', 'week'] as const)
  const fmt = (n: number) => String(n).replace('.', es ? ',' : '.')
  const labels = es ? ['Antes', 'Después'] : ['Before', 'After']
  const names = es ? { short: '5 horas', week: 'Semanal' } : { short: '5 hours', week: 'Weekly' }

  function result(row: ReturnType<typeof quotaWindow>) {
    switch (row.state) {
      case 'invalid': return es ? 'Introduce dos porcentajes entre 0 y 100, con dos decimales como máximo.' : 'Enter both percentages from 0 to 100 with up to two decimals.'
      case 'reset': return es ? 'La cuota ha subido. Vuelve a medir sin cruzar un reinicio.' : 'Quota went up. Measure again without crossing a reset.'
      case 'empty': return es ? 'Saldo agotado. Comprueba cuándo se reinicia.' : 'No quota left. Check the reset time.'
      case 'unchanged': return es ? 'No se aprecia consumo. Prueba con un intervalo más largo.' : 'No measurable drop. Try a longer sample.'
      case 'short':
        if (row.amount === 1) return es ? 'Faltaría 1 punto de cuota.' : 'Short by 1 percentage point.'
        return es ? 'Faltarían ' + fmt(row.amount) + ' puntos de cuota.' : 'Short by ' + fmt(row.amount) + ' percentage points.'
      case 'exact': return es ? 'Quedaría un 0% de cuota.' : '0% would remain.'
      case 'remaining': return es ? 'Quedaría un ' + fmt(row.remaining) + '% de cuota.' : fmt(row.remaining) + '% would remain.'
    }
  }

  return (
    <fieldset disabled={!ready} data-quota-windows="" className="min-w-0 rounded-xl border border-white/15 bg-neutral-950 p-4 text-sm text-white [color-scheme:dark] sm:p-6">
      <legend className="px-2 text-base font-semibold">
        <Clock className="mr-2 inline h-4 w-4 text-neon-cyan" aria-hidden="true" />
        {es ? 'Simulador de cuota' : 'Quota simulator'}
      </legend>
      <p className="text-sm leading-relaxed text-white/80">
        {es ? 'Anota el porcentaje restante del mismo grupo de modelos antes y después de una tarea. No incluyas créditos.' : 'Enter the remaining percentage for the same model group before and after one task. Leave out credits.'}
      </p>
      <div className="mt-3 flex flex-wrap items-end gap-3">
        <label className="min-w-0 flex-1">
          <span className="mb-1 block">{es ? 'Tareas similares adicionales' : 'Additional similar tasks'}</span>
          <select className={controls} value={repeats} onChange={event => setRepeats(Number(event.currentTarget.value))}>
            {[1, 2, 3, 4].map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </label>
        <label className="flex min-h-11 cursor-pointer items-center gap-2">
          <input type="checkbox" className="h-4 w-4 accent-neon-cyan" checked={weeklyOnly} onChange={event => setWeeklyOnly(event.currentTarget.checked)} />
          {es ? 'Solo semanal' : 'Weekly only'}
        </label>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {keys.map(key => {
          const [before, after] = values[key]
          const row = quotaWindow(before, after, repeats)
          return (
            <div className={weeklyOnly ? 'sm:col-span-2' : ''} key={key} data-quota-period={key}>
              <div className="h-full rounded-lg border border-white/10 bg-white/[0.03] p-3">
                <strong className="text-base">{names[key]}</strong>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  {labels.map((label, index) => (
                    <label className="min-w-0" key={label}>
                      <span className="mb-1 block text-white/75"><span className="sr-only">{names[key]} </span>{label} (%)</span>
                      <input type="text" inputMode="decimal" maxLength={6} autoComplete="off" spellCheck={false}
                        className={controls + ' tabular-nums'} value={values[key][index]} onChange={event => {
                          const next = values[key].slice()
                          next[index] = event.currentTarget.value
                          setValues({ ...values, [key]: next })
                        }} />
                    </label>
                  ))}
                </div>
                <output className="mt-3 block leading-relaxed" aria-live="polite">
                  {row.spent !== undefined && (
                    <>
                      <span className="block text-white/75">{es ? 'Consumo observado' : 'Observed use'} · {fmt(row.spent)} {es ? 'ptos.' : 'pp'}</span>
                      <span className="my-2 flex h-2 overflow-hidden rounded-full bg-neutral-700" aria-hidden="true">
                        <span className="bg-neon-cyan" style={{ width: row.consumed + '%' }} />
                        <span className="bg-emerald-400" style={{ width: row.remaining + '%' }} />
                      </span>
                    </>
                  )}
                  <strong className={row.state === 'remaining' ? 'text-emerald-300' : 'text-amber-300'}>{result(row)}</strong>
                </output>
              </div>
            </div>
          )
        })}
      </div>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-white/80" aria-hidden="true">
        <span><span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-neon-cyan" />{es ? 'Cuota que se usaría' : 'Quota used next'}</span>
        <span><span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-emerald-400" />{es ? 'Restante' : 'Remaining'}</span>
        <span><span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-neutral-600" />{es ? 'Ya usada' : 'Already used'}</span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-white/75">
        {es ? 'Ejemplo local. Supone el mismo consumo por tarea, sin reinicios ni otra actividad. Los límites reales pueden variar.' : 'Local example. Assumes the same usage per task, with no reset or other activity. Actual limits may vary.'}
      </p>
      <button type="button" className="mt-1 inline-flex min-h-11 items-center gap-1.5 font-medium text-neon-cyan hover:underline"
        onClick={() => { setValues(sample); setWeeklyOnly(false); setRepeats(2) }}>
        <RotateCcw className="h-4 w-4" aria-hidden="true" />{es ? 'Restaurar ejemplo' : 'Reset example'}
      </button>
      <noscript><p className="text-white/75">{es ? 'Activa JavaScript para cambiar el ejemplo.' : 'Enable JavaScript to change the example.'}</p></noscript>
    </fieldset>
  )
}
