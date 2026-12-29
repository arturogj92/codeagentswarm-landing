import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'conductor-vs-codeagentswarm',
    locale: 'en',
    title: 'Conductor vs CodeAgentSwarm: An Honest Comparison (2026)',
    metaTitle: 'Conductor vs CodeAgentSwarm: Honest Comparison (2026)',
    metaDescription: 'Compare Conductor local and cloud workspaces, four agent CLIs and current pricing with CodeAgentSwarm on macOS, Windows and Linux.',
    intro: `Conductor combines a macOS app and an iOS app with isolated cloud workspaces for Claude Code, Codex, Cursor and OpenCode. CodeAgentSwarm is a desktop workspace for macOS, Windows and Linux that runs multiple agent CLIs in parallel terminals. Same premise, different deployment model.

Full disclosure: we build CodeAgentSwarm. Every third-party fact below was checked on October 31, 2026 against Conductor's site, pricing page, documentation and changelog.

Short version: choose Conductor for cloud sandboxes, multiplayer collaboration and its API. Choose CodeAgentSwarm for Windows or Linux, multiple integrated agents, searchable cross-agent history and an agent-managed kanban board.`,
    ctaText: 'Need a parallel agent workspace that also runs on Windows and Linux, with multiple supported agents? Download CodeAgentSwarm and set up your first batch of parallel terminals.',
    ctaAgent: 'comparison',
    highlightedWords: ['Conductor', 'CodeAgentSwarm'],
    publishedAt: '2026-07-26',
    updatedAt: '2026-12-29',
    alternateSlug: 'conductor-vs-codeagentswarm',
  },
  sections: [
    {
      id: 'bluf',
      title: 'The one-sentence difference',
      content: [
        {
          type: 'paragraph',
          text: 'Conductor runs Claude Code, Codex, Cursor and OpenCode in local Mac workspaces or managed cloud sandboxes, while CodeAgentSwarm runs multiple CLIs locally on macOS, Windows and Linux with notifications, live diffs and a shared task board.',
        },
        {
          type: 'paragraph',
          text: 'Both isolate agent work and make it reviewable. Conductor extends that model into managed cloud sandboxes, multiplayer collaboration and an HTTP API. CodeAgentSwarm keeps work local and spreads across three operating systems and multiple agent providers. For the wider field, start with the <a href="/en/guides/best-tools-to-run-multiple-ai-coding-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">best tools to run multiple AI coding agents</a>.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'Disclosure: CodeAgentSwarm is our product. All Conductor facts were verified on October 31, 2026 against conductor.build, its pricing page, its documentation and its changelog. Conductor has no public repository, so there is no public source history to compare.',
        },
      ],
    },
    {
      id: 'what-is-conductor',
      title: 'What Conductor is',
      content: [
        {
          type: 'paragraph',
          text: '<a href="https://conductor.build" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Conductor</a> now leads with cloud agent teams. Local workspaces still run on a Mac, while Pro and higher plans can create isolated managed sandboxes that keep working after the app closes. The product also supports multiplayer workspace sharing, a beta HTTP API, an MCP server and, since October 2026, an iOS app that works with cloud workspaces and can remote-control local workspaces on your Mac (an experimental setting).',
        },
        {
          type: 'paragraph',
          text: 'Local workspaces use git worktrees on your Mac. Cloud workspaces run in isolated Vercel sandbox microVMs in us-east-1 with 8 vCPUs, 16 GB of RAM and 32 GB of ephemeral storage, and they support GitHub repositories only. Conductor stores cloud session inputs and outputs on its servers, while local session data stays on your device.',
        },
        {
          type: 'list',
          items: [
            '<strong>Local and cloud:</strong> Mac worktrees for local work, managed sandboxes for agents that must continue after the app closes',
            '<strong>Isolated workspaces:</strong> a git worktree, a branch, a run environment and a shared context folder per agent',
            '<strong>Review and merge in the app:</strong> the product is organized around landing agent output, not just launching agents',
            '<strong>Four first-party harnesses:</strong> Claude Code, Codex, Cursor and OpenCode',
            '<strong>Uses your existing login:</strong> their FAQ says Conductor uses Claude Code however you are already logged in, whether that is an API key or a Claude Pro or Max plan',
          ],
        },
        {
          type: 'paragraph',
          text: 'Pricing is public: Free at $0 for local Mac workspaces, Pro at $50/month with cloud workspace hours, live collaboration for up to five Pro users, the API and the mobile app, Teams at $60/user/month (invite-only for now, per the Cloud FAQ), and Enterprise at a custom price. Cloud compute has no additional usage fee yet, but Conductor says usage-based cloud pricing is planned.',
        },
      ],
    },
    {
      id: 'what-is-codeagentswarm',
      title: 'What CodeAgentSwarm is',
      content: [
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm is a desktop workspace to run and supervise multiple AI coding agents in parallel. It runs on macOS, Windows and Linux, it is not a model provider, and it drives agent CLIs you install yourself, including: Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI and Cline.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm git worktrees panel, where each parallel agent session gets its own worktree so agents do not share a working directory',
          src: '/images/guides/git-worktrees-panel.png',
          caption: 'Worktrees per session in CodeAgentSwarm. Both products land on the same isolation primitive, because agents sharing one working directory does not end well.',
        },
        {
          type: 'list',
          items: [
            'Parallel terminals, each with its own agent, project and conversation',
            'Desktop notifications when an agent finishes or stops to ask you something',
            'Searchable conversation history across supported agents and capability-aware resume back into a terminal',
            'Per-terminal live file diffs while the agent is still working',
            'Permission modes for each supported agent and a separate rules editor for Claude Code',
            'A kanban task board the agents update themselves over MCP',
            'Git worktrees per session, plus skills and MCP marketplaces',
            'Provider quota indicator, AI commit messages and multi-project switching',
          ],
        },
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm is closed source and includes Pro during the beta. Bring your own provider accounts. You can get CodeAgentSwarm for iPhone, iPad and Apple Watch on the <a href="https://apps.apple.com/us/app/codeagentswarm/id6801180696" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">App Store</a>. Mobile Connect lets you respond to a session that runs on a connected computer. Keep that computer online while you work from your phone.',
        },
      ],
    },
    {
      id: 'table',
      title: 'Side by side',
      content: [
        {
          type: 'table',
          headers: ['', 'Conductor', 'CodeAgentSwarm'],
          rows: [
            [
              '<strong>Platforms</strong>',
              'macOS app for local work; cloud workspaces; iOS app (since October 2026). No Windows or Linux app',
              'macOS, Windows and Linux. Mobile Connect for iPhone, iPad, Apple Watch and web. Android in beta.',
            ],
            [
              '<strong>Interface</strong>',
              'Mac app plus cloud workspaces, multiplayer collaboration and code review',
              'Desktop workspace with parallel terminals, live diffs and a task board',
            ],
            [
              '<strong>Supported agents</strong>',
              'Claude Code, Codex, Cursor and OpenCode',
              'Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI and Cline',
            ],
            [
              '<strong>Isolation model</strong>',
              'Local git worktrees or isolated managed cloud sandboxes',
              'Git worktree per session plus a separate process per terminal',
            ],
            [
              '<strong>Notifications</strong>',
              'Chat notifications on the Mac; the iOS app follows cloud workspaces and can remote-control the Mac',
              'Desktop alerts and mobile push notifications for completions and requests for input',
            ],
            [
              '<strong>Conversation history</strong>',
              'Cloud session transcripts are stored by Conductor and accessible through the API',
              'Searchable across supported agents and capability-aware resume',
            ],
            [
              '<strong>Task management</strong>',
              'Beta HTTP API and MCP server; no public kanban feature documented',
              'Kanban board the agents update over MCP',
            ],
            [
              '<strong>Open source</strong>',
              'No public repository as of October 31, 2026. Built by Melty Labs',
              'No. Closed source, no public app repository',
            ],
            [
              '<strong>Price</strong>',
              'Free $0; Pro $50/month; Teams $60/user/month (invite-only); Enterprise custom. Cloud usage pricing is planned',
              'Free during beta with Pro included, and you bring your own CLI subscriptions',
            ],
            [
              '<strong>Last public commit</strong>',
              'No public repo',
              'Closed source, no public repo',
            ],
          ],
          caption: 'All Conductor data checked on October 31, 2026 against conductor.build, its pricing page, documentation and changelog.',
        },
      ],
    },
    {
      id: 'when-conductor',
      title: 'When Conductor is the better choice',
      content: [
        {
          type: 'paragraph',
          text: 'Focus is a feature, and Conductor picked its lane on purpose. There are cases where that lane is the one you are in.',
        },
        {
          type: 'list',
          items: [
            '<strong>You are Mac-only and want a Mac-native app.</strong> Conductor\'s desktop app targets the Mac and nothing else, which usually shows in how an app feels day to day.',
            '<strong>Your bottleneck is review, not launching.</strong> Their product is organized around seeing what each agent did and merging it, the part most people underestimate.',
            '<strong>You want managed cloud agents.</strong> Pro and higher plans can keep agents running in isolated cloud sandboxes after the Mac app closes.',
            '<strong>You like the isolated workspace as a first-class concept.</strong> A branch, a worktree, a run environment and a shared context folder per agent is a clean mental model.',
            '<strong>You want cloud collaboration.</strong> Multiplayer workspace sharing and the beta API give teams remote coordination that CodeAgentSwarm does not currently offer.',
            '<strong>You want to leave your Mac off.</strong> Conductor can run a job in a managed cloud workspace and let you check it on iPhone. A local CodeAgentSwarm session still needs its host computer online.',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'On maturity: Conductor is built by a Y Combinator (Summer 2024) company that says it has raised $24M and is trusted by more than 100,000 builders. CodeAgentSwarm is beta software from a much smaller operation. That is fair to weigh, and we would rather you weigh it with real information.',
        },
      ],
    },
    {
      id: 'when-codeagentswarm',
      title: 'When CodeAgentSwarm is the better choice',
      content: [
        {
          type: 'paragraph',
          text: 'The comparison turns at the edges of that focus: the operating system, the number of agent vendors, and what happens after the agent stops typing.',
        },
        {
          type: 'list',
          items: [
            '<strong>You or your team use Windows or Linux.</strong> Conductor is macOS only per their site. CodeAgentSwarm runs on macOS, Windows and Linux, which matters the moment one person is not on a Mac.',
            '<strong>You want multiple agent CLIs.</strong> Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI and Cline, mixed freely across terminals. Antigravity, Kimi and Grok are not among the agents Conductor documents.',
            '<strong>You want one searchable history across vendors,</strong> with any conversation resumable back into a live terminal.',
            '<strong>You want the agents to maintain the task board.</strong> The kanban is updated by the agents over MCP while they work, not by you afterwards.',
            '<strong>You want to be told, not to check, on any OS.</strong> Desktop notifications fire when an agent finishes or needs input, on Windows and Linux too.',
            '<strong>You are managing provider limits.</strong> The quota indicator shows where you stand before an agent stalls mid-task.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Conductor alternatives on Windows',
          id: 'windows-alternative',
        },
        {
          type: 'paragraph',
          text: 'If you found Conductor, liked the idea and then discovered its local app is macOS only, this is the section you came for. As of October 31, 2026 there is no Windows desktop build, and Conductor\'s install docs say Windows and Linux are not available yet. That leaves a few honest options.',
        },
        {
          type: 'list',
          items: [
            '<strong>CodeAgentSwarm</strong> runs on macOS, Windows and Linux, with parallel terminals, worktrees per session, live diffs, desktop notifications and a shared task board. It is ours, it is closed source and it is beta, so weigh that.',
            '<strong>Paseo</strong> ships desktop builds for Windows and Linux as well as macOS, is open source under the Apache 2.0 license, and adds iOS, Android and web clients. Detail in <a href="/en/guides/paseo-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Paseo vs CodeAgentSwarm</a>.',
            '<strong>T3 Code</strong> also runs beyond macOS. We compare it in <a href="/en/guides/t3-code-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">T3 Code vs CodeAgentSwarm</a>.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Whichever you pick, the isolation primitive is the one Conductor uses, and it is worth understanding on its own before you trust several agents with one repository. The <a href="/en/guides/git-worktrees-for-ai-coding-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">git worktrees for AI coding agents</a> guide covers it without reference to any product.',
        },
      ],
    },
    {
      id: 'use-both',
      title: 'Can you use both?',
      content: [
        {
          type: 'paragraph',
          text: 'On a Mac, yes. Neither tool is a model provider and both drive CLIs installed on your machine with your own credentials, so running Conductor for the repositories where you want its review and merge flow and CodeAgentSwarm for the ones where you want multiple agents and a shared board is workable.',
        },
        {
          type: 'paragraph',
          text: 'The rule is the same as with any pair of orchestrators: never point both at the same branch of the same repository at once. Separate worktrees or separate projects, and they stay out of each other’s way. On Windows or Linux the question does not arise, because only one of the two runs there.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does Conductor run on Windows?',
      answer: 'No. Conductor offers a macOS app and cloud workspaces, but no Windows desktop build as of October 31, 2026. CodeAgentSwarm runs locally on macOS, Windows and Linux.',
    },
    {
      question: 'Is Conductor open source?',
      answer: 'There is no public repository for Conductor as of October 31, 2026. It is proprietary software built by Melty Labs, so there is no commit history you can inspect. CodeAgentSwarm is also closed source with no public application repository. If source access is required, look at Paseo, which publishes its code under the Apache 2.0 license.',
    },
    {
      question: 'What agents does each one support?',
      answer: 'Conductor supports Claude Code, Codex, Cursor and OpenCode. CodeAgentSwarm supports CLIs including: Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI and Cline. Both run Cursor and OpenCode; CodeAgentSwarm also runs Antigravity CLI, Kimi Code and Grok Build.',
    },
    {
      question: 'Is there a free way to try both?',
      answer: 'Yes. CodeAgentSwarm is free during its beta with Pro included. Conductor has a $0 Free plan for local Mac workspaces; Pro costs $50/month, Teams costs $60/user/month (invite-only for now) and Enterprise is custom. Conductor says cloud compute has no additional usage fee yet, but usage pricing is planned. Both products use the agent subscriptions you bring.',
    },
  ],
}

export default guide
