import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'cursor-cli-conversation-history',
    locale: 'en',
    title: 'How to find and resume a Cursor CLI conversation',
    metaTitle: 'Cursor CLI history | Resume older Cursor Agent sessions',
    metaDescription: 'Find an older Cursor Agent chat, verify the CLI and check why Chat resume can be disabled. Follow the separate steps for Grok Build sessions.',
    intro: 'If you used <code>cursor-agent</code>, check that command in the original project and look for the conversation in Cursor Agent history. In CodeAgentSwarm, Chat resume also depends on the capabilities reported by that executable. A terminal session may still be available.',
    ctaText: 'Find the project and title, preview the available messages and check whether Cursor Agent can reopen the chat.',
    ctaAgent: 'cursor-agent',
    highlightedWords: ['Cursor CLI', 'resume'],
    publishedAt: '2026-08-16',
    updatedAt: '2026-12-30',
    alternateSlug: 'historial-conversaciones-cursor-cli',
    relatedSlug: 'grok-build-conversation-history',
  },
  sections: [
    {
      id: 'how-history-works',
      title: 'Was the session created by Cursor Agent or Grok Build?',
      content: [
        {
          type: 'paragraph',
          text: 'The <a href="https://grok.com/news/cursor-is-now-grok-build" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor desktop app became Grok Build</a> in November 2026. A current app icon tells you little about which CLI saved an older conversation. Check the original command and working folder.',
        },
        {
          type: 'table',
          headers: ['Original command', 'Where to start'],
          rows: [
            ['<code>cursor-agent</code>', 'Check the local Cursor Agent installation below.'],
            ['<code>grok</code>', 'Use <code>grok sessions search</code> and the <a href="/en/guides/grok-build-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build history guide</a>.'],
          ],
        },
      ],
    },
    {
      id: 'check-resume-support',
      title: 'How to check Cursor Agent before changing an installation',
      content: [
        {
          type: 'code',
          language: 'bash',
          code: `cursor-agent --version
cursor-agent --help`,
        },
        {
          type: 'paragraph',
          text: 'Look for <code>resume</code> or <code>--resume</code> in the help for your version. If you have the exact session ID and help lists the flag, replace <code>ID</code> with that value.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'cursor-agent --resume ID',
        },
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm 2.6.0 uses this form for Terminal resume by ID. Chat uses <code>cursor-agent acp</code>. During the Agent Client Protocol (ACP) handshake, the CLI must report <code>agentCapabilities.loadSession: true</code> for the app to request <code>session/load</code>.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'If the command is missing, check the original computer and shell first. See the <a href="/en/guides/cursor-cli-on-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Windows command checks</a> or the <a href="/en/guides/cursor-agent-cli-acp-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor Agent setup guide</a>.',
        },
      ],
    },
    {
      id: 'resume-in-codeagentswarm',
      title: 'How to resume the right conversation in CodeAgentSwarm',
      content: [
        {
          type: 'list',
          items: [
            'Open Conversation History on the computer where you worked.',
            'Filter by project and Cursor Agent. Search for a word in the title and check the date.',
            'Open the result and read the available messages before resuming.',
            'Choose Chat if available. If it is disabled, try Terminal with a compatible Cursor Agent installation.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Before making a change, check the current branch and uncommitted files. The working copy may have changed since that conversation.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'git status --short --branch',
        },
      ],
    },
    {
      id: 'history-in-a-swarm',
      title: 'Why a phrase from a reply might be missing',
      content: [
        {
          type: 'paragraph',
          text: 'Suppose the title says “Fix checkout” and a later reply mentions <code>shipping.cjs</code>. In CodeAgentSwarm 2.6.0, search for <code>checkout</code> to find that Cursor Agent title. A search for the filename alone can miss it. Compare the <a href="/en/guides/claude-code-history#search-coverage" class="text-neon-cyan hover:text-neon-purple transition-colors">searchable fields by agent</a>.',
        },
        {
          type: 'paragraph',
          text: 'If you are <a href="/en/guides/cursor-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">running several sessions</a>, include the task or a distinctive file name in the first request.',
        },
      ],
    },
    {
      id: 'privacy-and-ownership',
      title: 'What to save before updating the CLI',
      content: [
        {
          type: 'paragraph',
          text: 'Record the version, original path and session ID privately. Save important edits and check the release notes for changes in session storage. An update can change the available commands. It cannot guarantee that an old session will load.',
        },
        {
          type: 'paragraph',
          text: 'The CLI still uses its own credentials for model requests. Verify the signed-in account before continuing a long task. See <a href="/en/guides/cursor-cli-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor usage and pricing</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Why can I see a Cursor session but not resume it in Chat?',
      answer: 'Listing local records and loading a session are different operations. CodeAgentSwarm 2.6.0 checks for ACP loadSession support before requesting a Chat resume.',
    },
    {
      question: 'Will Grok Build automatically reopen my Cursor Agent ID?',
      answer: 'Do not assume the IDs are interchangeable. Check the executable and project that created the session. For conversations created with grok, use grok sessions list.',
    },
    {
      question: 'Does starting a new chat restore an old one?',
      answer: 'No. If you need the earlier context, find the previous title and ID first. Check the actual branch before proceeding.',
    },
  ],
}

export default guide
