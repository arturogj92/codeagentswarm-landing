import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'opencode-conversation-history',
    locale: 'en',
    title: 'How to list, find and resume OpenCode sessions',
    metaTitle: 'OpenCode history | List and resume missing sessions',
    metaDescription: 'Find an OpenCode session by ID, switch projects in /sessions and check why a conversation appears in the CLI but is missing in CodeAgentSwarm 2.6.0.',
    intro: `Run <code>opencode session list</code> in the project, copy the session ID and run <code>opencode --session ID</code>. If OpenCode is already running, enter <code>/sessions</code>. In OpenCode 2, Ctrl+A in that list switches between the current directory and all projects.

<a href="#the-problem" class="text-neon-cyan hover:text-neon-purple transition-colors">Missing from the list?</a> · <a href="#searchable-history-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode 1 and 2 compatibility</a>`,
    ctaText: 'When running two OpenCode sessions in CodeAgentSwarm, keep their projects visible and review the diff in each working folder. Use the native picker for OpenCode 2 history in version 2.6.0.',
    ctaAgent: 'opencode',
    highlightedWords: ['OpenCode', 'sessions'],
    publishedAt: '2026-07-05',
    updatedAt: '2026-12-30',
    alternateSlug: 'historial-conversaciones-opencode',
    relatedSlug: 'run-multiple-opencode-sessions',
  },
  sections: [
    {
      id: 'what-is-opencode-history',
      title: 'Which OpenCode command reopens a chat?',
      content: [
        {
          type: 'table',
          headers: ['What you remember', 'Where to start'],
          rows: [
            ['Last session', '<code>opencode --continue</code>'],
            ['Title or approximate date', '<code>opencode session list -n 20</code>'],
            ['Exact ID', '<code>opencode --session ID</code>'],
            ['Another project', '<code>/sessions</code> then Ctrl+A in <a href="https://opencode.ai/docs/cli/tui/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode 2</a>'],
            ['Session in another app', '<a href="#searchable-history-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Check which history your reader can access</a>'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Use <code>--continue</code> only when the last conversation is the one you want. If two terminals were active, an ID lets you choose deliberately.',
        },
      ],
    },
    {
      id: 'native-opencode-history',
      title: 'List recent sessions in the current project',
      content: [
        {
          type: 'paragraph',
          text: 'Both major versions use the same executable name. Start with the version and the session list. The JSON form is useful when a narrow terminal cuts off an ID.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `opencode --version
opencode session list --max-count 20 --format json`,
        },
        {
          type: 'paragraph',
          text: 'The list flags appear in Windows help for 1.18.23 and 2.7.0. In 2.7.0, <code>opencode session list</code> defaults to the newest 100 top-level sessions in the project. Check the <a href="https://opencode.ai/docs/cli/commands/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">command reference</a> for your version.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'archived-or-child',
          text: 'Does the list include archived sessions and subagents?',
        },
        {
          type: 'paragraph',
          text: 'We tested the Windows CLI 2.7.0 using a private server and synthetic records in an isolated profile. The project had two active top-level sessions, one archived top-level session and one newer child session.',
        },
        {
          type: 'table',
          headers: ['Check', 'What appeared'],
          rows: [
            ['List the four records', 'Three results. The archived session appeared and the child was omitted.'],
            ['<code>opencode session list -n 1</code>', 'The archived session. It was the newest top-level record.'],
            ['Repeat with 106 top-level sessions', 'The default returned 100. With <code>--max-count 125</code> all 106 appeared. The child still did not appear.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'To recover a subagent report, open the parent conversation first. To find an older top-level session in the same project, increase the list limit. Check IDs privately before exporting or resuming.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'opencode-resume-session',
          text: 'Resume a specific OpenCode session by ID',
        },
        {
          type: 'paragraph',
          text: 'Replace <code>ID</code> with the complete value from the list, including its prefix. Run this from the original directory.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'opencode --session ID',
        },
        {
          type: 'paragraph',
          text: 'If an empty chat appears, stop before sending a prompt. The <a href="https://github.com/anomalyco/opencode/blob/dev/packages/cli/src/commands/commands.ts" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode 2 command definition</a> allows a new session to be created for an unused ID. Check the ID and server again.',
        },
      ],
    },
    {
      id: 'the-problem',
      title: 'Why is an OpenCode session missing?',
      content: [
        {
          type: 'list',
          items: [
            '<strong>Wrong directory.</strong> In OpenCode 2, widen the project list with Ctrl+A inside <code>/sessions</code>. Use <code>git worktree list</code> to identify other checkouts of the same repository.',
            '<strong>Different environment.</strong> Native <a href="/en/guides/opencode-on-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Windows</a> and <a href="/en/guides/opencode-on-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Linux or WSL</a> can have separate data directories. Return to the shell that started the session.',
            '<strong>Another server.</strong> OpenCode 2 normally connects to a background service. If you specified a server, check the original connection. Use <code>opencode session --help</code> to check its server options.',
            '<strong>Scripted run.</strong> A run started with <code>opencode run --archived</code> can be absent from the inbox. In our 2.7.0 test the CLI still listed a top-level session marked as archived.',
            '<strong>Child session.</strong> Look for the parent chat that asked a <a href="/en/guides/opencode-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">subagent</a> to do the work.',
          ],
        },
      ],
    },
    {
      id: 'searchable-history-codeagentswarm',
      title: 'Why the CLI shows a session that CodeAgentSwarm 2.6.0 misses',
      content: [
        {
          type: 'paragraph',
          text: '<strong>For OpenCode 2 history, use the native session list with this release of CodeAgentSwarm.</strong> The 2.6.0 local reader looks for the older OpenCode session tables. The CLI can still find a new conversation that this reader cannot see.',
        },
        {
          type: 'paragraph',
          text: 'We ran the 2.6.0 reader against three temporary SQLite databases. We put a fictional tax question in the version 1 tables and a shipping question in the version 2 tables. For each match we checked the ID, working folder and first message.',
        },
        {
          type: 'table',
          headers: ['Test data', 'What the 2.6.0 reader returned'],
          rows: [
            ['OpenCode 1 only', 'Tax conversation'],
            ['OpenCode 2 only', 'No conversations'],
            ['Both sets of tables', 'Tax conversation only'],
          ],
        },
        {
          type: 'paragraph',
          text: 'This test covers the reader with synthetic data. It does not measure a full migration. Before changing versions, keep a backup and follow the <a href="https://opencode.ai/docs/migrate-v1/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode migration guide</a>. Leave the database intact while checking the native session list.',
        },
      ],
    },
    {
      id: 'how-to-open-history',
      title: 'Find a conversation from a supported local history',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'full-text-search',
          text: 'Search the title, then read the transcript',
        },
        {
          type: 'paragraph',
          text: 'Open Conversation History from the top toolbar. In 2.6.0 the search checks OpenCode 1 titles. If you remember a filename mentioned only in the messages, find the title first and open the preview. The <a href="/en/guides/claude-code-history#session-finder" class="text-neon-cyan hover:text-neon-purple transition-colors">interactive search example</a> includes an OpenCode 1 chat with <code>shipping.cjs</code> in the title of a tutorial.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'filter-by-project',
          text: 'Check the project',
        },
        {
          type: 'paragraph',
          text: 'Narrow the results to the project that owns the code. Check whether the session refers to a local checkout, a second worktree or documentation.',
        },
        {
          type: 'image',
          alt: 'Conversation list showing sample project and agent labels',
          src: '/images/guides/history-browse-current.webp',
          caption: 'Read the project name and the matching message together.',
          size: 'full',
        },
        {
          type: 'heading',
          level: 3,
          id: 'across-agents',
          text: 'Clear the agent filter to find the test',
        },
        {
          type: 'paragraph',
          text: 'When Codex wrote the test and OpenCode documented the behavior, the same filename can match a Codex message and an OpenCode 1 title.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'resume-any-terminal',
          text: 'Review the previous result',
        },
        {
          type: 'paragraph',
          text: 'Read the last command and its output. A suggested change in the conversation may still be missing from the files.',
        },
      ],
    },
    {
      id: 'resume-an-opencode-conversation',
      title: 'Reopen a session without mixing worktrees',
      content: [
        {
          type: 'paragraph',
          text: 'When the desktop history shows the right conversation, choose the available opening mode. For an OpenCode 2 session in CodeAgentSwarm 2.6.0, use <code>opencode --session ID</code> in the correct terminal.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'why-history-matters',
          text: 'Check the branch before editing',
        },
        {
          type: 'code',
          language: 'bash',
          code: `git rev-parse --show-toplevel
git status --short --branch
git worktree list`,
        },
        {
          type: 'paragraph',
          text: 'If the repository has <a href="/en/guides/run-multiple-opencode-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">two active working folders</a>, compare their paths with the saved session. Resuming a chat does not restore an earlier Git state.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'native-vs-codeagentswarm',
          text: 'Export one conversation for review',
        },
        {
          type: 'paragraph',
          text: 'For a private export in OpenCode 2, replace <code>ID</code> in <code>opencode session export ID --sanitize</code>. In our 2.7.0 test on a synthetic session without messages, this hid the title and directory. Session and project IDs remained. Review every field and the actual messages before sharing anything.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'How do I resume the last OpenCode session?',
      answer: 'Use opencode --continue or opencode -c. If you have been switching projects, pick the right ID with opencode session list first.',
    },
    {
      question: 'Where does CodeAgentSwarm look for the OpenCode database?',
      answer: 'In 2.6.0 the local reader looks under XDG_DATA_HOME or, by default, ~/.local/share/opencode/opencode.db. A remote server can hold its data elsewhere. Use the CLI to read sessions.',
    },
    {
      question: 'Can OpenCode 1 and 2 use the same command?',
      answer: 'Yes. Run opencode --version in the terminal that launched the task. The result tells you which version that shell resolves.',
    },
  ],
}

export default guide
