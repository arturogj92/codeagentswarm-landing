import { Calculator, GitBranch, History, MapPin } from 'lucide-react'
import Link from 'next/link'

// Plain fragment links make each exercise usable from the initial HTML.
export default function GuideExamples({ isSpanish }: { isSpanish: boolean }) {
  const root = isSpanish ? '/es/guias' : '/en/guides'
  const examples = [
    {
      Icon: GitBranch,
      slug: isSpanish ? 'enjambre-de-agentes-cli-ia' : 'ai-cli-agent-swarm',
      section: 'shipping-lab',
      label: isSpanish ? 'Ejemplo con Git' : 'Try the Git example',
    },
    {
      Icon: Calculator,
      slug: isSpanish ? 'limite-semanal-claude-code-presupuesto-diario' : 'claude-code-weekly-limit-daily-budget',
      section: 'quota-calculator',
      label: isSpanish ? 'Calcular mi cuota' : 'Calculate my quota',
    },
    {
      Icon: History,
      slug: isSpanish ? 'historial-claude-code' : 'claude-code-history',
      section: 'session-finder',
      label: isSpanish ? 'Probar el historial' : 'Try history search',
    },
    {
      Icon: MapPin,
      slug: isSpanish ? 'planes-y-precios-de-antigravity' : 'antigravity-plans-and-pricing',
      section: isSpanish ? 'precio-por-pais' : 'price-by-country',
      label: isSpanish ? 'Precios de Antigravity' : 'Antigravity prices',
    },
  ]

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-5 text-sm font-medium text-neon-cyan sm:gap-x-8">
      {examples.map(({ Icon, slug, section, label }) => (
        <Link
          key={section}
          prefetch={false}
          href={`${root}/${slug}#${section}`}
          className="inline-flex min-h-11 items-center gap-2 hover:underline"
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
          {label}
        </Link>
      ))}
    </div>
  )
}
