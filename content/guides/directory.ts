import type { Guide, GuideCtaAgent, GuideMeta } from './types'

export type GuideTopic = GuideCtaAgent | 'scheduled'

// Most guides already name their tool. These subjects have a broader CTA
// than their topic, or belong in a comparison when browsing the directory.
const topicOverrides: Record<string, GuideTopic> = {
  'grok-build-from-claude-code': 'grok-build',
  'grok-build-subagents-vs-agent-swarm': 'grok-build',
  'grok-build-vs-claude-code': 'grok-build',
  'grok-build-vs-cursor': 'grok-build',
  'kimi-code-vs-claude-code': 'kimi-code',
  'kimi-k3-with-claude-code': 'kimi-code',
  'claude-code-vs-cursor-vs-codex': 'comparison',
  'claude-code-weekly-limit-daily-budget': 'claude-code',
}

const firstGuides = [
  'ai-cli-agent-swarm',
  'ai-coding-agent-coordinator',
  'git-worktree-vs-branch-parallel-ai-agents',
  'git-worktrees-for-ai-coding-agents',
  'best-tools-to-run-multiple-ai-coding-agents',
  'claude-code-gui',
  'claude-code-dashboard',
  'claude-code-mobile-app',
  'how-to-use-codex-cli',
  'codex-gui',
  'cursor-agent-cli-acp-codeagentswarm',
  'how-to-use-grok-build',
]

function englishSlug(meta: GuideMeta) {
  return meta.locale === 'en' ? meta.slug : meta.alternateSlug
}

function priority({ meta }: Guide) {
  const index = firstGuides.indexOf(englishSlug(meta))
  return index < 0 ? firstGuides.length : index
}

// Keep intros, author details, videos and download copy on the server.
// A stable sort preserves the existing editorial order for the other cards.
export function guideDirectory(guides: Guide[]) {
  return [...guides].sort((a, b) => priority(a) - priority(b)).map(({ meta }) => {
    const { slug, title, metaDescription, highlightedWords } = meta
    const key = englishSlug(meta)
    const topic: GuideTopic = key.startsWith('schedule-') ? 'scheduled' : topicOverrides[key] ?? meta.ctaAgent
    return { slug, title, metaDescription, highlightedWords, topic }
  })
}

export type GuideSummary = ReturnType<typeof guideDirectory>[number]

function searchText(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[-/]+/g, ' ')
}

// Keep filtering local to the directory. All canonical links are present in
// the initial HTML, and typing never creates a query URL or a page view.
export function filterGuides(guides: GuideSummary[], query: string) {
  const terms = searchText(query).split(/\s+/).filter(Boolean)
  if (!terms.length) return guides
  return guides.filter(({ slug, title, metaDescription }) => {
    const text = searchText([title, slug, metaDescription].join(' '))
    return terms.every(term => text.includes(term))
  })
}
