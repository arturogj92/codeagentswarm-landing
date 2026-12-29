'use client'

import { Fragment } from 'react'
import GuideProductBlock from './GuideProductBlock'
import { BookOpen, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import type { Guide } from '@/content/guides/types'
import GuidesHeader from './GuidesHeader'

type GuideSummary = Pick<Guide, 'meta'>

interface GuidesIndexPageProps {
  guides: GuideSummary[]
  locale: 'en' | 'es'
}

// Tool family for each guide, keyed by its canonical English slug so the
// grouping works the same in both locales. Anything not listed falls back to
// the Claude Code family.
type Family = 'cross' | 'scheduled' | 'claude' | 'codex' | 'antigravity' | 'opencode' | 'kimi' | 'grok' | 'cursor' | 'pi' | 'devin' | 'muse' | 'copilot' | 'cline'

const FAMILY_BY_EN_SLUG: Record<string, Family> = {
  // Scheduled Conversations (2.5.0): pillar + one guide per agent
  'schedule-ai-coding-agents': 'scheduled',
  'schedule-claude-code': 'scheduled',
  'schedule-codex': 'scheduled',
  'schedule-antigravity-cli': 'scheduled',
  'schedule-opencode': 'scheduled',
  'schedule-kimi-code': 'scheduled',
  'schedule-grok-build': 'scheduled',
  'schedule-cursor-agent': 'scheduled',
  'schedule-pi-coding-agent': 'scheduled',
  'schedule-devin-cli': 'scheduled',
  'schedule-muse-code': 'scheduled',
  'schedule-cline': 'scheduled',
  'schedule-github-copilot-cli': 'scheduled',

  'muse-wonder-for-coding': 'muse',
  'how-to-use-cline-cli': 'cline',
  'cline-vs-claude-code': 'cline',
  'cline-agent-swarm': 'cline',
  'cline-cli-on-windows-and-linux': 'cline',
  'cline-conversation-history': 'cline',

  'how-to-use-github-copilot-cli': 'copilot',
  'github-copilot-cli-models-ai-credits': 'copilot',
  'github-copilot-cli-on-windows': 'copilot',
  'github-copilot-cli-on-linux': 'copilot',
  'github-copilot-cli-mcp-history': 'copilot',
  'github-copilot-cli-agent-swarm': 'copilot',
  'github-copilot-cli-yolo-mode': 'copilot',
  'github-copilot-cli-vs-claude-code': 'copilot',

  'how-to-use-muse-code': 'muse',
  'muse-code-on-windows': 'muse',
  'muse-code-on-linux': 'muse',
  'muse-code-models-pricing-privacy': 'muse',
  'muse-code-mcp-skills-workflows': 'muse',

  'swe-2-benchmarks': 'devin',
  'how-to-use-devin-cli': 'devin',
  'devin-cli-on-windows': 'devin',
  'devin-cli-on-linux': 'devin',
  'devin-cli-models-usage-limits': 'devin',
  'devin-cli-mcp-history': 'devin',
  'how-to-use-pi-coding-agent': 'pi',
  'pi-coding-agent-models-subscriptions': 'pi',
  'pi-vs-opencode': 'pi',
  'pi-coding-agent-on-windows': 'pi',
  'pi-coding-agent-on-linux': 'pi',

  'best-tools-to-run-multiple-ai-coding-agents': 'cross',
  'ai-cli-agent-swarm': 'cross',
  'git-worktrees-for-ai-coding-agents': 'cross',
  'git-worktree-vs-branch-parallel-ai-agents': 'cross',
  't3-code-vs-codeagentswarm': 'cross',
  'superset-vs-codeagentswarm': 'cross',
  'paseo-vs-codeagentswarm': 'cross',
  'conductor-vs-codeagentswarm': 'cross',
  'claude-squad-vs-codeagentswarm': 'cross',
  'vibe-kanban-vs-codeagentswarm': 'cross',
  'nimbalyst-vs-codeagentswarm': 'cross',
  'gpt-6-1-sol-for-coding': 'codex',
  'codex-agent-swarm': 'codex',
  'run-multiple-codex-sessions': 'codex',
  'codex-yolo-mode': 'codex',
  'codex-gui': 'codex',
  'codex-cli-vs-cursor': 'codex',
  'codex-cli-conversation-history': 'codex',
  'codex-cli-on-windows': 'codex',
  'codex-cli-on-linux': 'codex',
  'codex-cli-on-mac': 'codex',
  'how-to-use-codex-cli': 'codex',
  'codex-mobile-app': 'codex',
  'how-to-use-antigravity-cli': 'antigravity',
  'run-multiple-antigravity-cli-sessions': 'antigravity',
  'antigravity-cli-vs-gemini-cli': 'antigravity',
  'opencode-agent-swarm': 'opencode',
  'run-multiple-opencode-sessions': 'opencode',
  'opencode-vs-cursor': 'opencode',
  'opencode-on-windows': 'opencode',
  'opencode-on-linux': 'opencode',
  'opencode-yolo-mode': 'opencode',
  'opencode-conversation-history': 'opencode',
  'how-to-use-kimi-code': 'kimi',
  'kimi-code-agent-swarm': 'kimi',
  'run-multiple-kimi-code-sessions': 'kimi',
  'kimi-code-vs-claude-code': 'kimi',
  'kimi-code-plans-and-pricing': 'kimi',
  'kimi-code-yolo-mode': 'kimi',
  'kimi-code-conversation-history': 'kimi',
  'kimi-code-on-windows': 'kimi',
  'kimi-code-on-linux': 'kimi',
  'kimi-k3-with-claude-code': 'kimi',
  'claude-code-plans-and-pricing': 'claude',
  'codex-plans-and-pricing': 'codex',
  'opencode-plans-and-pricing': 'opencode',
  'antigravity-plans-and-pricing': 'antigravity',
  'antigravity-yolo-mode': 'antigravity',
  'antigravity-cli-conversation-history': 'antigravity',
  'antigravity-cli-on-windows': 'antigravity',
  'antigravity-cli-on-linux': 'antigravity',
  'antigravity-cli-on-mac': 'antigravity',
  'antigravity-agent-swarm': 'antigravity',
  // Grok Build cluster (see docs/plans/2026-07-28-seo-grok-build.md — Opus-revised inventory)
  'how-to-use-grok-build': 'grok',
  'grok-build-vs-claude-code': 'grok',
  'grok-build-agent-swarm': 'grok',
  'grok-build-plan-mode': 'grok',
  'grok-build-subagents-vs-agent-swarm': 'grok',
  'grok-build-pricing': 'grok',
  'grok-build-on-windows': 'grok',
  'grok-build-on-linux': 'grok',
  'grok-build-from-claude-code': 'grok',
  'grok-build-vs-cursor': 'grok',
  'grok-build-headless-ci': 'grok',
  'grok-build-conversation-history': 'grok',
  'cursor-agent-cli-acp-codeagentswarm': 'cursor',
  'cursor-cli-conversation-history': 'cursor',
  'cursor-agent-swarm': 'cursor',
  'cursor-cli-vs-claude-code': 'cursor',
  'cursor-cli-on-windows': 'cursor',
  'cursor-cli-on-linux': 'cursor',
  'cursor-cli-pricing': 'cursor',
}

const FAMILY_ORDER: Family[] = ['cross', 'scheduled', 'claude', 'codex', 'antigravity', 'opencode', 'kimi', 'grok', 'cursor', 'pi', 'devin', 'muse', 'copilot', 'cline']

const FAMILY_META: Record<Family, { en: string; es: string; icons: string[] }> = {
  cross: {
    en: 'Cross-CLI & Agent Swarm',
    es: 'Cross-CLI y enjambre de agentes',
    icons: ['/icons/apps/claude-icon.svg', '/icons/apps/codex-icon.svg', '/icons/apps/antigravity-icon.png'],
  },
  scheduled: {
    en: 'Scheduled agents (cron)',
    es: 'Agentes programados (cron)',
    icons: ['/icons/apps/claude-icon.svg', '/icons/apps/codex-icon.svg', '/icons/apps/cursor-icon.svg'],
  },
  claude: { en: 'Claude Code', es: 'Claude Code', icons: ['/icons/apps/claude-icon.svg'] },
  codex: { en: 'Codex CLI', es: 'Codex CLI', icons: ['/icons/apps/codex-icon.svg'] },
  antigravity: { en: 'Antigravity CLI', es: 'Antigravity CLI', icons: ['/icons/apps/antigravity-icon.png'] },
  opencode: { en: 'OpenCode', es: 'OpenCode', icons: ['/icons/apps/opencode-icon.svg'] },
  kimi: { en: 'Kimi Code', es: 'Kimi Code', icons: ['/icons/apps/kimi-icon.png'] },
  grok: { en: 'Grok Build', es: 'Grok Build', icons: ['/icons/apps/grok-icon.svg'] },
  devin: { en: 'Devin CLI', es: 'Devin CLI', icons: ['/icons/apps/devin-icon.svg'] },
  muse: { en: 'Muse Code', es: 'Muse Code', icons: ['/icons/apps/muse-icon.svg'] },
  copilot: { en: 'GitHub Copilot CLI', es: 'GitHub Copilot CLI', icons: ['/icons/apps/copilot-icon.svg'] },
  cline: { en: 'Cline', es: 'Cline', icons: ['/icons/apps/cline-icon.svg'] },
  pi: { en: 'Pi coding agent', es: 'Pi coding agent', icons: ['/icons/apps/pi-icon.svg'] },
  cursor: { en: 'Cursor Agent', es: 'Cursor Agent', icons: ['/icons/apps/cursor-icon.svg'] },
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

  const pageTitle = isSpanish ? 'Guías' : 'Guides'
  const pageSubtitle = isSpanish
    ? 'Aprende a sacar el máximo partido a CodeAgentSwarm con nuestras guías prácticas, agrupadas por la CLI que uses.'
    : 'Learn how to get the most out of CodeAgentSwarm with our practical guides, grouped by the CLI you use.'
  const readMoreText = isSpanish ? 'Leer guía' : 'Read guide'
  const guidesBasePath = isSpanish ? '/es/guias' : '/en/guides'

  // Group guides by tool family (using the canonical EN slug as the key)
  const familyOf = (guide: GuideSummary): Family => {
    const enSlug = locale === 'en' ? guide.meta.slug : guide.meta.alternateSlug
    return FAMILY_BY_EN_SLUG[enSlug] ?? 'claude'
  }

  const groups = FAMILY_ORDER.map(family => ({
    family,
    label: FAMILY_META[family][isSpanish ? 'es' : 'en'],
    icons: FAMILY_META[family].icons,
    items: guides.filter(g => familyOf(g) === family),
  })).filter(group => group.items.length > 0)

  const renderCard = (guide: GuideSummary) => {
    return (
      <article
        key={guide.meta.slug}
        className="group relative"
      >
        <Link
          href={`${guidesBasePath}/${guide.meta.slug}`}
          className="block p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-neon-cyan/30 hover:bg-white/[0.07] transition-all duration-300"
        >
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 transition-colors">
                {highlightTitle(guide.meta.title, guide.meta.highlightedWords)}
              </h3>
              <p className="text-white/60 line-clamp-2">
                {guide.meta.metaDescription}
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

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12 lg:pt-28 lg:pb-20">
        {/* Page Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-cyan/10 border border-neon-cyan/30 mb-6">
            <BookOpen className="w-5 h-5 text-neon-cyan" />
            <span className="text-sm font-medium text-neon-cyan">{pageTitle}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            {pageTitle}
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            {pageSubtitle}
          </p>
        </div>

        {/* Guides grouped by tool family */}
        {groups.map((group, index) => (
          <Fragment key={group.family}>
          <section className="mb-12 last:mb-0">
            <div className="flex items-center gap-2.5 mb-5 pl-1">
              <span className="flex items-center gap-1.5">
                {group.icons.map(icon => (
                  <img key={icon} src={icon} alt="" aria-hidden="true" className="w-5 h-5" />
                ))}
              </span>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-neon-cyan/80">
                {group.label}
              </h2>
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
      </div>
    </div>
  )
}
