import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'grok-build-conversation-history',
    locale: 'en',
    title: 'How to search and resume Grok Build sessions',
    metaTitle: 'Grok Build history | Search and resume a session by ID',
    metaDescription: 'Use grok sessions list, search the first prompt or summary and resume by ID. Learn why a term from a later message may be missing.',
    intro: 'Run <code>grok --continue</code> from your project to resume the latest conversation. For an older one, use <code>grok sessions list</code>, then <code>grok --resume ID</code>. These commands apply to Grok Build, the coding CLI.',
    ctaText: 'Keep Grok Build and your test runner in view. Find the saved title in CodeAgentSwarm and check the diff before reopening the session.',
    ctaAgent: 'grok-build',
    highlightedWords: ['conversation history', 'Grok Build'],
    publishedAt: '2026-07-28',
    updatedAt: '2026-12-30',
    alternateSlug: 'historial-conversaciones-grok-build',
    relatedSlug: 'how-to-use-grok-build',
  },
  sections: [
    {
      id: 'cli-resume',
      title: 'Find an older Grok Build session',
      content: [
        {
          type: 'paragraph',
          text: 'Already in Grok Build? Use <code>/resume</code> to pick a recent conversation in the workspace. Use <code>/rename</code> to give the current one a name you will recognize. See the <a href="https://docs.grok.com/build/features/sessions" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build session reference</a>.',
        },
        {
          type: 'paragraph',
          text: 'Start with the exact words you used in the first prompt. For example, if you began by asking about a shipping fee, try the following search.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `grok sessions list
grok sessions search "shipping" --limit 10`,
        },
        {
          type: 'paragraph',
          text: 'We checked <code>grok sessions search --help</code> on Grok Build 1.0.112 for Windows. The command searches summaries and initial prompts. It returns up to 20 results by default. A fee mentioned only in a later reply may be absent.',
        },
        {
          type: 'paragraph',
          text: 'Copy the ID from the right result and replace <code>ID</code> below. The <code>--resume</code> option also accepts a title. Use the ID when two sessions have similar names.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'grok --resume ID',
        },
      ],
    },
    {
      id: 'storage',
      title: 'Check the original directory before resuming',
      content: [
        {
          type: 'paragraph',
          text: 'Check the current directory and branch with <code>git rev-parse --show-toplevel</code> and <code>git status --short --branch</code>. With two worktrees in the same repository, <code>--continue</code> can pick a different chat in each folder.',
        },
        {
          type: 'paragraph',
          text: 'The local layout supported by the CodeAgentSwarm 2.6.0 reader uses folders under <code>~/.grok/sessions/</code> with a <code>summary.json</code> file. For a readable copy of a saved chat, check <code>grok export --help</code>. Review the Markdown privately before sharing it.',
        },
      ],
    },
    {
      id: 'cas-history',
      title: 'Compare a Grok Build thread with a Codex test',
      content: [
        {
          type: 'paragraph',
          text: 'In CodeAgentSwarm 2.6.0, filter Conversation History by project and find the Grok Build title. Open the row to review the available messages. Then search the same project for a literal from the Codex test. The <a href="/en/guides/claude-code-history#search-coverage" class="text-neon-cyan hover:text-neon-purple transition-colors">agent search table</a> explains why the title and message matches can differ.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Is grok --session-id the resume option?',
      answer: 'Use grok --resume ID to continue a saved conversation. In Grok Build 1.0.112, --session-id supplies a UUID for a new conversation.',
    },
    {
      question: 'Can I try another approach in a separate chat?',
      answer: 'Use grok --resume ID --fork-session to create a different session ID. Check the working folder before editing files.',
    },
  ],
}

export default guide
