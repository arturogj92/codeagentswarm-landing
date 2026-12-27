import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'run-multiple-claude-code-sessions',
    locale: 'en',
    title: 'Can You Run Multiple Claude Code Sessions at Once? Yes, Here\'s How',
    metaTitle: 'Run Multiple Claude Code Sessions in Parallel: 5 Ways (2026)',
    metaDescription: 'Yes: open another terminal and run claude. Compare five ways (tabs, claude agents, desktop app, tmux, CodeAgentSwarm), usage limits and how to avoid overwrites.',
    intro: `Yes. Open a second terminal, run <code>claude</code> again and you have two Claude Code sessions working at the same time. Each one keeps its own conversation.

They do share two things: your account's usage limits and, if you start them in the same folder, the files.

This guide compares five ways to run sessions in parallel, shows how to stop them overwriting each other and explains how many your plan can support. Checked against Anthropic's documentation on December 27, 2026, including the changes that came with Claude Opus 5.6.`,
    ctaText: 'Try running multiple Claude Code sessions with CodeAgentSwarm. Multiple terminals, one workspace, zero context switching.',
    ctaAgent: 'claude-code',
    highlightedWords: ['multiple sessions', 'Claude Code'],
    publishedAt: '2026-04-15',
    updatedAt: '2026-12-27',
    relatedSlug: 'claude-code-gui',
    alternateSlug: 'ejecutar-multiples-sesiones-claude-code',
  },
  sections: [
    {
      id: 'short-answer',
      title: 'The short answer: yes, you can',
      content: [
        {
          type: 'paragraph',
          text: 'Each terminal where you run <code>claude</code> is a separate <a href="https://code.claude.com/docs/en/overview" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a> session. One can review your login code while another writes API tests, and neither reads the other\'s conversation. This is what two sessions keep apart and what they share:',
        },
        {
          type: 'table',
          headers: ['What', 'Separate or shared', 'In practice'],
          rows: [
            ['Conversation', 'Separate', 'Each session has its own history and context window'],
            ['Model', 'Separate', '<code>claude --model sonnet</code> sets the model for that session only'],
            ['Files and Git branch', 'Shared in the same folder', 'Both sessions change the same files, unless you <a href="#avoid-overwrites" class="text-neon-cyan hover:text-neon-purple transition-colors">give each one a worktree</a>'],
            ['Usage limits', 'Shared by the account', 'Five busy sessions use up your plan about five times as fast as one'],
          ],
        },
        {
          type: 'paragraph',
          text: 'You can do the same with <a href="/en/guides/codex-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex CLI</a> and <a href="/en/guides/antigravity-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity CLI</a>, or <a href="/en/guides/ai-cli-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">run different agents side by side</a>. If you have not picked a main agent yet, the <a href="/en/guides/claude-code-vs-cursor-vs-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code vs Cursor vs Codex comparison</a> covers prices and strengths. Windows users can start with the <a href="/en/guides/claude-code-on-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code on Windows guide</a>.',
        },
        {
          type: 'paragraph',
          text: 'Several sessions working at once are often called a <a href="/en/guides/claude-code-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code agent swarm</a>, and that guide explains how they differ from subagents. If you use claude.ai in a browser, you can also <a href="/en/guides/run-multiple-claude-chats" class="text-neon-cyan hover:text-neon-purple transition-colors">open several Claude chats in separate tabs</a>.',
        },
        {
          type: 'paragraph',
          text: 'All your sessions can use the same login. To keep a personal and a work subscription open at the same time, follow the <a href="/en/guides/multiple-claude-code-accounts" class="text-neon-cyan hover:text-neon-purple transition-colors">multiple Claude Code and Codex accounts guide</a>.',
        },
      ],
    },
    {
      id: 'method-terminal-windows',
      title: 'Method 1: Terminal tabs or windows (free, basic)',
      content: [
        {
          type: 'paragraph',
          text: 'Open one tab per task, go to your project folder and start Claude Code in each. The <code>-n</code> option names the session, so you can find it again later.',
        },
        {
          type: 'code',
          language: 'bash',
          code: '# Terminal tab 1\ncd ~/my-project\nclaude -n login-review\n\n# Terminal tab 2\ncd ~/my-project\nclaude -n api-tests',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Pros',
          id: 'terminal-windows-pros',
        },
        {
          type: 'list',
          items: [
            'Free, with nothing else to install',
            'The same steps on macOS, Windows and Linux',
            'Closing a tab does not delete the conversation: <code>claude --resume</code> lists your saved sessions and lets you search them',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Cons',
          id: 'terminal-windows-cons',
        },
        {
          type: 'list',
          items: [
            'You have to open each tab to see how it is going',
            'Alerts depend on your terminal. Ghostty and Kitty show desktop notifications, iTerm2 does once you turn its alerts on, and most others stay silent <a href="https://code.claude.com/docs/en/terminal-config" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">until you configure them</a>',
            'Saved sessions are deleted after 30 days by default. The <code>cleanupPeriodDays</code> setting changes that',
            'Sessions in the same folder edit the same files',
          ],
        },
        {
          type: 'paragraph',
          text: 'Two or three tabs are easy to follow. With more, you spend time looking for the one that needs an answer.',
        },
      ],
    },
    {
      id: 'method-agent-view',
      title: 'Method 2: claude agents (built into Claude Code)',
      content: [
        {
          type: 'paragraph',
          text: 'Claude Code has its own screen for parallel work, called <a href="https://code.claude.com/docs/en/agent-view" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">agent view</a>. Run <code>claude agents</code> and type a task. Each prompt starts a new session in the background, and the list groups sessions by state, so you can see which ones are waiting for you.',
        },
        {
          type: 'code',
          language: 'bash',
          code: '# Open the list and type a task\nclaude agents\n\n# Or start a background session directly\nclaude --bg "investigate the flaky login test"\n\n# Inside a session you already have open\n/bg',
        },
        {
          type: 'paragraph',
          text: 'Press <code>Space</code> to read the latest output and reply from the list, or <code>Enter</code> to open the whole conversation. The left arrow takes you back when the prompt is empty.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Pros',
          id: 'agent-view-pros',
        },
        {
          type: 'list',
          items: [
            'Comes with Claude Code',
            'Sessions keep working after you close the terminal',
            'In a Git repository, each session you start from the list moves to its own worktree before it edits files',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Cons',
          id: 'agent-view-cons',
        },
        {
          type: 'list',
          items: [
            'It is a research preview, so commands and shortcuts may change',
            'Sessions open in other terminals do not appear until you run <code>/bg</code> in them',
            'Sessions run on your computer. They survive sleep, but stop when it shuts down',
            'Deleting a session also deletes the worktree Claude created for it, so commit your changes first',
            'It only lists Claude Code sessions',
          ],
        },
      ],
    },
    {
      id: 'method-desktop-app',
      title: 'Method 3: The Claude desktop app',
      content: [
        {
          type: 'paragraph',
          text: 'The <a href="https://code.claude.com/docs/en/desktop" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude desktop app</a> has a Code tab that lists your sessions in a sidebar. Press <code>Cmd+N</code> on macOS or <code>Ctrl+N</code> on Windows to start another one, and <code>Ctrl+Tab</code> to switch between them. You can also place two side by side.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Pros',
          id: 'desktop-app-pros',
        },
        {
          type: 'list',
          items: [
            'You do not need a terminal',
            'You get a system notification when a session you are not looking at finishes',
            'You can review the changes and preview your app in the same window',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Cons',
          id: 'desktop-app-cons',
        },
        {
          type: 'list',
          items: [
            'The Worktree option is off by default. Turn it on before you start a session that will edit code',
            'The Linux version is a beta for Ubuntu and Debian',
            'It only runs Claude',
          ],
        },
      ],
    },
    {
      id: 'method-tmux',
      title: 'Method 4: tmux or screen (free, advanced)',
      content: [
        {
          type: 'paragraph',
          text: '<a href="https://github.com/tmux/tmux/wiki" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">tmux</a> splits one terminal into panes, so you can watch several Claude Code sessions at the same time.',
        },
        {
          type: 'code',
          language: 'bash',
          code: '# Start a new tmux session\ntmux new-session -s coding\n\n# Split horizontally\ntmux split-window -h\n\n# Split the right pane vertically\ntmux split-window -v\n\n# You now have 3 panes. Run claude in each one',
        },
        {
          type: 'paragraph',
          text: 'You can detach from tmux, close the window and attach again later. Claude Code keeps running in the meantime.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Pros',
          id: 'tmux-pros',
        },
        {
          type: 'list',
          items: [
            'Free on macOS and Linux, and on Windows through WSL',
            'Several sessions on screen at once',
            'Sessions survive a closed window or a lost SSH connection',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Cons',
          id: 'tmux-cons',
        },
        {
          type: 'list',
          items: [
            'It takes a while to learn if you have never used it',
            'Desktop notifications need <code>set -g allow-passthrough on</code> and a compatible terminal. A pane in a window you are not viewing sends none',
            'Panes get cramped with more than three or four sessions',
            'Panes opened in the same folder edit the same files',
          ],
        },
        {
          type: 'paragraph',
          text: 'If you already use tmux every day, this is the easiest option to add. If you do not, the other four take less time to learn.',
        },
      ],
    },
    {
      id: 'method-codeagentswarm',
      title: 'Method 5: CodeAgentSwarm (visual, several agents)',
      content: [
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm is our desktop app for macOS, Windows and Linux. It runs several coding agents in one workspace and shows what each one is doing.',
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
          text: 'Claude Code next to other agents',
          id: 'parallel-agents',
        },
        {
          type: 'paragraph',
          text: 'Open Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI and Cline in any combination. Each session has its own conversation and project.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Titles, status and current activity',
          id: 'dynamic-titles',
        },
        {
          type: 'paragraph',
          text: 'Each session shows a title such as "Login review" or "API tests", its status and what the agent is doing right now. You can see which one needs an answer without opening them one by one. The <a href="/en/guides/claude-code-dashboard" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code dashboard guide</a> shows this view in detail.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Desktop notifications',
          id: 'desktop-notifications',
        },
        {
          type: 'paragraph',
          text: 'You get a native notification when a session finishes or needs your input, whatever terminal you normally use. The <a href="/en/guides/codeagentswarm-notifications" class="text-neon-cyan hover:text-neon-purple transition-colors">notification system guide</a> explains how to set them up.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Searchable conversation history',
          id: 'conversation-history',
        },
        {
          type: 'paragraph',
          text: 'Conversations from all your sessions go into one searchable history. You can find what a session did yesterday and resume it. More details in the <a href="/en/guides/claude-code-history" class="text-neon-cyan hover:text-neon-purple transition-colors">conversation history guide</a>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Built-in task board',
          id: 'task-board',
        },
        {
          type: 'paragraph',
          text: 'Create tasks on a kanban board, send each one to a terminal and follow its progress.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Permission controls with Turbo Mode',
          id: 'turbo-mode',
        },
        {
          type: 'paragraph',
          text: 'More sessions mean more permission prompts. With Turbo Mode you decide which actions are approved automatically and which still need your confirmation. See the <a href="/en/guides/claude-code-yolo-mode-explained" class="text-neon-cyan hover:text-neon-purple transition-colors">Turbo Mode guide</a> for the full setup.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Worktrees and file changes',
          id: 'conflict-awareness',
        },
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm can create a worktree for each session. It also shows the files each one changes in real time, so you notice when two sessions touch the same file. Learn more in the <a href="/en/guides/view-claude-code-changes-real-time" class="text-neon-cyan hover:text-neon-purple transition-colors">real-time changes guide</a>.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'To set it up step by step, follow the <a href="/en/guides/how-to-use-multiple-claude-code-terminals" class="text-neon-cyan hover:text-neon-purple transition-colors">complete multi-terminal guide</a>. To compare visual interfaces for Claude Code, see the <a href="/en/guides/claude-code-gui" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code GUI guide</a>.',
        },
      ],
    },
    {
      id: 'avoid-overwrites',
      title: 'How to stop sessions overwriting each other',
      content: [
        {
          type: 'paragraph',
          text: 'Two sessions in the same folder write to the same files on disk. Git does not step in at that point, because it only combines versions when you merge branches. If a file has changed and the text Claude wanted to edit is gone, it reads the file again, but the later edit can still undo the earlier one. Anthropic\'s advice for agents working in parallel is to <a href="https://code.claude.com/docs/en/agent-teams#avoid-file-conflicts" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">give each one different files</a>.',
        },
        {
          type: 'paragraph',
          text: 'When two tasks may touch the same files, start each session in its own <a href="https://code.claude.com/docs/en/worktrees" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Git worktree</a>. A worktree is another folder of the same repository, on its own branch. Claude Code creates it for you:',
        },
        {
          type: 'code',
          language: 'bash',
          code: '# Terminal tab 1\nclaude --worktree feature-auth\n\n# Terminal tab 2\nclaude --worktree fix-checkout',
        },
        {
          type: 'list',
          items: [
            'Run <code>claude</code> once in the project folder first and accept the trust question. Without that, <code>--worktree</code> stops with an error',
            'Install the dependencies in each worktree, because it is a fresh copy. List ignored files you need, such as <code>.env</code>, in a <code>.worktreeinclude</code> file and Claude Code copies them',
            'When both sessions finish, review and merge one branch at a time. If both changed the same lines, Git shows the conflict and you can ask Claude to help you resolve it',
          ],
        },
        {
          type: 'paragraph',
          text: 'To see exactly what a worktree isolates, run <a href="/en/guides/git-worktrees-for-ai-coding-agents#local-isolation-check" class="text-neon-cyan hover:text-neon-purple transition-colors">our two-worktree file isolation test</a>. It includes the results we observed and what to check before merging.',
        },
        {
          type: 'paragraph',
          text: 'Claude Code sessions on the same computer can also <a href="https://code.claude.com/docs/en/cross-session-messaging" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">send each other messages</a>. If one changes something another depends on, Claude can warn it.',
        },
      ],
    },
    {
      id: 'how-many-sessions',
      title: 'How many sessions can you run at once?',
      content: [
        {
          type: 'paragraph',
          text: 'Anthropic\'s documentation mentions no maximum for sessions on your own computer. Your plan usually sets the limit first, because every session spends from the same allowance: <a href="https://code.claude.com/docs/en/agent-view#limitations" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">ten agents in parallel use it up roughly ten times as fast as one</a>.',
        },
        {
          type: 'paragraph',
          text: 'As a starting point, Pro usually holds one session, Max two or three, and Ultra four or more. That is our estimate from the multipliers Anthropic publishes, and the <a href="/en/guides/claude-code-plans-and-pricing#parallel-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude pricing guide</a> explains it. Run <code>/usage</code> after a normal day to see your own figure.',
        },
        {
          type: 'paragraph',
          text: 'The model matters too. Opus 5.6 came out on December 21 and is now the default in Claude Code on Pro, Max, Ultra and Team. If you still see Opus 5.5, run <code>claude update</code>. Anthropic recommends <a href="https://code.claude.com/docs/en/costs#choose-the-right-model" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Opus for most coding and Sonnet, which costs less, for lighter, well-defined tasks</a>. You can choose one for each session:',
        },
        {
          type: 'code',
          language: 'bash',
          code: '# A refactor that touches many files\nclaude --model opus\n\n# Updating tests or documentation\nclaude --model sonnet',
        },
        {
          type: 'paragraph',
          text: 'The <code>--model</code> option applies only to the session you are starting. If you switch inside a session with <code>/model</code>, your choice also becomes the default for new ones.',
        },
      ],
    },
    {
      id: 'comparison',
      title: 'Quick comparison',
      content: [
        {
          type: 'paragraph',
          text: 'All five work with a paid Claude plan, and none charges extra per session. In CodeAgentSwarm, all Pro features are free during the open beta.',
        },
        {
          type: 'table',
          headers: ['Method', 'Separate files', 'Alerts', 'Other agents', 'Best for'],
          rows: [
            ['Terminal tabs', 'With <code>--worktree</code>', 'Depends on the terminal', 'Yes, one per tab', 'Two or three sessions now and then'],
            ['<code>claude agents</code>', 'Automatic in Git repositories', 'While the list is open, in compatible terminals', 'No', 'Long tasks in the background'],
            ['Claude desktop app', 'Optional, off by default', 'Yes', 'No', 'Working without a terminal'],
            ['tmux', 'With <code>--worktree</code>', 'After you configure them', 'Yes, one per pane', 'People who already use tmux'],
            ['CodeAgentSwarm', 'Can create a worktree per session', 'Yes', 'Yes', 'Several agents or projects every day'],
          ],
          caption: 'Claude Code features checked against the official documentation on December 27, 2026.',
        },
        {
          type: 'paragraph',
          text: 'If you need two sessions today, open another terminal tab. If you only use Claude and want to leave tasks running, try <code>claude agents</code>. CodeAgentSwarm makes more sense when you work with several agents or <a href="/en/guides/claude-code-project-switcher" class="text-neon-cyan hover:text-neon-purple transition-colors">switch between Claude Code projects</a> during the day.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Can I run two Claude Code sessions at once?',
      answer: 'Yes. Open a second terminal and run claude again. Each session has its own conversation and context. If both are going to edit the same project, start each one with claude --worktree and a different name so they work in separate folders.',
    },
    {
      question: 'Does running multiple Claude Code sessions cost more?',
      answer: 'There is no fee per session, but all of them spend from the same usage limits. Anthropic says ten agents in parallel use your quota roughly ten times as fast as one. If you pay by API key, you pay for the tokens of every session.',
    },
    {
      question: 'Can multiple Claude Code terminals work on the same project?',
      answer: 'Yes. They can share the folder if they only read code or edit different files. If their changes may overlap, run claude --worktree with a different name in each terminal. Each session then has its own folder and branch, and you merge the branches at the end.',
    },
    {
      question: 'What happens when two Claude Code sessions edit the same file?',
      answer: 'In the same folder, both write to the same file and the later change can undo the earlier one. Git does not warn you, because it only combines versions when you merge branches. With a worktree for each session, both versions are kept and Git shows any conflict when you merge.',
    },
    {
      question: 'Which model should I use for parallel sessions?',
      answer: 'Use Opus 5.6 for the hardest task and Sonnet 5.6 for smaller, well-defined ones, because it costs less. Start each session with claude --model opus or claude --model sonnet. The choice applies only to that session.',
    },
    {
      question: 'Do I lose the conversation if I close the terminal?',
      answer: 'No. Claude Code saves sessions on your computer. Run claude --continue to reopen the latest one in that folder, or claude --resume to choose from a list. By default, saved sessions are deleted after 30 days.',
    },
    {
      question: 'Can I mix Claude Code with Codex or Antigravity CLI?',
      answer: 'Yes. Open each agent in its own terminal. In CodeAgentSwarm you can also run them in the same workspace, together with OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI and Cline.',
    },
    {
      question: 'How many Claude Code sessions can I run at once?',
      answer: 'Anthropic\'s documentation mentions no maximum for sessions on your own computer. Your plan usually runs out first, because all sessions share its limits. Start with two, check /usage, and add another if you have room.',
    },
    {
      question: 'Is tmux better than CodeAgentSwarm for multiple terminals?',
      answer: 'It depends on how you work. tmux is free, splits any terminal into panes and is a good choice if you already know it. CodeAgentSwarm adds desktop notifications, searchable history, the current activity of each agent, a task board and the files each session changes.',
    },
  ],
}

export default guide
