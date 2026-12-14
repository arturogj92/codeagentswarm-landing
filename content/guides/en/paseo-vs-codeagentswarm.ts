import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'paseo-vs-codeagentswarm',
    locale: 'en',
    title: 'Paseo vs CodeAgentSwarm on Windows, macOS and Linux',
    metaTitle: 'Paseo vs CodeAgentSwarm on Windows, macOS and Linux',
    metaDescription: 'Compare Paseo and CodeAgentSwarm for remote access, desktop approvals, Git worktrees and running multiple coding agents on Windows, macOS or Linux.',
    intro: `Paseo runs agents on a machine you control and lets you follow them from desktop, web, mobile or the CLI. CodeAgentSwarm groups active sessions, file changes and a task board by project on your desktop. Both have a way to reply from a phone.

We build CodeAgentSwarm. The first question to ask is where you want the agents to run and how you will reach that computer.`,
    ctaText: 'Open a project in CodeAgentSwarm and start two sessions. When one asks for input, check its files and reply from the same workspace.',
    ctaAgent: 'comparison',
    highlightedWords: ['Paseo', 'CodeAgentSwarm'],
    publishedAt: '2026-07-26',
    updatedAt: '2026-12-14',
    alternateSlug: 'paseo-vs-codeagentswarm',
  },
  sections: [
    {
      id: 'bluf',
      title: 'The one-sentence difference',
      content: [
        {
          type: 'paragraph',
          text: 'Paseo is an open source, self-hosted agentic development environment with desktop, mobile, web and CLI clients talking to a daemon on your own machine, while CodeAgentSwarm is a closed source desktop app for macOS, Windows and Linux that runs twelve agent CLIs side by side in parallel terminals.',
        },
        {
          type: 'paragraph',
          text: 'Both let you run several coding agents at once. They disagree about where you are standing while that happens. Paseo assumes you might be anywhere and puts a phone in your pocket as the control surface. CodeAgentSwarm assumes you are at a computer and spends its effort on what one screen can show: terminals, live diffs, notifications and a task board. For the wider field, see the <a href="/en/guides/best-tools-to-run-multiple-ai-coding-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">best tools to run multiple AI coding agents</a>.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'We build CodeAgentSwarm. We checked the public <a href="https://github.com/getpaseo/paseo" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">Paseo repository</a> on December 14, 2026. Other product details retain their original review date unless a newer source is cited.',
        },
      ],
    },
    {
      id: 'what-is-paseo',
      title: 'What Paseo is',
      content: [
        {
          type: 'paragraph',
          text: '<a href="https://paseo.sh" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Paseo</a> describes itself as an agentic development environment: run many coding agents at once, on any machine, from your desk and from your phone. Architecturally it is a local daemon that manages your agents, plus desktop, mobile, web and CLI clients that connect to it. You install the daemon on the machine that holds your code and your credentials, then reach it from whatever device is in front of you, over your network, an end to end encrypted relay or your own tunnel.',
        },
        {
          type: 'paragraph',
          text: 'On December 14, 2026 the <a href="https://github.com/getpaseo/paseo" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">Paseo repository</a> had about 28,000 stars and a commit on its default branch that day. Version <a href="https://github.com/getpaseo/paseo/releases/tag/v0.21.3" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">v0.21.3</a> shipped on December 13. Paseo publishes its own code under Apache 2.0.',
        },
        {
          type: 'list',
          items: [
            '<strong>Truly cross-device:</strong> native iOS and Android apps they describe as having full feature parity with desktop, plus web and a scriptable CLI',
            '<strong>Self-hosted by design:</strong> the daemon and the agents run on your laptop, VM or dev server, and the desktop app bundles and starts the daemon for you',
            '<strong>Multi-provider:</strong> native support for Claude Code, Codex, GitHub Copilot, OpenCode, Pi, Antigravity and Muse Code, plus dozens more through an ACP catalog that includes Cursor, Kimi Code CLI, Grok, Devin CLI and Cline',
            '<strong>A full dev workflow:</strong> file editor, terminals, diff review, pull requests and a built-in browser in split panes',
            '<strong>Orchestration:</strong> agents can create worktrees, launch other agents and talk to them, and schedules start agents on a cron cadence',
            '<strong>Git worktrees:</strong> optional worktree isolation per workspace so each task works on its own branch',
            '<strong>Push notifications:</strong> the repository contains push and agent attention notification code',
            '<strong>Local voice control</strong> and a stated policy of no telemetry, no tracking and no forced login',
            '<strong>Optional Hub:</strong> GitHub, Slack and Discord triggers that start agents on your daemons, free to self-host or hosted by Paseo',
          ],
        },
        {
          type: 'paragraph',
          text: 'That is a strong product and we will not pretend otherwise. The mobile story in particular is not a checkbox: they say the native phone app has full feature parity with the desktop app. CodeAgentSwarm offers Mobile Connect in alpha, with a web beta for every account and native access by request while the desktop stays open. That is not the same as Paseo shipping public native clients.',
        },
      ],
    },
    {
      id: 'what-is-codeagentswarm',
      title: 'What CodeAgentSwarm is',
      content: [
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm is a desktop workspace to run and supervise multiple AI coding agents in parallel. It runs on macOS, Windows and Linux, it is not a model provider, and it drives the agent CLIs you already have installed: Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI and Cline.',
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
            'Parallel terminals, each with its own agent, project and conversation',
            'Desktop notifications when an agent finishes or stops to ask you something',
            'Searchable conversation history across all twelve agents and capability-aware resume back into a terminal',
            'Per-terminal live file diffs while the agent is still working',
            'Permission control, including a Turbo mode when you want to stop approving every step',
            'A kanban task board the agents update themselves over MCP',
            'Git worktrees per session, so parallel agents do not fight over one working directory',
            'Skills and MCP marketplaces, a provider quota indicator, AI commit messages and multi-project switching',
          ],
        },
        {
          type: 'paragraph',
          text: 'The limitations, stated plainly: CodeAgentSwarm is closed source with no public app repository, Mobile Connect is still in alpha (web beta for every account, native iOS and Android access by request, desktop must stay open), it is beta software, and it needs your own subscriptions for whichever CLIs you run. If public native mobile access or self-hosting is a hard requirement, Paseo is the honest recommendation.',
        },
      ],
    },
    {
      id: 'table',
      title: 'Side by side',
      content: [
        {
          type: 'table',
          headers: ['', 'Paseo', 'CodeAgentSwarm'],
          rows: [
            [
              '<strong>Platforms</strong>',
              'macOS (13 or newer), Windows and Linux desktop apps, iOS and Android apps, web app, CLI and Docker',
              'macOS, Windows and Linux desktop app. Mobile Connect alpha: web beta for every account, native iOS and Android access by request, desktop must stay open',
            ],
            [
              '<strong>Interface</strong>',
              'Desktop app that bundles its own daemon, plus mobile, web and CLI clients that can connect to a daemon on any machine',
              'Desktop workspace plus Mobile Connect alpha. Web beta for every account; native access by request; desktop must stay open',
            ],
            [
              '<strong>Supported agents</strong>',
              'Native: Claude Code, Codex, GitHub Copilot, OpenCode, Pi, Antigravity and Muse Code. Dozens more through its ACP catalog, including Cursor, Kimi Code CLI, Grok, Gemini CLI, Devin CLI and Cline',
              'Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI and Cline',
            ],
            [
              '<strong>Isolation model</strong>',
              'Workspaces with local or git worktree isolation, one branch per worktree',
              'Git worktree per session plus a separate process per terminal',
            ],
            [
              '<strong>Notifications</strong>',
              'Push notifications, including to mobile (push and attention notification code is public in the repo)',
              'Desktop notifications when an agent finishes or needs input',
            ],
            [
              '<strong>Conversation history</strong>',
              'The app has a History view and the repo contains agent history search code. How search and resume work across providers is not documented in their docs as of November 23, 2026',
              'Searchable across all twelve agents and capability-aware resume',
            ],
            [
              '<strong>Task management</strong>',
              'Schedules, heartbeats and agent-to-agent orchestration, plus GitHub, Slack and Discord triggers through the optional Hub. A kanban-style task board is not documented as of November 23, 2026',
              'Kanban board the agents update over MCP',
            ],
            [
              '<strong>Open source</strong>',
              'Yes. Apache 2.0 for Paseo\'s own code (third-party components keep their licenses), self-hostable, no telemetry',
              'No. Closed source, no public app repository',
            ],
            [
              '<strong>Price</strong>',
              'Free and open source per their FAQ, with your own agent credentials. The optional Hub is free to self-host; hosted Hub has a free tier (50 agent runs a month, 1 seat) and Pro at $15 per seat per month',
              'Free during beta with Pro included, and you bring your own CLI subscriptions',
            ],
            [
              '<strong>Last public commit</strong>',
              'December 14, 2026. About 28,000 stars. Version v0.21.3 shipped on December 13.',
              'Closed source, no public repo',
            ],
          ],
          caption: 'Product review from November 23, 2026. GitHub activity and release dates checked on December 14, 2026.',
        },
      ],
    },
    {
      id: 'when-paseo',
      title: 'When Paseo is the better choice',
      content: [
        {
          type: 'paragraph',
          text: 'There is a real set of people for whom this comparison is not close, and we would rather say so than waste your afternoon.',
        },
        {
          type: 'list',
          items: [
            '<strong>You want public native mobile access today.</strong> Paseo has public iOS and Android apps. CodeAgentSwarm Mobile Connect is still in alpha, native access is by request and the desktop must stay open.',
            '<strong>You need to self-host.</strong> Paseo is a daemon you run on your own laptop, VM or dev server. That is the architecture, not an add-on.',
            '<strong>Open source is a requirement.</strong> The code is public under Apache 2.0, so you can read it, fork it and keep running it whatever happens to the project. With us you take our word for things.',
            '<strong>You care about telemetry and forced logins.</strong> Paseo states it has neither, which is an easy answer if procurement asks.',
            '<strong>You use an agent outside our twelve.</strong> Gemini CLI, Amp, goose and dozens more are in Paseo\'s provider list or ACP catalog, and every other agent CodeAgentSwarm supports appears there too. On agent coverage, Paseo is wider.',
            '<strong>You want the agent, editor and browser in one window.</strong> Paseo bundles a file editor, terminals, diff review, pull requests and a built-in browser, and its stated goal is to replace your IDE for agent-driven work.',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'A useful test: picture yourself twenty minutes from your desk with an agent halfway through a task. If that scenario matters to you, that is Paseo territory, and no amount of desktop polish replaces it.',
        },
      ],
    },
    {
      id: 'when-codeagentswarm',
      title: 'When CodeAgentSwarm is the better choice',
      content: [
        {
          type: 'paragraph',
          text: 'The flip side is a workflow that lives at a desk, on macOS, Windows or Linux, where the bottleneck is not access but attention: too many agents, not enough eyes.',
        },
        {
          type: 'list',
          items: [
            '<strong>You want each agent in its own terminal.</strong> CodeAgentSwarm runs the vendors\' CLIs side by side in parallel terminals. Paseo drives agents through native integrations and ACP inside its own interface, and for Antigravity its docs make full access the default mode, where Paseo approves single-option tool requests automatically.',
            '<strong>You want one searchable history across vendors,</strong> with any conversation resumable back into a live terminal.',
            '<strong>You want the agents to keep the board updated.</strong> The kanban is written by the agents over MCP while they work.',
            '<strong>You review as you go.</strong> Live diffs per terminal catch a wrong turn during the task, not in the pull request. Paseo has diff review too, so try both on a real task.',
            '<strong>You are juggling provider limits.</strong> The quota indicator tells you where you stand before an agent stalls. Paseo\'s repository also has usage plugins for several providers.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Worktrees deserve a note, because both tools take them seriously and they are what makes parallel agents survivable. If you have not set that up, <a href="/en/guides/git-worktrees-for-ai-coding-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">git worktrees for AI coding agents</a> explains the pattern product by product. And if you are on a Mac weighing a Mac-native option, <a href="/en/guides/conductor-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Conductor vs CodeAgentSwarm</a> is the companion to this page.',
        },
      ],
    },
    {
      id: 'use-both',
      title: 'Can you use both?',
      content: [
        {
          type: 'paragraph',
          text: 'Yes, and it is less strange than it sounds, because neither tool is a model provider. Both drive the CLIs already installed on your machine with your own credentials, so Paseo can handle the jobs you want to check from your phone while CodeAgentSwarm handles the deep desk sessions.',
        },
        {
          type: 'paragraph',
          text: 'One caution: do not point two orchestrators at the same repository and branch at once. Give each its own worktree, or its own project, and they coexist. If that sounds like more coordination than you want, pick the one that matches where you actually work.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Is Paseo open source?',
      answer: 'Yes. The Paseo repository uses the Apache 2.0 license for its own code. CodeAgentSwarm is proprietary.',
    },
    {
      question: 'Can I supervise CodeAgentSwarm from my phone?',
      answer: 'Yes, through Mobile Connect alpha. The web beta is available to every account, while native iOS and Android access is by request, and the desktop app must stay open because it remains the source of truth. Paseo still wins on public native availability and self-hosting: its iOS, Android and web clients connect to a daemon you run.',
    },
    {
      question: 'Does Paseo support Antigravity CLI or Kimi Code?',
      answer: 'Yes, both, as of November 23, 2026. Antigravity is a native Paseo provider that uses your installed agy CLI, and its docs make full access the default permission mode there. Kimi Code CLI is in Paseo\'s ACP catalog. CodeAgentSwarm supports Antigravity CLI and Kimi Code too, alongside Claude Code, Codex CLI and OpenCode. Paseo\'s provider list changes often, so check its supported providers page.',
    },
    {
      question: 'Are both projects actively maintained?',
      answer: 'Paseo released v0.21.3 on December 13, 2026 and had a commit on December 14. You can check its public repository. The CodeAgentSwarm desktop code is private, so compare its published releases.',
    },
  ],
}

export default guide
