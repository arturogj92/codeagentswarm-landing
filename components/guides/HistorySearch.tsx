import Image from 'next/image'
import { ChevronDown, Folder, History, RotateCcw, Search } from 'lucide-react'
import { useLocale } from 'next-intl'
import { useEffect, useState } from 'react'
import { exampleSessions, filterSessions, type Match } from './history-example'

const icons: Record<string, string> = {
  'Claude Code': 'claude-icon.svg',
  Codex: 'codex-icon.svg',
  'OpenCode 1': 'opencode-icon.svg',
  Antigravity: 'antigravity-icon.png',
}

function Highlight({ text, match }: { text: string; match: Match }) {
  if (!match) return <>{text}</>
  return (
    <>
      {text.slice(0, match.start)}
      <mark className="rounded-sm bg-amber-400/25 text-amber-200">{text.slice(match.start, match.end)}</mark>
      {text.slice(match.end)}
    </>
  )
}

export default function HistorySearch() {
  const es = useLocale() === 'es'
  const [ready, setReady] = useState(false)
  const [query, setQuery] = useState('shipping.cjs')
  const [agent, setAgent] = useState('')
  const [project, setProject] = useState('')
  const [whole, setWhole] = useState(false)
  const samples = exampleSessions(es ? 'es' : 'en')
  const matches = filterSessions(samples, { query, project, agent, whole })
  const selectStyle = 'min-h-11 w-full min-w-0 cursor-pointer rounded-lg border border-white/20 bg-neutral-900 px-2 text-base'
  useEffect(() => setReady(true), [])

  function reset() {
    setQuery('shipping.cjs')
    setAgent('')
    setProject('')
    setWhole(false)
  }

  return (
    <div data-history-example="" className="overflow-hidden rounded-xl border border-white/15 bg-neutral-950 text-sm text-white [color-scheme:dark]">
      <fieldset disabled={!ready} className="min-w-0 px-4 pb-2 sm:px-5">
        <legend className="flex items-center gap-2 pt-4 text-base font-semibold">
          <History className="h-5 w-5 shrink-0 text-neon-cyan" aria-hidden="true" />
          {es ? 'Historial de ejemplo' : 'Sample conversation history'}
        </legend>
        <label className="relative mt-3 block">
          <span className="sr-only">{es ? 'Buscar en los títulos y mensajes de ejemplo' : 'Search sample titles and messages'}</span>
          <Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-white/60" aria-hidden="true" />
          <input
            type="search" autoComplete="off" autoCapitalize="none" spellCheck={false}
            maxLength={100} value={query} onChange={event => setQuery(event.currentTarget.value)}
            placeholder={es ? 'Un archivo o un error' : 'A filename or an error'}
            className="h-11 w-full rounded-lg border border-white/20 bg-neutral-900 pl-9 pr-3 text-base focus:border-neon-cyan"
          />
        </label>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          <select className={selectStyle} aria-label={es ? 'Proyecto' : 'Project'} value={project} onChange={e => setProject(e.currentTarget.value)}>
            <option value="">{es ? 'Todos los proyectos' : 'All projects'}</option>
            <option value="shop">shop</option>
            <option value="docs">docs</option>
          </select>
          <select className={selectStyle} aria-label={es ? 'Agente' : 'Agent'} value={agent} onChange={e => setAgent(e.currentTarget.value)}>
            <option value="">{es ? 'Todos los agentes' : 'All agents'}</option>
            {Object.keys(icons).map(name => <option key={name}>{name}</option>)}
          </select>
        </div>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-x-3">
          <label className="flex min-h-11 cursor-pointer items-center gap-2 text-white/80">
            <input type="checkbox" checked={whole} onChange={e => setWhole(e.currentTarget.checked)} className="h-4 w-4 accent-neon-cyan" />
            {es ? 'Palabras completas' : 'Whole words'}
          </label>
          <button type="button" className="inline-flex min-h-11 items-center gap-1.5 text-neon-cyan hover:underline" onClick={reset}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {es ? 'Reiniciar' : 'Reset'}
          </button>
        </div>
      </fieldset>
      <noscript>
        <p className="px-4 pb-3 text-white/75">{es ? 'Puedes abrir los resultados. Activa JavaScript para cambiar la búsqueda.' : 'Open the results below. Enable JavaScript to change the search.'}</p>
      </noscript>
      <div role="status" className="border-y border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-white/75 sm:px-5">
        {matches.length
          ? (es ? `${matches.length} de ${samples.length} conversaciones` : `${matches.length} of ${samples.length} conversations`)
          : (es ? 'Sin coincidencias. Reinicia los filtros o busca «490» en shop.' : 'No matches. Reset the filters or search for “490” in shop.')}
      </div>
      {matches.map(row => (
        <details key={row.folder} className="group border-b border-white/10 last:border-b-0">
          <summary className="flex cursor-pointer list-none items-start gap-3 p-4 hover:bg-white/[0.04] sm:px-5 [&::-webkit-details-marker]:hidden">
            <Image src={`/icons/apps/${icons[row.agent]}`} width={24} height={24} unoptimized alt="" className="mt-0.5 h-6 w-6 shrink-0 rounded-md" />
            <span className="block min-w-0 flex-1">
              <span className="block text-xs text-white/70">{row.agent} · {row.project}</span>
              <span className="mt-1 block font-semibold"><Highlight text={row.title} match={row.titleMatch} /></span>
              {row.titleOnly ? (
                <span className="mt-1 block text-xs leading-relaxed text-white/70">
                  {es ? 'Solo se busca en el título. Toca para leer el mensaje.' : 'Title search only. Open to read the message.'}
                </span>
              ) : (
                <span className="mt-1 block leading-relaxed text-white/80"><Highlight text={row.message} match={row.messageMatch} /></span>
              )}
            </span>
            <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-white/70 group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="space-y-2 bg-white/[0.03] px-4 py-4 sm:pl-14 sm:pr-5">
            <div className="flex items-center gap-2 font-mono text-neon-cyan">
              <Folder className="h-4 w-4" aria-hidden="true" />{row.folder}
            </div>
            {row.titleOnly && <p className="leading-relaxed text-white">{row.message}</p>}
            <p className="leading-relaxed text-white/85">{row.note}</p>
          </div>
        </details>
      ))}
    </div>
  )
}
