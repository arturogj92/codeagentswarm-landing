import { useId } from 'react'
import { useLocale } from 'next-intl'
import { Check, X } from 'lucide-react'

// Keep these inputs and expected fees in sync with the executable example in
// parallel-lab.test.mjs. Native radios let readers compare snapshots before JS.
const orders = [
  { cents: 4999, expected: 490 },
  { cents: 5000, expected: 0 },
  { cents: 5001, expected: 0 },
]

export default function ShippingLab() {
  const es = useLocale() === 'es'
  const name = useId()
  const snapshots = [
    {
      ref: 'lab/tests',
      label: es ? 'Solo tests' : 'Tests only',
      note: es
        ? 'El test detecta el fallo. Con el código original, un pedido de 5.000 céntimos aún paga 490 de envío.'
        : 'The test catches the bug. The original code still charges 490 cents on an order of exactly 5,000 cents.',
    },
    {
      ref: 'lab/fix',
      label: es ? 'Solo arreglo' : 'Fix only',
      note: es
        ? 'Aquí está la corrección. El archivo de tests sigue en la otra rama. Prueba «Ambos» para verificarla.'
        : 'The fix is here. The test file is still on the other branch. Select “Both” to verify the change.',
    },
    {
      ref: 'main',
      label: es ? 'Ambos' : 'Both',
      note: es
        ? 'Con los dos commits en la misma rama pasan los tres tests. Ahora vuelve a «Solo tests» para ver qué sigue en esa carpeta.'
        : 'All three tests pass when both commits are on the same branch. Return to “Tests only” to see what remains in that folder.',
    },
  ]

  return (
    <fieldset className="min-w-0 rounded-xl border border-white/15 bg-neutral-950 p-4 sm:p-6">
      <legend className="px-2 text-base font-semibold text-white">
        {es ? '¿Qué pasa en cada rama?' : 'What happens on each branch?'}
      </legend>
      <div className="flex flex-wrap gap-2">
        {snapshots.map(({ ref, label, note }, index) => {
          const fixed = ref !== 'lab/tests'
          const hasTests = ref !== 'lab/fix'
          const results = orders.map(({ cents, expected }) => {
            const free = fixed ? cents >= 5000 : cents > 5000
            return { cents, expected, actual: free ? 0 : 490 }
          })
          const passed = results.filter(r => r.actual === r.expected).length
          const id = name + '-' + index

          return (
            <div className="contents" key={ref}>
              <input
                className="peer sr-only"
                type="radio"
                id={id}
                name={name}
                value={ref}
                aria-describedby={id + '-result'}
                defaultChecked={index === 0}
              />
              <label
                htmlFor={id}
                className="flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-lg border border-white/15 px-1 text-center text-sm font-medium text-white/80 hover:border-neon-cyan/70 peer-checked:border-neon-cyan peer-checked:bg-neon-cyan/10 peer-checked:text-neon-cyan peer-focus-visible:outline peer-focus-visible:outline-offset-2"
              >
                {label}
              </label>
              <div id={id + '-result'} className="order-last mt-2 hidden w-full peer-checked:block" data-snapshot={ref}>
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <code className="font-mono text-white/80">{ref}</code>
                  <span className={!hasTests ? 'text-white/70' : passed === results.length ? 'text-emerald-300' : 'text-orange-300'}>
                    {hasTests
                      ? passed + '/' + results.length + (es ? ' tests correctos' : ' tests passed')
                      : (es ? 'Sin tests' : 'No tests')}
                  </span>
                </div>
                <div className="my-3 rounded-lg bg-white/5 px-3 py-2 font-mono text-sm text-white/90">
                  cents <strong className="text-neon-cyan">{fixed ? '>=' : '>'}</strong> 5000 ? 0 : 490
                </div>
                <table className="w-full text-right text-sm tabular-nums text-white/85">
                  <caption className="sr-only">{es ? 'Importes en céntimos' : 'Amounts in cents'}</caption>
                  <thead className="text-xs text-white/65">
                    <tr>
                      <th scope="col" className="py-2 text-left">{es ? 'Pedido' : 'Order'}</th>
                      <th scope="col">{es ? 'Esperado' : 'Expected'}</th>
                      <th scope="col">{es ? 'Envío' : 'Fee'}</th>
                      <th scope="col">Test</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map(({ cents, expected, actual }) => (
                      <tr key={cents} className="border-t border-white/10">
                        <th scope="row" className="py-2 text-left font-normal">{cents}</th>
                        <td>{expected}</td>
                        <td>{actual}</td>
                        <td>
                          {!hasTests ? '—' : expected === actual
                            ? <Check className="inline text-emerald-300" size={16} aria-label={es ? 'Correcto' : 'Pass'} role="img" />
                            : <X className="inline text-orange-300" size={16} aria-label={es ? 'Falla' : 'Fail'} role="img" />}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-4 text-sm leading-relaxed text-white/75">{note}</p>
              </div>
            </div>
          )
        })}
      </div>
    </fieldset>
  )
}
