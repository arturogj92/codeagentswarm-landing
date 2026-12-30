import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'run-multiple-opencode-sessions',
    locale: 'en',
    title: 'How to run multiple OpenCode sessions in parallel',
    metaTitle: 'Run multiple OpenCode sessions with Git worktrees',
    metaDescription: 'Start two OpenCode sessions in separate Git worktrees. Use two tabs, tmux or CodeAgentSwarm, check each branch and resume the right conversation.',
    intro: `Open two terminal tabs and run <code>opencode</code> in each. For two agents editing the same repository, create a <a href="#method-terminal-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Git worktree for each task</a> first. Each tab gets its own files and branch.

This example splits one checkout bug into a code fix and a regression test. You can try it with two local branches before you ask either session to write anything.`,
    ctaText: 'Open both worktrees in CodeAgentSwarm. You can see which session is waiting, review the files it touched and return to the test run without switching terminal windows.',
    ctaAgent: 'opencode',
    highlightedWords: ['OpenCode', 'parallel'],
    publishedAt: '2026-07-05',
    updatedAt: '2026-12-30',
    alternateSlug: 'ejecutar-multiples-sesiones-opencode',
    relatedSlug: 'opencode-conversation-history',
  },
  sections: [
    {
      id: 'short-answer',
      title: 'When do you need a separate working directory?',
      content: [
        {
          type: 'table',
          headers: ['What the sessions will do', 'Where to start them'],
          rows: [
            ['Read the same code and answer questions', 'Two tabs in the same folder can work if neither changes files.'],
            ['Edit different projects', 'One tab in each project directory.'],
            [
              'Change one repository independently',
              'One <a href="/en/guides/git-worktrees-for-ai-coding-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">Git worktree</a> per task.',
            ],
            [
              'Report back to one lead agent',
              'Use <a href="/en/guides/opencode-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode subagents</a> inside a parent session.',
            ],
          ],
        },
        {
          type: 'paragraph',
          text: 'By default, <a href="https://opencode.ai/docs/cli/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">OpenCode 2 clients share a background service</a>. Two conversations can still edit the same file. The <code>--standalone</code> flag starts a private server and leaves the working directory unchanged.',
        },
      ],
    },
    {
      id: 'method-terminal-windows',
      title: 'Start two OpenCode sessions with Git worktrees',
      content: [
        {
          type: 'paragraph',
          text: 'Start in the root of a Git repository with at least one commit. Confirm that the branch and directory names below are free. Both new worktrees start at <code>HEAD</code>, so uncommitted changes in the original folder stay there.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `git status --short --branch
git worktree list
git worktree add -b checkout-fix ../checkout-fix HEAD
git worktree add -b checkout-tests ../checkout-tests HEAD
git worktree list`,
        },
        {
          type: 'paragraph',
          text: 'Look for two new lines ending in <code>[checkout-fix]</code> and <code>[checkout-tests]</code>. The two directories initially share the same commit. Install project dependencies in each as needed. Git leaves ignored files such as local environment files in the original checkout.',
        },
        { type: 'heading', level: 3, id: 'first-tab', text: 'First tab, the fix' },
        { type: 'paragraph', text: 'From the original repository root, start the first session.' },
        { type: 'code', language: 'bash', code: 'opencode ../checkout-fix' },
        {
          type: 'paragraph',
          text: 'Give it one task. “Fix the double rounding of discounts in checkout totals. Only edit the calculation code. Tell me which files changed and how to verify the result.”',
        },
        { type: 'heading', level: 3, id: 'second-tab', text: 'Second tab, the regression test' },
        {
          type: 'paragraph',
          text: 'Open a second tab at the original repository root. Start the session in the other worktree.',
        },
        { type: 'code', language: 'bash', code: 'opencode ../checkout-tests' },
        {
          type: 'paragraph',
          text: 'Ask “Write a failing test for a discount rounded twice. Only edit tests. Show the failing assertion and the command you ran.” This session still sees the original bug, so a failing test gives you a useful starting point.',
        },
        { type: 'heading', level: 3, id: 'terminal-windows-cons', text: 'What two terminal windows still share' },
        {
          type: 'callout',
          variant: 'warning',
          content: 'If both sessions start a local server, choose different ports. Assign separate test databases when tests write data. Git worktrees share external services and can still produce merge conflicts.',
        },
      ],
    },
    {
      id: 'method-tmux',
      title: 'Keep both sessions available with tmux',
      content: [
        {
          type: 'paragraph',
          text: 'On Linux, macOS or WSL with <a href="https://github.com/tmux/tmux/wiki" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">tmux</a> installed, you can use two named windows instead of two tabs. Start in the original repository root after creating the worktrees. Skip this step if you already opened both sessions.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `tmux new-session -d -s checkout -n fix -c "$PWD/../checkout-fix"
tmux new-window -t checkout -n tests -c "$PWD/../checkout-tests"
tmux list-windows -t checkout -F '#{window_name} #{pane_current_path}'
tmux attach -t checkout`,
        },
        {
          type: 'paragraph',
          text: 'Check that <code>fix</code> and <code>tests</code> point to different folders. Run <code>opencode</code> in each window. If you disconnect while tmux is still running, use <code>tmux attach -t checkout</code> to return.',
        },
      ],
    },
    {
      id: 'method-codeagentswarm',
      title: 'Watch both worktrees in CodeAgentSwarm',
      content: [
        {
          type: 'paragraph',
          text: 'For a desktop view, add <code>checkout-fix</code> and <code>checkout-tests</code> as projects in <a href="/en" class="text-neon-cyan hover:text-neon-purple transition-colors">CodeAgentSwarm</a>. Open an OpenCode session in each. Check the folder shown for each project before sending the two prompts.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm in List mode with agents, statuses, current activities and project shortcuts',
          src: '/images/guides/workspace-list.webp',
          caption: 'The List view shows each session’s project, agent and status. These tasks are examples.',
        },
        { type: 'heading', level: 3, id: 'desktop-notifications', text: 'Handle a request in the right session' },
        {
          type: 'paragraph',
          text: 'If the test writer asks to edit the calculation, check the project name in the notification. Send that finding to the fix session and keep the test branch focused on reproducing the bug.',
        },
        { type: 'heading', level: 3, id: 'conversation-history', text: 'Return after closing a window' },
        {
          type: 'paragraph',
          text: 'Return to the worktree that started the task. Run <code>opencode session list</code>, <a href="/en/guides/opencode-conversation-history#native-opencode-history" class="text-neon-cyan hover:text-neon-purple transition-colors">find the right session ID</a> and check the folder before sending a prompt. In 2.7.0, <code>opencode --session ID</code> can create a session if the ID is unused. Do not guess it.',
        },
        {
          type: 'paragraph',
          text: 'If both terminals show similar titles, run these checks in each folder. Check the branch and full path against the task. If the CLI shows a chat that the desktop history omits, compare <a href="/en/guides/opencode-conversation-history#searchable-history-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode 1 and 2 history in CodeAgentSwarm</a>.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `git rev-parse --show-toplevel
git branch --show-current
opencode --version`,
        },
      ],
    },
    {
      id: 'comparison',
      title: 'Review both changes before combining them',
      content: [
        { type: 'heading', level: 3, id: 'file-diffs', text: 'Check the two branches from the original directory' },
        {
          type: 'code',
          language: 'bash',
          code: `git -C ../checkout-fix status --short --branch
git -C ../checkout-fix diff --stat HEAD
git -C ../checkout-tests status --short --branch
git -C ../checkout-tests diff --stat HEAD`,
        },
        {
          type: 'paragraph',
          text: 'Check <code>git status</code> for new, untracked test files that the diff may omit. Review each change, combine the branches using your normal workflow and rerun the same test. It should fail on the original code and pass with the fix. Keep both worktrees until their changes are saved.',
        },
        {
          type: 'paragraph',
          text: 'For the full set of worktree commands, see the <a href="https://git-scm.com/docs/git-worktree" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">Git documentation</a>. If you use another CLI for the review, the same directory split works with <a href="/en/guides/run-multiple-claude-code-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">parallel Claude Code sessions</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Can two OpenCode sessions run in the same directory?',
      answer: 'Yes. Both sessions see the same files, including uncommitted edits. Separate worktrees are useful when both sessions need to write independently.',
    },
    {
      question: 'Do I need separate OpenCode accounts for multiple sessions?',
      answer: 'You can start multiple sessions with one configured provider. Its usage limits and billing still apply across the requests. A second terminal does not add quota.',
    },
    {
      question: 'Does --standalone keep one session from changing another session’s files?',
      answer: 'No. It starts a private OpenCode server. To separate edits, open a different working directory for each task.',
    },
  ],
}

export default guide
