'use client'

import { Fragment, useEffect, useRef, useState } from 'react'
import GuideProductBlock from './GuideProductBlock'
import { BookOpen, ArrowRight, Calculator, ChevronDown, GitBranch, Search, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { filterGuides, type GuideSummary, type GuideTopic } from '@/content/guides/directory'
import GuidesHeader from './GuidesHeader'

interface GuidesIndexPageProps {
  guides: GuideSummary[]
  locale: 'en' | 'es'
}

const FAMILY_ORDER: GuideTopic[] = [
  'multi', 'comparison', 'claude-code', 'codex', 'scheduled', 'antigravity',
  'opencode', 'kimi-code', 'grok-build', 'cursor-agent', 'pi', 'devin', 'muse', 'copilot', 'cline',
]

const FAMILY_META: Record<GuideTopic, { en: string; es: string; icons: string[] }> = {
  multi: {
    en: 'Working with multiple agents',
    es: 'Trabajar con varios agentes',
    icons: ['/icons/apps/claude-icon.svg', '/icons/apps/codex-icon.svg', '/icons/apps/antigravity-icon.png'],
  },
  comparison: {
    en: 'Tool comparisons',
    es: 'Comparativas de herramientas',
    icons: [],
  },
  scheduled: {
    en: 'Scheduled agents (cron)',
    es: 'Agentes programados (cron)',
    icons: ['/icons/apps/claude-icon.svg', '/icons/apps/codex-icon.svg', '/icons/apps/cursor-icon.svg'],
  },
  'claude-code': { en: 'Claude Code', es: 'Claude Code', icons: ['/icons/apps/claude-icon.svg'] },
  codex: { en: 'Codex CLI', es: 'Codex CLI', icons: ['/icons/apps/codex-icon.svg'] },
  antigravity: { en: 'Antigravity CLI', es: 'Antigravity CLI', icons: ['/icons/apps/antigravity-icon.png'] },
  opencode: { en: 'OpenCode', es: 'OpenCode', icons: ['/icons/apps/opencode-icon.svg'] },
  'kimi-code': { en: 'Kimi Code', es: 'Kimi Code', icons: ['/icons/apps/kimi-icon.png'] },
  'grok-build': { en: 'Grok Build', es: 'Grok Build', icons: ['/icons/apps/grok-icon.svg'] },
  devin: { en: 'Devin CLI', es: 'Devin CLI', icons: ['/icons/apps/devin-icon.svg'] },
  muse: { en: 'Muse Code', es: 'Muse Code', icons: ['/icons/apps/muse-icon.svg'] },
  copilot: { en: 'GitHub Copilot CLI', es: 'GitHub Copilot CLI', icons: ['/icons/apps/copilot-icon.svg'] },
  cline: { en: 'Cline', es: 'Cline', icons: ['/icons/apps/cline-icon.svg'] },
  pi: { en: 'Pi coding agent', es: 'Pi coding agent', icons: ['/icons/apps/pi-icon.svg'] },
  'cursor-agent': { en: 'Cursor Agent', es: 'Cursor Agent', icons: ['/icons/apps/cursor-icon.svg'] },
}

// Helper function to highlight keywords in title
function highlightTitle(title: string, keywords?: string[]) {
  if (!keywords || keywords.length === 0) {
    return title
  }

  // Create a regex pattern that matches any of the keywords (case insensitive)
  const pattern = new RegExp(`(${keywords.join('|')})`, 'gi')
  const parts = title.split(pattern)

  return (
    <>
      {parts.map((part, index) => {
        // Check if this part matches any keyword (case insensitive)
        const isKeyword = keywords.some(
          keyword => keyword.toLowerCase() === part.toLowerCase()
        )

        if (isKeyword) {
          return (
            <span key={index} className="text-neon-cyan">
              {part}
            </span>
          )
        }

        return <span key={index}>{part}</span>
      })}
    </>
  )
}

export default function GuidesIndexPage({ guides, locale }: GuidesIndexPageProps) {
  const isSpanish = locale === 'es'
  const [ready, setReady] = useState(false)
  const [query, setQuery] = useState('')
  const search = useRef<HTMLInputElement>(null)
  const topics = useRef<HTMLDetailsElement>(null)
  useEffect(() => setReady(true), [])
  const matches = filterGuides(guides, query)
  const filtering = query.trim().length > 0

  const pageTitle = isSpanish ? 'Guías de agentes de programación con IA' : 'AI coding agent guides'
  const pageSubtitle = isSpanish
    ? 'Configura Claude Code y Codex, compara herramientas y aprende a trabajar en paralelo con Git.'
    : 'Set up Claude Code and Codex, compare tools and try a parallel workflow with Git.'
  const backToTopics = isSpanish ? 'Volver al índice' : 'Back to topics'
  const readMoreText = isSpanish ? 'Leer guía' : 'Read guide'
  const guidesBasePath = isSpanish ? '/es/guias' : '/en/guides'
  const shipping = isSpanish ? 'enjambre-de-agentes-cli-ia' : 'ai-cli-agent-swarm'
  const budget = isSpanish ? 'limite-semanal-claude-code-presupuesto-diario' : 'claude-code-weekly-limit-daily-budget'
  const clearFilter = () => {
    setQuery('')
    search.current?.focus()
  }

  const groups = FAMILY_ORDER.map(family => ({
    family,
    label: FAMILY_META[family][isSpanish ? 'es' : 'en'],
    icons: FAMILY_META[family].icons,
    items: matches.filter(guide => guide.topic === family),
  })).filter(group => group.items.length > 0)

  const renderCard = (guide: GuideSummary) => {
    return (
      <article
        key={guide.slug}
        className="group relative"
      >
        <Link
          href={`${guidesBasePath}/${guide.slug}`}
          prefetch={false}
          className="block p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-neon-cyan/30 hover:bg-white/[0.07] transition-all duration-300"
        >
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="min-w-0 flex-1">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 transition-colors">
                {highlightTitle(guide.title, guide.highlightedWords)}
              </h3>
              <p className="text-white/60 line-clamp-2">
                {guide.metaDescription}
              </p>
            </div>
            <div className="flex items-center gap-2 text-neon-cyan font-medium shrink-0">
              <span>{readMoreText}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>
      </article>
    )
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <GuidesHeader />

      {/* Background effects */}
      <div className="fixed inset-0 bg-gradient-to-b from-dark-900 via-black to-dark-900 pointer-events-none" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neon-cyan/5 via-transparent to-transparent pointer-events-none" />

      <main className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12 lg:pt-28 lg:pb-20">
        {/* Page Header */}
        <div className="text-center mb-9">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-cyan/10 border border-neon-cyan/30 mb-6">
            <BookOpen className="w-5 h-5 text-neon-cyan" aria-hidden="true" />
            <span className="text-sm font-medium text-neon-cyan">
              {guides.length} {isSpanish ? 'guías' : 'guides'}
            </span>
          </div>
          <h1 className="text-balance text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            {pageTitle}
          </h1>
          <p className="text-pretty text-base sm:text-lg text-white/70 max-w-2xl mx-auto">
            {pageSubtitle}
          </p>
        </div>

        {guides.length > 0 && (
          <nav id="topics" aria-label={isSpanish ? 'Índice de guías' : 'Guide topics'} className="relative scroll-mt-24 mb-7">
            {ready && (
              <div role="search" className={matches.length ? 'absolute top-0 left-0 right-28' : 'relative'}>
                <Search className="pointer-events-none absolute top-4 left-4 h-4 w-4 text-white/60" aria-hidden="true" />
                <input
                  type="search"
                  ref={search}
                  value={query}
                  onChange={event => {
                    if (topics.current) topics.current.open = false
                    setQuery(event.target.value)
                  }}
                  aria-label={isSpanish ? 'Buscar guías' : 'Search guides'}
                  placeholder={isSpanish ? 'Buscar guías' : 'Search guides'}
                  autoComplete="off"
                  spellCheck={false}
                  className="h-12 w-full rounded-xl border border-white/20 bg-white/5 pl-11 pr-11 text-base text-white placeholder:text-white/60 focus:border-neon-cyan focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
                />
                {query && (
                  <button
                    type="button"
                    className="absolute top-0 right-0 flex h-12 w-12 items-center justify-center text-white/80 hover:text-white"
                    aria-label={isSpanish ? 'Borrar búsqueda' : 'Clear search'}
                    onClick={clearFilter}
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                )}
              </div>
            )}
            <details ref={topics} hidden={!groups.length} className="group">
              <summary className={`ml-auto flex h-12 cursor-pointer list-none items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] font-medium text-neon-cyan hover:text-white [&::-webkit-details-marker]:hidden ${ready ? 'w-[6.25rem]' : 'w-full'}`}>
                {ready ? (isSpanish ? 'Temas' : 'Topics') : (isSpanish ? 'Ir a una herramienta o tema' : 'Jump to a tool or topic')}
                <ChevronDown className="h-4 w-4 group-open:rotate-180" aria-hidden="true" />
              </summary>
              <ul className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-x-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2">
                {groups.map(({ family, label, items }) => (
                  <li key={family}>
                    <a href={`#${family}`} className="flex min-h-11 items-center gap-2 text-sm text-white/80 hover:text-neon-cyan py-2">
                      {label}
                      <span className="text-xs tabular-nums text-white/55">{items.length}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </details>
            <p role="status" className="mt-2 text-sm text-white/75 empty:hidden">
              {filtering && (matches.length
                ? (isSpanish ? `${matches.length} de ${guides.length} guías` : `${matches.length} of ${guides.length} guides`)
                : (isSpanish ? 'No hay resultados. Prueba con «Codex» o «Git».' : 'No results. Try “Codex” or “Git”.'))}
            </p>
            {!filtering && (
              <div className="mt-1 flex flex-wrap items-center justify-center gap-x-5 text-sm font-medium text-neon-cyan sm:gap-x-8">
                <Link prefetch={false} href={`${guidesBasePath}/${shipping}#shipping-lab`} className="inline-flex min-h-11 items-center gap-2 hover:underline">
                  <GitBranch className="h-4 w-4" aria-hidden="true" />
                  {isSpanish ? 'Ejemplo con Git' : 'Try the Git example'}
                </Link>
                <Link prefetch={false} href={`${guidesBasePath}/${budget}#quota-calculator`} className="inline-flex min-h-11 items-center gap-2 hover:underline">
                  <Calculator className="h-4 w-4" aria-hidden="true" />
                  {isSpanish ? 'Calcular mi cuota' : 'Calculate my quota'}
                </Link>
              </div>
            )}
          </nav>
        )}

        {/* Guides grouped by tool family */}
        {groups.map((group, index) => (
          <Fragment key={group.family}>
            <section id={group.family} className="scroll-mt-24 mb-12 last:mb-0">
              <div className="flex items-center justify-between gap-3 mb-4 pl-1">
                <h2 className="flex items-center gap-2.5 text-lg sm:text-xl font-semibold text-neon-cyan">
                  {group.icons.length > 0 && (
                    <span className="hidden sm:flex items-center gap-1.5">
                      {group.icons.map(icon => (
                        <Image key={icon} src={icon} alt="" aria-hidden="true" width={20} height={20} />
                      ))}
                    </span>
                  )}
                  {group.label}
                </h2>
                <a href="#topics" className="shrink-0 py-3 text-xs sm:text-sm text-white/60 hover:text-white">
                  {backToTopics}
                </a>
              </div>
              <div className="grid gap-6">
                {group.items.map(renderCard)}
              </div>
            </section>
            {index === 0 && <GuideProductBlock locale={locale} source="guides_index" position="after_first_group" />}
          </Fragment>
        ))}

        {/* Empty state */}
        {guides.length === 0 && (
          <div className="text-center py-16">
            <BookOpen className="w-16 h-16 text-white/20 mx-auto mb-4" />
            <p className="text-white/50">
              {isSpanish ? 'Próximamente más guías...' : 'More guides coming soon...'}
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
