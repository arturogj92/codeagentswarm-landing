import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'kimi-code-conversation-history',
    locale: 'en',
    title: 'How to find, name and resume Kimi Code sessions',
    metaTitle: 'Kimi Code history | Choose, name and resume a session',
    metaDescription: 'Open the Kimi session picker, name a chat with /title, check the project and see what the CLI includes when you export a session.',
    intro: 'Run <code>kimi --session</code> to choose a saved conversation. Use <code>kimi --continue</code> to reopen the last session in this working directory. Inside an idle Kimi Code session, enter <code>/sessions</code> or <code>/resume</code>.',
    ctaText: 'Give the Kimi session a clear title. In CodeAgentSwarm, find it by project and compare it with the local Codex or Claude Code conversation about the same change.',
    ctaAgent: 'kimi-code',
    highlightedWords: ['Kimi Code', 'history', 'resume'],
    publishedAt: '2026-07-18',
    updatedAt: '2026-12-30',
    alternateSlug: 'historial-conversaciones-kimi-code',
    relatedSlug: 'run-multiple-kimi-code-sessions',
  },
  sections: [
    {
      id: 'quick-answer',
      title: 'The last session or a specific ID?',
      content: [
        {
          type: 'table',
          headers: ['Goal', 'Command'],
          rows: [
            ['Choose a session', '<code>kimi --session</code>'],
            ['Resume a saved ID', '<code>kimi --session ID</code>'],
            ['Last session in this folder', '<code>kimi --continue</code>'],
            ['Set a useful title inside Kimi', '<code>/title shipping-threshold</code>'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Replace <code>ID</code> with the saved identifier. The options were checked with Kimi Code 0.36.1 help on Windows and the <a href="https://www.kimi.com/code/docs/en/kimi-code-cli/guides/sessions.html" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Kimi session documentation</a>.',
        },
      ],
    },
    {
      id: 'resume-flags',
      title: 'Why does --continue open a different conversation?',
      content: [
        {
          type: 'paragraph',
          text: 'The working directory determines which session is most recent. A second checkout can have a different last conversation. Compare <code>git worktree list</code> with your current folder and use the selector in the original one. Use either <code>--continue</code> or <code>--session</code> in a single command.',
        },
      ],
    },
    {
      id: 'name-with-title',
      title: 'Use /title before switching projects',
      content: [
        {
          type: 'paragraph',
          text: 'When the agent is idle, give the chat a short, distinctive title like <code>/title shipping-threshold-5000</code>. Run <code>/title</code> without arguments to confirm it. If you have <a href="/en/guides/run-multiple-kimi-code-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">two Kimi sessions</a>, include the task or test name in each title.',
        },
      ],
    },
    {
      id: 'where-history-lives',
      title: 'Where Kimi Code keeps local conversations',
      content: [
        {
          type: 'paragraph',
          text: 'Check <code>$KIMI_CODE_HOME/sessions/</code>, normally <code>~/.kimi-code/sessions/</code>. Kimi groups sessions by working directory. At the profile root, <code>session_index.jsonl</code> maps session IDs to their directories.',
        },
        {
          type: 'list',
          items: [
            '<code>state.json</code> records session details such as the title.',
            '<code>agents/main/wire.jsonl</code> records events for the main agent. Subagents can have their own files.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Leave these files intact. If you moved a repository, check the original path and user profile before trying to recover a chat.',
        },
      ],
    },
    {
      id: 'where-it-hurts',
      title: 'What a Kimi export includes',
      content: [
        {
          type: 'paragraph',
          text: 'Check <code>kimi export --help</code> before exporting. A session ZIP can include diagnostic logs. The documented <code>--no-include-global-log</code> option excludes the global log, but session data can still contain private prompts and code. Review it locally.',
        },
      ],
    },
    {
      id: 'searchable-history-codeagentswarm',
      title: 'What CodeAgentSwarm searches for Kimi Code',
      content: [
        {
          type: 'paragraph',
          text: 'In CodeAgentSwarm 2.6.0, use Conversation History to filter by project and look up the displayed title. A match for <code>shipping-threshold-5000</code> can lead to the right session. The number 490 mentioned later in a Kimi reply will not match a title that omits it.',
        },
        {
          type: 'paragraph',
          text: 'Open the result to read the available messages. See <a href="/en/guides/claude-code-history#search-coverage" class="text-neon-cyan hover:text-neon-purple transition-colors">search support for all 12 agents</a> for the differences between title and message search.',
        },
      ],
    },
    {
      id: 'native-vs-codeagentswarm',
      title: 'Before asking Kimi to continue',
      content: [
        {
          type: 'paragraph',
          text: 'Read the last result, then check <code>git status --short --branch</code>. A resumed session can describe a change that a teammate has already committed or reverted. For a first run in a fresh checkout, follow the <a href="/en/guides/how-to-use-kimi-code" class="text-neon-cyan hover:text-neon-purple transition-colors">Kimi setup guide</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Can I choose a Kimi session without knowing the ID?',
      answer: 'Yes. Run kimi --session without an argument or use /sessions inside Kimi while the agent is idle.',
    },
    {
      question: 'Does changing the title move the session to another project?',
      answer: 'No. A title helps identify the conversation. Check the original working directory when you resume it.',
    },
  ],
}

export default guide
