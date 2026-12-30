import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'claude-squad-vs-codeagentswarm',
    locale: 'en',
    title: 'Claude Squad vs CodeAgentSwarm | tmux or desktop?',
    metaTitle: 'Claude Squad vs CodeAgentSwarm | tmux or desktop?',
    metaDescription: 'Compare Claude Squad in tmux with CodeAgentSwarm on the desktop. Check Git worktrees, Windows support and how each tool handles a waiting agent.',
    intro: `Claude Squad runs separate agent sessions in tmux. If you already work over SSH, you can stay in that terminal. CodeAgentSwarm gives you a desktop view of sessions, approvals and changes across projects on macOS, Windows and Linux.

We build CodeAgentSwarm. Try one task in each tool and check how you find it after reconnecting.`,
    ctaText: 'Open two sessions in CodeAgentSwarm and leave one waiting for approval. Check whether the desktop alert and project list help you get back to it.',
    ctaAgent: 'comparison',
    highlightedWords: ['Claude Squad', 'CodeAgentSwarm'],
    publishedAt: '2026-07-26',
    updatedAt: '2026-12-29',
    alternateSlug: 'claude-squad-vs-codeagentswarm',
  },
  sections: [
    {
      id: 'bluf',
      title: 'The one-sentence difference',
      content: [
        {
          type: 'paragraph',
          text: 'Claude Squad manages multiple AI coding agents inside your terminal, while CodeAgentSwarm gives the same parallelism a desktop app with notifications, searchable conversation history across agents and a kanban board.',
        },
        {
          type: 'paragraph',
          text: 'Everything else follows from that. One is a terminal application you run with a keystroke over SSH, the other is a window you keep open on a second monitor. If you want the wider category view first, read <a href="/en/guides/best-tools-to-run-multiple-ai-coding-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">the best tools to run multiple AI coding agents</a>, and the <a href="/en/guides/ai-cli-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">AI CLI agent swarm</a> guide explains the workflow itself.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'We build CodeAgentSwarm. We checked the public <a href="https://github.com/smtg-ai/claude-squad" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">Claude Squad repository</a> on December 29, 2026. Other product details retain their original review date unless a newer source is cited.',
        },
      ],
    },
    {
      id: 'what-is-claude-squad',
      title: 'What Claude Squad is',
      content: [
        {
          type: 'paragraph',
          text: '<a href="https://smtg-ai.github.io/claude-squad/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Squad</a> is a terminal application that manages multiple AI terminal agents. Its current <a href="https://github.com/smtg-ai/claude-squad" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">README</a> names Claude Code, Codex, Gemini and Aider, its GitHub description also mentions OpenCode and Amp, and its program flag or named profiles can launch arbitrary local commands per session.',
        },
        {
          type: 'paragraph',
          text: 'The README documents how it works under the hood: tmux to create an isolated terminal session for each agent, git worktrees so each session works on its own branch, and a text UI to move between them. You install it with Homebrew or a shell script, it lands as the <code>cs</code> binary, and tmux plus the GitHub CLI are listed as prerequisites. The latest release also ships Windows binaries, but the install docs do not cover Windows and the install script tells Windows users to install tmux via WSL.',
        },
        {
          type: 'list',
          items: [
            'Open source under AGPL-3.0, about 9,000 stars on GitHub (9,030 on December 29, 2026)',
            'Latest release (v1.0.20) on August 20, 2026, and last commit on November 13, 2026',
            'One tmux session and one Git worktree per task to keep concurrent file edits separate',
            'A diff tab to review changes, plus keys to commit, push, pause and resume a session',
            'A background auto-accept mode (the experimental autoyes flag) for agents that keep asking for confirmation',
            'Free, with no account and no server component',
          ],
        },
        {
          type: 'paragraph',
          text: 'That is a genuinely good design for people who already work in the terminal. There is nothing to install beyond a binary, it runs on the machine where your code lives, and the whole thing is auditable because the source is public.',
        },
      ],
    },
    {
      id: 'what-is-codeagentswarm',
      title: 'What CodeAgentSwarm is',
      content: [
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm is a desktop workspace to run and supervise multiple AI coding agents in parallel. It runs on macOS, Windows and Linux, each terminal inside it is a real agent process, and you choose the agent per terminal: Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI and Cline.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm in List mode with agents, statuses, current activities and project shortcuts',
          src: '/images/guides/workspace-list.webp',
          caption: 'CodeAgentSwarm List view: each session shows its agent, status and current activity. Sample tasks shown.',
        },
        {
          type: 'list',
          items: [
            'Desktop notifications when an agent finishes or stops to ask you something',
            'Searchable conversation history across all twelve agents and capability-aware resume from any entry',
            'Per-terminal live file diffs, so you see what each agent is touching while it works',
            'Permission modes that depend on the agent, with separate tool rules for Claude Code',
            'A kanban task board the agents update themselves over MCP',
            'Git worktrees per session, multi-project switching, AI commit messages and a provider quota indicator',
            'Skills and MCP marketplaces shared across the agents you run',
          ],
        },
        {
          type: 'paragraph',
          text: 'With Claude Squad, start by checking that tmux and the GitHub CLI fit your setup. CodeAgentSwarm is a closed-source desktop app. You can get CodeAgentSwarm for iPhone, iPad and Apple Watch on the <a href="https://apps.apple.com/us/app/codeagentswarm/id6801180696" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">App Store</a>. With Mobile Connect you can reply to a Chat on your computer while it stays online. Provider usage is billed separately.',
        },
      ],
    },
    {
      id: 'table',
      title: 'Side by side',
      content: [
        {
          type: 'table',
          headers: ['', 'Claude Squad', 'CodeAgentSwarm'],
          rows: [
            ['Platforms', 'Terminal environments with tmux and the GitHub CLI installed, via Homebrew or a shell script. Release builds exist for macOS, Linux and Windows, but a native Windows setup is not documented on their site as of November 23, 2026, and the installer points Windows users to WSL for tmux', 'macOS, Windows and Linux. Mobile Connect for iPhone, iPad, Apple Watch and web. Android in beta.'],
            ['Interface', 'Terminal UI, keyboard driven', 'Graphical desktop workspace with terminal panes'],
            ['Supported agents', 'Claude Code, Codex, Gemini and Aider in the README (the repo description also mentions OpenCode and Amp); arbitrary local commands via the program flag or profiles', 'Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI and Cline'],
            ['Isolation model', 'A tmux session plus a git worktree per task, one branch each', 'A separate process per terminal, with optional git worktrees per session'],
            ['Notifications', 'Not documented on their site as of November 23, 2026', 'Desktop alerts and mobile push notifications for completions and requests for input'],
            ['Conversation history', 'Sessions can be paused and resumed in the app. A searchable history across agents is not documented on their site as of November 23, 2026', 'Searchable history across all twelve agents and capability-aware resume'],
            ['Task management', 'Session list with per-session state. A kanban board is not documented on their site as of November 23, 2026', 'Kanban board that the agents update over MCP'],
            ['Open source', 'Yes, AGPL-3.0', 'No, closed source with no public app repository'],
            ['Price', 'Free', 'Free during beta with Pro included, and you bring your own agent subscriptions'],
            ['Last public commit (verified Dec 21, 2026)', 'November 13, 2026 (last release v1.0.20 on August 20, 2026)', 'Closed source, no public repo'],
          ],
          caption: 'Product review from November 23, 2026. GitHub activity and release dates checked on December 29, 2026.',
        },
      ],
    },
    {
      id: 'when-claude-squad',
      title: 'When Claude Squad is the better choice',
      content: [
        {
          type: 'paragraph',
          text: 'These are real advantages, not polite concessions. If any of them describe you, Claude Squad wins and you should use it.',
        },
        {
          type: 'list',
          items: [
            '<strong>You work on remote machines.</strong> Claude Squad runs where your code runs. Over SSH on a dev box, a VPS or a Linux workstation, a terminal app is the right shape and a desktop GUI simply is not there.',
            '<strong>You want open source.</strong> AGPL-3.0, public repository, about 9,000 stars. You can read every line, fork it and audit what it does with your code. CodeAgentSwarm cannot offer that.',
            '<strong>You already live in tmux.</strong> If your muscle memory is keyboard-first and you resent switching to a mouse, a TUI with single-key session management will feel faster than any window.',
            '<strong>You want zero install weight.</strong> One binary, no account, no updater, no packaged desktop runtime.',
            '<strong>You want Aider or another local agent.</strong> Its program flag launches any local agent command, which is broader than our fixed list of twelve.',
          ],
        },
      ],
    },
    {
      id: 'when-codeagentswarm',
      title: 'When CodeAgentSwarm is the better choice',
      content: [
        {
          type: 'list',
          items: [
            '<strong>You want to be told, not to check.</strong> Desktop notifications fire when an agent finishes or needs input, so you can go do something else instead of watching a pane.',
            '<strong>You use twelve agent CLIs.</strong> Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI and Cline are all supported directly. Antigravity, Kimi and Grok Build are not listed among the agents in the Claude Squad README as of November 23, 2026.',
            '<strong>You want to recover a decision.</strong> Search local Claude Code or Codex messages by filename, preview the result and resume compatible sessions. <a href="/en/guides/claude-code-history#search-coverage" class="text-neon-cyan hover:text-neon-purple transition-colors">Check other agents</a>.',
            '<strong>You want to watch the diffs live.</strong> Per-terminal file diffs update as the agent edits, so overlapping work is visible early rather than at review time.',
            '<strong>You want the work tracked.</strong> The kanban board is updated by the agents themselves over MCP, so the board reflects what actually happened.',
            '<strong>You are on Windows.</strong> CodeAgentSwarm is a first-class Windows app, while Claude Squad publishes Windows binaries but does not document a native Windows setup on its site as of November 23, 2026, and its installer points Windows users to WSL for tmux.',
            '<strong>You keep hitting plan limits.</strong> The quota indicator shows how much of your provider allowance is left before an agent stalls mid-task.',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'A fair way to decide: if you would rather press a key than click, pick Claude Squad. If you would rather be interrupted by a notification than remember to look, pick CodeAgentSwarm.',
        },
      ],
    },
    {
      id: 'use-both',
      title: 'Using both',
      content: [
        {
          type: 'paragraph',
          text: 'They do not conflict. A common split is Claude Squad on the remote box, where a terminal app is the only sensible option, and CodeAgentSwarm on the laptop for the projects you are actively supervising. Both use git worktrees, so the branch layout stays familiar either way.',
        },
        {
          type: 'paragraph',
          text: 'If you are weighing up more than these two, the <a href="/en/guides/vibe-kanban-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Vibe Kanban comparison</a> covers the kanban-first approach to the same problem, and <a href="/en/guides/nimbalyst-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Nimbalyst, formerly Crystal</a>, covers the visual editor approach.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Is Claude Squad open source?',
      answer: 'Yes. Claude Squad is published at github.com/smtg-ai/claude-squad under the AGPL-3.0 license, with about 9,000 stars (9,030 when verified on December 29, 2026). CodeAgentSwarm is closed source and has no public application repository, which is a real point in Claude Squad favour if auditability or forking matters to you.',
    },
    {
      question: 'Is Claude Squad still maintained?',
      answer: 'Its latest release, v1.0.20, is from August 20, 2026. Its last commit on the default branch, a fix to how sessions push their branch, landed on November 13, 2026, 46 days before this page was verified on December 29, 2026. Earlier 2026 releases came out in March, May and June. New issues and pull requests were still being opened in November 2026, and the project has not announced an end of maintenance. Check the repository yourself before you build a workflow on it.',
    },
    {
      question: 'Does Claude Squad support Antigravity CLI or Kimi Code?',
      answer: 'Neither is named in the Claude Squad README as of November 23, 2026, which lists Claude Code, Codex, Gemini and Aider (its GitHub description also mentions OpenCode and Amp). Its program flag launches an arbitrary local command, so pointing it at another CLI may work, but it is not a documented first-party integration. CodeAgentSwarm supports Antigravity CLI, OpenCode and Kimi Code directly.',
    },
    {
      question: 'Do I need to know tmux to use Claude Squad?',
      answer: 'Its README lists tmux and the GitHub CLI as prerequisites and explains that tmux is what creates the isolated session per agent, with git worktrees isolating the code. You do not need to be a tmux expert, because the text UI creates and switches sessions for you with single keys, but you do need tmux installed and you should be comfortable working in a terminal. CodeAgentSwarm handles the equivalent isolation inside a desktop app instead.',
    },
  ],
}

export default guide
