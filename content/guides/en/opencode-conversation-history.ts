import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'opencode-conversation-history',
    locale: 'en',
    title: 'How to list, search and resume OpenCode sessions',
    metaTitle: 'OpenCode history | List, search and resume sessions',
    metaDescription: 'Use opencode session list, --continue or --session to reopen a conversation. Check the project and worktree, find missing sessions and search by file name.',
    intro: `Run <code>opencode --continue</code> in your project to resume the last session. To pick an older one, run <code>opencode session list</code>, copy its ID and use <code>opencode --session ID</code>. If OpenCode is already open, enter <code>/sessions</code>.

When you have several checkouts, confirm the directory before asking the agent to edit a file.`,
    ctaText: 'Remember a file name but forgot which session changed it? Search for it in CodeAgentSwarm, filter by project and preview the conversation before reopening it.',
    ctaAgent: 'opencode',
    highlightedWords: ['OpenCode', 'sessions'],
    publishedAt: '2026-07-05',
    updatedAt: '2026-12-14',
    alternateSlug: 'historial-conversaciones-opencode',
    relatedSlug: 'run-multiple-opencode-sessions',
  },
  sections: [
    {
      id: 'what-is-opencode-history',
      title: 'Which command opens the right conversation?',
      content: [
        {
          type: 'table',
          headers: ['What you remember', 'What to use'],
          rows: [
            ['The last session', '<code>opencode --continue</code> or <code>opencode -c</code>'],
            ['A session title', '<code>opencode session list -n 10</code> in the project'],
            ['The exact ID', '<code>opencode --session ID</code> or <code>opencode -s ID</code>'],
            [
              'You already have the terminal interface open',
              '<code>/sessions</code> in <a href="https://opencode.ai/docs/cli/tui/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">OpenCode’s terminal interface</a>',
            ],
            [
              'A file mentioned in a message',
              '<a href="#searchable-history-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Search the conversation text</a> in CodeAgentSwarm.',
            ],
          ],
        },
      ],
    },
    {
      id: 'native-opencode-history',
      title: 'List sessions in the current project',
      content: [
        {
          type: 'paragraph',
          text: 'Run the following commands in your project directory. The list shows the most recently updated top-level sessions first. OpenCode 2 defaults to 100 results. Use <code>-n</code> to change the limit and <code>--format json</code> if you need to inspect the IDs outside the table.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `opencode session list -n 10
opencode session list -n 10 --format json`,
        },
        { type: 'heading', level: 3, id: 'opencode-resume-session', text: 'Resume a specific OpenCode session by ID' },
        {
          type: 'paragraph',
          text: 'Replace <code>ID</code> with the value you copied from the list. Use the same project folder where you ran the original session. If the ID is new, the CLI can start a fresh conversation with that ID, so a blank thread is a reason to double-check it.',
        },
        { type: 'code', language: 'bash', code: 'opencode --session ID' },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Use <code>opencode --help</code> and <code>opencode session list --help</code> to check the flags in your installed version. For a new task, enter <code>/new</code> in the terminal interface.',
        },
      ],
    },
    {
      id: 'the-problem',
      title: 'Why is a session missing from the list?',
      content: [
        {
          type: 'list',
          items: [
            '<strong>Different project.</strong> Return to the repository where you started. In Git, <code>git rev-parse --show-toplevel</code> prints the root of your current checkout.',
            '<strong>Different environment.</strong> A native Windows terminal and a WSL terminal can use different home directories. Return to the environment where you worked.',
            '<strong>Older session.</strong> Increase the limit with <code>opencode session list -n 200</code>.',
            '<strong>Child session.</strong> The list shows top-level sessions. Look for the parent conversation that asked the <a href="/en/guides/opencode-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">subagent</a> to do the work.',
          ],
        },
      ],
    },
    {
      id: 'searchable-history-codeagentswarm',
      title: 'Search OpenCode history in CodeAgentSwarm',
      content: [
        {
          type: 'paragraph',
          text: 'Imagine that checkout totals were rounded twice. Three conversations have similar titles and you only remember discussing <code>roundTotal</code>. Start with that exact term.',
        },
        {
          type: 'image',
          alt: 'Current conversation history with agent filters and sample conversations grouped by date',
          src: '/images/guides/history-browse-current.webp',
          caption: 'Sample conversations from several projects, grouped by date with agent and project indicators.',
          size: 'full',
        },
        { type: 'heading', level: 3, id: 'full-text-search', text: 'Search for a distinctive phrase' },
        {
          type: 'paragraph',
          text: 'Enter the function name, a file name or part of an error in Conversation History. A phrase from a message can find a conversation even when the title says only “Checkout bug”.',
        },
        { type: 'heading', level: 3, id: 'filter-by-project', text: 'Narrow the results by project' },
        {
          type: 'paragraph',
          text: 'Select the project that owns the checkout code. Compare the project path and date with the branch you meant to change.',
        },
        { type: 'heading', level: 3, id: 'across-agents', text: 'Check which agent had the discussion' },
        {
          type: 'paragraph',
          text: 'Filter by OpenCode first. If you also used <a href="/en/guides/claude-code-history" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a> or Codex on this bug, clear the agent filter and look for the same phrase in their indexed conversations.',
        },
        { type: 'heading', level: 3, id: 'resume-any-terminal', text: 'Preview the last exchange' },
        {
          type: 'paragraph',
          text: 'Check whether the agent proposed a fix or already applied it. The next step depends on the files in the working directory today.',
        },
      ],
    },
    {
      id: 'how-to-open-history',
      title: 'Open Conversation History from the workspace',
      content: [
        {
          type: 'paragraph',
          text: 'Select Conversation History in the top toolbar. Choose the project, find the conversation and open its preview. CodeAgentSwarm reads supported local OpenCode conversations, so start on the machine that holds that history.',
        },
        {
          type: 'image',
          alt: 'Conversation History button in the current List workspace toolbar',
          src: '/images/guides/history-button-current.webp',
          caption: 'Open Conversation History from the top toolbar in any workspace view. Sample sessions shown.',
          size: 'full',
        },
      ],
    },
    {
      id: 'resume-an-opencode-conversation',
      title: 'Reopen the session in the right folder',
      content: [
        {
          type: 'paragraph',
          text: 'Choose the CLI or Chat option offered for that conversation. Before requesting edits, check the project path. In a repository with <a href="/en/guides/run-multiple-opencode-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">several worktrees</a>, two folders can contain the same file on different branches.',
        },
        {
          type: 'image',
          alt: 'Conversation preview with the CLI and Chat reopening menu open',
          src: '/images/guides/history-reopen-current.webp',
          caption: 'After selecting a conversation, choose CLI or Chat when the agent supports it. Sample conversation shown.',
          size: 'full',
        },
      ],
    },
    {
      id: 'why-history-matters',
      title: 'Check the working tree after resuming',
      content: [
        {
          type: 'code',
          language: 'bash',
          code: `git status --short --branch
git diff --stat HEAD`,
        },
        {
          type: 'paragraph',
          text: 'The transcript describes what happened earlier. Git shows the branch and the changes that exist now. If the branch moved, ask the agent to read the current file before it continues.',
        },
      ],
    },
    {
      id: 'native-vs-codeagentswarm',
      title: 'When is the CLI enough?',
      content: [
        {
          type: 'paragraph',
          text: 'If you know the project and the session ID, the <a href="https://opencode.ai/docs/cli/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">OpenCode CLI</a> can take you straight back. When you remember the bug but have forgotten the project or agent, <a href="/en" class="text-neon-cyan hover:text-neon-purple transition-colors">CodeAgentSwarm</a> lets you search across local conversations before opening one.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'How do I resume the last OpenCode session?',
      answer: 'Run opencode --continue or opencode -c from the project directory. If you want an older conversation, list the sessions and copy its ID.',
    },
    {
      question: 'Where does OpenCode store conversation history?',
      answer: 'In a standard local setup, OpenCode uses a SQLite database named opencode.db in its data directory. On Linux the usual location is ~/.local/share/opencode/opencode.db unless XDG_DATA_HOME changes it. Use the CLI to read or export a session.',
    },
    {
      question: 'How can I export one session?',
      answer: 'Copy its ID and replace ID in opencode session export ID. The output is JSON and may contain private messages or code. Review it before sharing and check opencode session export --help for the options in your release.',
    },
  ],
}

export default guide
