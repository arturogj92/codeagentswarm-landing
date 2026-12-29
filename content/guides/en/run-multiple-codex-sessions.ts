import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'run-multiple-codex-sessions',
    locale: 'en',
    title: 'How to Run Multiple Codex CLI Sessions at Once',
    metaTitle: 'How to Run Multiple Codex CLI Sessions at Once (3 Methods, 2026)',
    metaDescription: 'Open two Codex CLI sessions, give each a Git worktree, switch with codex agents and resume the right conversation by ID. Compare tabs, tmux and a desktop app.',
    intro: 'Open two terminal tabs in your Git repository. Run <code>codex --worktree</code> in each for independent edits or <code>codex</code> in each to share the same files. In current releases, <code>codex agents</code> lets you switch sessions. Use <code>codex resume</code> to reopen a saved conversation.',
    ctaText: 'Open two Codex projects in CodeAgentSwarm. Use the project name and the diff to check which session is asking for approval.',
    ctaAgent: 'codex',
    highlightedWords: ['multiple Codex CLI sessions', 'at once'],
    publishedAt: '2026-06-07',
    updatedAt: '2026-12-29',
    alternateSlug: 'ejecutar-multiples-sesiones-codex',
    relatedSlug: 'codex-agent-swarm',
  },
  sections: [
    {
      id: 'short-answer',
      title: 'Check which commands your version supports',
      content: [
        {
          type: 'paragraph',
          text: 'The local CLI help for Codex 0.177.4 on Windows lists <code>--worktree</code>, <code>-C</code>, <code>agents</code>, <code>resume</code> and <code>fork</code>. Compare your installation with the <a href="https://learn.chatgpt.com/docs/cli/reference" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex CLI reference</a>. If the first command is missing, start with the <a href="/en/guides/how-to-use-codex-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">installation guide</a>.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `codex --version
codex --help
codex resume --help`,
        },
        {
          type: 'table',
          headers: ['What you need', 'Command', 'What it does'],
          rows: [
            ['Fresh conversation', '<code>codex</code>', 'Starts in the current folder'],
            ['New isolated edits', '<code>codex --worktree</code>', 'Creates a managed Git worktree for a new local session'],
            ['An existing folder', '<code>codex -C ../docs-copy</code>', 'Starts in a directory you already created'],
            ['Switch active threads', '<code>codex agents</code>', 'Opens the command center'],
            ['Return to saved work', '<code>codex resume</code>', 'Opens the conversation picker'],
            ['Try a different approach', '<code>codex fork</code>', 'Starts a new thread from a previous one'],
          ],
        },
        {
          type: 'paragraph',
          text: 'If you want one thread to delegate research and collect a single answer, see <a href="/en/guides/codex-agent-swarm#review-prompt" class="text-neon-cyan hover:text-neon-purple transition-colors">this two-subagent review</a>.',
        },
      ],
    },
    {
      id: 'method-terminal-windows',
      title: 'Method 1. Start two named worktrees in terminal tabs',
      content: [
        {
          type: 'paragraph',
          text: 'Choose this path when you need stable directory names or your CLI lacks <code>--worktree</code>. Start in a Git repository with a commit and unused branch and directory names. Both folders start at the current commit. Uncommitted changes stay in the original folder.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `git worktree add -b docs-copy ../docs-copy HEAD
git worktree add -b api-review ../api-review HEAD
git worktree list`,
        },
        {
          type: 'heading',
          level: 3,
          id: 'terminal-windows-pros',
          text: 'Start one session from each tab',
        },
        {
          type: 'paragraph',
          text: 'In the first tab, run the following command from the original directory. Ask Codex to fix a stale example in the README.',
        },
        {
          type: 'code',
          language: 'shell',
          code: 'codex -C ../docs-copy',
        },
        {
          type: 'paragraph',
          text: 'Open another tab at the original directory. Ask this session to check the API signature at the same commit without editing files.',
        },
        {
          type: 'code',
          language: 'shell',
          code: 'codex -C ../api-review',
        },
        {
          type: 'heading',
          level: 3,
          id: 'terminal-windows-cons',
          text: 'Check that the two sessions are really separate',
        },
        {
          type: 'code',
          language: 'shell',
          code: `git -C ../docs-copy status --short --branch
git -C ../api-review status --short --branch`,
        },
        {
          type: 'paragraph',
          text: 'Run these checks in a shell at the original root. Expect <code>docs-copy</code> and <code>api-review</code>. If both sessions edit the same folder, a checkout or generated file can affect both. Even separate worktrees can use the same local port or database.',
        },
      ],
    },
    {
      id: 'resume-by-id',
      title: 'How to resume the right Codex session',
      content: [
        {
          type: 'paragraph',
          text: 'By default the picker filters by working directory. Return to the original worktree or run this command to include other directories. Check the directory and title together.',
        },
        {
          type: 'code',
          language: 'shell',
          code: 'codex resume --all',
        },
        {
          type: 'paragraph',
          text: 'If you have the saved ID, replace <code>SESSION_ID</code> in <code>codex resume SESSION_ID</code>. Choose <code>codex fork SESSION_ID</code> for a different conversation based on that thread. With multiple sessions, <code>--last</code> can pick a different task than the one you had in mind.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Conversation history and working files have different lifetimes. Before removing a worktree, inspect its changes and save what you need in Git. Resuming a thread does not restore deleted files.',
        },
      ],
    },
    {
      id: 'method-tmux',
      title: 'Method 2. Keep two terminal windows open with tmux',
      content: [
        {
          type: 'paragraph',
          text: 'On Linux, macOS or WSL with <a href="https://man.openbsd.org/tmux" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">tmux</a>, use the two existing folders from method 1. Run this from the original root outside tmux with an unused session name.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `tmux new-session -d -s docs-check -n docs -c "$PWD/../docs-copy"
tmux new-window -t docs-check -n api -c "$PWD/../api-review"
tmux attach-session -t docs-check`,
        },
        {
          type: 'heading',
          level: 3,
          id: 'tmux-pros',
          text: 'Return to a running session',
        },
        {
          type: 'paragraph',
          text: 'Run <code>codex</code> in each window. If you detach, use the last command again while the tmux server and host are still running. After a reboot, look for the saved conversation with <code>codex resume</code>.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'tmux-cons',
          text: 'Diagnose a missing alert',
        },
        {
          type: 'paragraph',
          text: 'Codex can emit terminal alerts when a turn ends or approval is needed. In the <a href="https://learn.chatgpt.com/docs/config-file/config-advanced" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex notification settings</a>, check <code>tui.notifications</code> and <code>tui.notification_condition</code>. Test outside tmux first. The terminal, focus state and multiplexer can affect delivery.',
        },
      ],
    },
    {
      id: 'method-codeagentswarm',
      title: 'Method 3. Track projects in CodeAgentSwarm',
      content: [
        {
          type: 'paragraph',
          text: 'Add <code>docs-copy</code> and <code>api-review</code> as separate projects. Start a Codex session in each. Name one “Update README” and the other “Check API”. You can also use <a href="/en/guides/run-multiple-claude-code-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a> for the review.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm in List mode with agents, statuses, current activities and project shortcuts',
          src: '/images/guides/workspace-list.webp',
          caption: 'CodeAgentSwarm List view: each session shows its agent, status and current activity. Sample tasks shown.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'six-terminals',
          text: 'Follow a change across both projects',
        },
        {
          type: 'list',
          items: [
            '<span id="dynamic-titles" class="scroll-mt-24">Read the project name and current activity.</span> Both sessions may be using the same model.',
            '<span id="desktop-notifications" class="scroll-mt-24">Open the session that requested approval.</span> Confirm that the proposed command belongs to its task.',
            '<span id="conversation-history" class="scroll-mt-24">Search the saved conversation</span> for the method name and find the signature the reviewer checked.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          id: 'task-board',
          text: 'Close the review when the evidence matches',
        },
        {
          type: 'paragraph',
          text: 'Use a Kanban card to record the example, the expected signature and the commit under review. <span id="turbo-mode" class="scroll-mt-24">Keep the reviewer’s permissions narrow.</span> <span id="file-diffs" class="scroll-mt-24">Inspect both diffs.</span> Only the docs project should have changed. The <a href="/en/guides/codex-gui#review-a-commit" class="text-neon-cyan hover:text-neon-purple transition-colors">visual review example</a> walks through a commit check.',
        },
      ],
    },
    {
      id: 'comparison',
      title: 'Which setup fits your workflow?',
      content: [
        {
          type: 'table',
          headers: ['Need', 'First choice'],
          rows: [
            ['<span id="compare-cost" class="scroll-mt-24">Shared quota</span>', 'All sessions on a plan can consume the same <a href="/en/guides/codex-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex allowance</a>.'],
            ['<span id="compare-setup" class="scroll-mt-24">Two local tasks</span>', 'Start with tabs and <code>--worktree</code>.'],
            ['<span id="compare-notifications" class="scroll-mt-24">Turn alerts</span>', 'Check native terminal support before adding another tool.'],
            ['<span id="compare-history" class="scroll-mt-24">One saved conversation</span>', 'Use <code>codex resume --all</code> and confirm the folder.'],
            ['<span id="compare-supervision" class="scroll-mt-24">Multiple providers</span>', 'Use CodeAgentSwarm to compare project changes and pending requests.'],
            ['<span id="compare-learning" class="scroll-mt-24">Reconnecting over SSH</span>', 'Use tmux if the remote host stays up.'],
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Can I open two Codex sessions in one repository?',
      answer: 'Yes. Two sessions in the same folder share files. Start each with codex --worktree or run codex -C in two existing Git worktrees to separate edits.',
    },
    {
      question: 'How do I switch between active Codex CLI sessions?',
      answer: 'Run codex agents in a current release with the shared server, or use your terminal tabs. For saved conversations in other folders, use codex resume --all.',
    },
    {
      question: 'Does closing my terminal erase the chat?',
      answer: 'Codex can reopen locally saved conversations. Check the account, working directory and saved thread ID. An ephemeral session may have no saved history.',
    },
    {
      question: 'Does a new Codex session come with extra usage?',
      answer: 'Opening another terminal does not raise an account limit. Check usage on the account or API billing source each session uses.',
    },
  ],
}

export default guide
