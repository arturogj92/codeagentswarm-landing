import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'antigravity-cli-conversation-history',
    locale: 'en',
    title: 'How to list, search and resume Antigravity CLI conversations',
    metaTitle: 'Antigravity CLI history | List and resume agy sessions',
    metaDescription: 'Find a missing agy session with /resume or agy conversations list --limit 0. Check workspace scope and search message text in Agent View on supported versions.',
    intro: 'Open <code>agy</code> in the original project and type <code>/resume</code> to browse recent conversations. To list all saved entries in the terminal, run <code>agy conversations list --limit 0</code>. The default list shows the 20 largest, so a short chat from this morning can be missing.',
    ctaText: 'When one error spans several agents, use CodeAgentSwarm to compare project titles and open the relevant conversations beside each other.',
    ctaAgent: 'antigravity',
    highlightedWords: ['Antigravity CLI', 'conversations'],
    publishedAt: '2026-08-05',
    updatedAt: '2026-12-30',
    alternateSlug: 'historial-conversaciones-antigravity',
    relatedSlug: 'run-multiple-antigravity-cli-sessions',
  },
  sections: [
    {
      id: 'resuming',
      title: 'Which agy command resumes the right chat?',
      content: [
        {
          type: 'table',
          headers: ['Goal', 'Command'],
          rows: [
            ['Last conversation in this workspace', '<code>agy -c</code>'],
            ['Pick from inside agy', '<code>/resume</code>'],
            ['Open a known ID from the terminal', '<code>agy --conversation ID</code>'],
            ['Use a unique ID prefix inside agy', '<code>/resume PREFIX</code>'],
            ['Show all sizes in the saved list', '<code>agy conversations list --limit 0</code>'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Replace <code>ID</code> with the conversation ID. For <code>PREFIX</code>, use enough characters to identify one conversation. If two IDs start the same way, the <a href="https://antigravity.google/docs/cli/commands/resume/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">resume command</a> needs a longer prefix or the full ID.',
        },
      ],
    },
    {
      id: 'project-problem',
      title: 'Why a recent conversation is missing',
      content: [
        {
          type: 'paragraph',
          text: 'The picker and the terminal list answer different questions. The picker prioritizes recency in your workspace. The <a href="https://antigravity.google/docs/cli/conversations/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">saved conversation list</a> reports disk usage. With <code>--sort age</code>, the oldest entries come first.',
        },
        {
          type: 'list',
          items: [
            'Return to the original folder, including the subdirectory or worktree where you started. Compare paths with <code>git worktree list</code> if needed.',
            'In <code>/resume</code>, type part of the title, the first line of your initial prompt or the ID. Use Ctrl+F to group the list by workspace when available.',
            'If you remember only a later message, try Agent View below. A title search can miss an error that first appeared several turns later.',
          ],
        },
      ],
    },
    {
      id: 'practical-habits',
      title: 'How to search the text of old messages',
      content: [
        {
          type: 'paragraph',
          text: 'Check <code>agy --version</code> and <code>agy --help</code>. Google documents <a href="https://antigravity.google/docs/cli/agent-view/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Agent View</a> from version 1.6.0 and recommends 1.6.1 or later for startup fixes. On our Windows installation, 1.5.29 had the list and resume commands but did not show <code>agentview</code> in help.',
        },
        {
          type: 'paragraph',
          text: 'On a supported version, look for a port conflict in a workspace whose path contains <code>shop</code>.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'agy agentview "w:shop EADDRINUSE"',
        },
        {
          type: 'paragraph',
          text: 'In the Agent View list, press <code>/</code> to edit the search. Wait for message matches to appear. Remove <code>w:shop</code> if you are unsure of the path, or try <code>s:archived EADDRINUSE</code> if you archived the thread.',
        },
      ],
    },
    {
      id: 'where-it-lives',
      title: 'Where local Antigravity history can be found',
      content: [
        {
          type: 'paragraph',
          text: 'For the local format read by CodeAgentSwarm 2.6.0, conversation IDs appear under <code>~/.gemini/antigravity-cli/conversations/</code> as <code>&lt;id&gt;.db</code>. The reader also checks <code>brain/&lt;id&gt;/.system_generated/logs/</code> under the same CLI directory for JSONL transcripts. Formats can change between versions.',
        },
        {
          type: 'paragraph',
          text: 'A transcript alone may lack a reliable workspace path. Use the original CLI to identify the project before editing. Keep the directory intact while troubleshooting. Deleting <code>~/.gemini</code> can remove other data too.',
        },
      ],
    },
    {
      id: 'searchable-history',
      title: 'Search across Antigravity, Claude Code and Codex',
      content: [
        {
          type: 'paragraph',
          text: 'In CodeAgentSwarm 2.6.0, Conversation History searches Antigravity titles. Open a row to read its available messages. For a phrase buried in an Antigravity message, use Agent View on a supported CLI version.',
        },
        {
          type: 'paragraph',
          text: 'Try <code>EADDRINUSE</code> in the <a href="/en/guides/claude-code-history#session-finder" class="text-neon-cyan hover:text-neon-purple transition-colors">sample history</a>. Open the Antigravity row to see port 3000. That number only appears in the message, so a title search for <code>3000</code> misses it. If two servers are running, check your <a href="/en/guides/run-multiple-antigravity-cli-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">parallel sessions</a> before restarting either one.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does agy conversations list show the newest chats first?',
      answer: 'The default order is largest first, limited to 20. Use --limit 0 for the complete list or /resume in the original workspace for recent conversations.',
    },
    {
      question: 'Why does agy -c open the wrong conversation?',
      answer: 'It continues the most recent eligible conversation for the workspace. Check the directory and select the specific ID with agy --conversation ID.',
    },
    {
      question: 'Can I resume by a short conversation ID?',
      answer: 'Inside agy, /resume accepts a unique prefix. Use the complete ID if the prefix matches more than one saved conversation.',
    },
  ],
}

export default guide
