import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'best-tools-to-run-multiple-ai-coding-agents',
    locale: 'en',
    title: 'The Best Tools to Run Multiple AI Coding Agents in Parallel (2026)',
    metaTitle: 'Best apps to manage multiple AI coding agents in parallel',
    metaDescription: 'Compare CodeAgentSwarm, T3 Code, Paseo, Paradev, Conductor and more by operating system, supported agents, Git worktrees and mobile access.',
    intro: `For a desktop view of agent sessions across projects, try CodeAgentSwarm. For Git review and pull requests in an open-source interface, look at <a href="/en/guides/t3-code-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">T3 Code</a>. If you need a self-hosted service you can reach from your phone, start with Paseo. Claude Squad fits a terminal and tmux setup.

We build CodeAgentSwarm. <a href="#comparison-table" class="text-neon-cyan hover:text-neon-purple transition-colors">Compare platforms and agents</a> before installing anything.`,
    ctaText: 'Try two tasks from your own backlog in CodeAgentSwarm. Run one agent per task and see how quickly you can find a change or an unanswered request.',
    ctaAgent: 'comparison',
    highlightedWords: ['AI Coding Agents', 'Parallel'],
    publishedAt: '2026-07-26',
    updatedAt: '2026-12-29',
    alternateSlug: 'mejores-herramientas-agentes-ia-en-paralelo',
  },
  sections: [
    {
      id: 'what-category',
      title: 'What this category is, and what it is not',
      content: [
        {
          type: 'image',
          alt: 'CodeAgentSwarm in List mode with agents, statuses, current activities and project shortcuts',
          src: '/images/guides/workspace-list.webp',
          caption: 'CodeAgentSwarm List view: each session shows its agent, status and current activity. Sample tasks shown.',
        },
        {
          type: 'paragraph',
          text: 'Take two tasks from one repository. Pick a bug with a known failure and a small feature on another branch. Use the same model on each app and give every task its own <a href="/en/guides/git-worktrees-for-ai-coding-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">Git worktree</a>.',
        },
        {
          type: 'paragraph',
          text: 'First, check the desktop platforms and agents in the table. Then look for the file each agent changed. See how many steps it takes to read the diff, reply to a request and find the discussion after reopening the project.',
        },
        {
          type: 'paragraph',
          text: 'For a quick desktop trial with <a href="/en/guides/claude-code-gui" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a> or <a href="/en/guides/codex-gui" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex</a>, open two sessions and see whether the app makes it clear which one needs a decision. If you use OpenCode, try this <a href="/en/guides/run-multiple-opencode-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">two-session exercise</a>.',
        },
        {
          type: 'paragraph',
          text: 'This guide covers apps for supervising coding work. If you are building an agent into your own software, the <a href="#frameworks" class="text-neon-cyan hover:text-neon-purple transition-colors">frameworks section</a> explains the difference.',
        },
      ],
    },
    {
      id: 'pick-by-scenario',
      title: 'The short answer: pick by scenario',
      content: [
        {
          type: 'paragraph',
          text: 'For a desktop workspace on Windows or Linux that combines Claude Code and Codex, CodeAgentSwarm is one option: it supports twelve coding agents, session status, notifications, searchable history and diff review. It is closed source and free with Pro during the open beta; provider usage is separate. This guide is published by its creator. Compare the alternatives below against your platform, licence and workflow needs.',
        },
        {
          type: 'paragraph',
          text: 'There is no single winner here, and any list that gives you one is selling something. What you should pick depends on which constraint matters most to you: licence, platform, where you want to be sitting when you review the work, and how many agents you realistically run at once.',
        },
        {
          type: 'list',
          items: [
            '<strong>Review a diff and open a pull request in one thread.</strong> <a href="/en/guides/t3-code-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">T3 Code</a> supports both steps and publishes its code under MIT.',
            '<strong>You run twelve or more agents and want an IDE-shaped workspace</strong>: Superset, now called Paradev. Its pitch is running many parallel agents, one git worktree per task, with review, a task board and paid team plans.',
            '<strong>You need an open-source service with public Android and iOS apps.</strong> Paseo connects both clients to a daemon on your machine.',
            '<strong>You want managed cloud sandboxes and multiplayer collaboration</strong>: Conductor. Its local app is macOS only, while cloud workspaces can keep agents running after the app closes.',
            '<strong>You live in the terminal and want tmux and SSH, not a GUI</strong>: Claude Squad. It manages agents as tmux sessions, which means it works fine over SSH on a box with no desktop at all.',
            '<strong>Track issues on a board.</strong> Check the December release and maintenance status of <a href="/en/guides/vibe-kanban-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Vibe Kanban</a> before adopting it.',
            '<strong>You want to visually edit what the agents produce</strong>: Nimbalyst. It positions itself as a visual editor for Claude Code and Codex, for markdown, mockups and diagrams as well as code.',
            '<strong>You want a supervised desktop workspace across several vendors, with notifications, shared history and a kanban the agents update themselves</strong>: CodeAgentSwarm. Twelve CLIs on macOS, Windows and Linux, at the cost of being closed source.',
          ],
        },
        {
          type: 'paragraph',
          text: 'If your honest answer to "how many agents do I run at once" is two, most of these tools are more machinery than you need, and <a href="/en/guides/run-multiple-claude-code-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">running multiple Claude Code sessions</a> by hand will do. The tooling starts paying for itself around four concurrent agents, when losing track of one costs more than the setup did.',
        },
      ],
    },
    {
      id: 'comparison-table',
      title: 'Side by side, same criteria for everyone',
      content: [
        {
          type: 'paragraph',
          text: 'Same columns for every tool, including ours. Stars are rounded and dated, because a star count without a date is not a fact. The last public commit column is the one most comparisons leave out, and it is the one that tells you whether anybody is still fixing things.',
        },
        {
          type: 'table',
          headers: ['Tool', 'GitHub stars (Dec 29, 2026)', 'Last public commit', 'Platforms', 'Agents supported', 'Open source'],
          rows: [
            [
              'CodeAgentSwarm',
              'No public repo',
              'Closed source',
              'macOS, Windows and Linux. Mobile Connect for iPhone, iPad, Apple Watch and web. Android in beta.',
              'Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI and Cline',
              'No, proprietary',
            ],
            [
              'T3 Code',
              'About 116,000',
              'December 29, 2026',
              'macOS, Windows and Linux desktop; web; iOS and Android',
              'Claude Code, Codex, OpenCode, Grok Build, Antigravity, Kiro, Pi, Muse Code and fx, plus ACP agents',
              'Yes, MIT',
            ],
            [
              'Superset (now Paradev)',
              'About 17,800 (repo ParadevAI/Paradev)',
              'December 29, 2026',
              'macOS; experimental Linux AppImage; no Windows build yet; iPhone and iPad app on Pro; Android app',
              '21 built-in, including Claude Code, Codex, Antigravity, OpenCode, Kimi Code, Grok, Cursor Agent and Gemini CLI, plus any CLI',
              'Yes, MIT since November 4, 2026 (Elastic License 2.0 before)',
            ],
            [
              'Paseo',
              'About 29,100',
              'December 29, 2026',
              'Self-hosted daemon with macOS, Windows and Linux desktop, iOS and Android apps, web and CLI',
              'Claude Code, Codex, GitHub Copilot, OpenCode, Pi, Antigravity and Muse Code natively, plus dozens via ACP (Cursor, Kimi, Grok, Devin, Cline)',
              'Yes, Apache 2.0 since August 27, 2026',
            ],
            [
              'Vibe Kanban',
              'About 29,100',
              'December 5, 2026',
              'Runs locally in the browser (npx), docs cover macOS, Windows and Linux; Docker self-hosting',
              'More than ten, including Claude Code, Codex, GitHub Copilot, Gemini CLI, Amp, Cursor, OpenCode, Droid and Qwen Code',
              'Yes, Apache-2.0',
            ],
            [
              'opcode',
              'About 22,500',
              'November 6, 2026, a fix after almost a year without code changes',
              'macOS and Linux builds in its last release, v0.2.0 (August 31, 2025)',
              'Claude Code',
              'Yes, AGPL-3.0',
            ],
            [
              'Claude Squad',
              'About 9,000',
              'November 13, 2026 (last release August 20, 2026)',
              'Terminal, tmux based, no GUI; macOS and Linux, Windows via WSL',
              'Claude Code, Codex, Gemini, Aider and any local command',
              'Yes, AGPL-3.0',
            ],
            [
              'Nimbalyst',
              'About 2,300',
              'December 29, 2026',
              'macOS, Windows and Linux; iOS app',
              'Codex and Claude Code, with OpenCode and GitHub Copilot in alpha',
              'Yes, MIT',
            ],
            [
              'Conductor',
              'No public repo',
              'No public repo',
              'macOS app for local work; managed cloud workspaces; iOS app since October 2026',
              'Claude Code, Codex, Cursor, OpenCode',
              'No, proprietary',
            ],
          ],
          caption: 'We checked GitHub stars, default-branch commits and the listed public repositories on December 29, 2026. Other platform and plan details use the November 23 review unless dated separately.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'A public commit may change documentation or packaging. Check the release notes for your operating system and agent before choosing a tool.',
        },
        {
          type: 'paragraph',
          text: 'When a vendor does not document something, this guide says "not documented" instead of "no". We are not going to claim a tool lacks Linux support or a mobile client because we could not find it in five minutes. Absent from the docs is a different statement from absent from the product, and the difference matters when what you are reading is meant to be quotable.',
        },
      ],
    },
    {
      id: 'same-task',
      title: 'How to compare two apps on the same task',
      content: [
        {
          type: 'paragraph',
          text: 'Try <a href="/en/guides/ai-cli-agent-swarm#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">the shipping example with three tests</a> in each workspace. Use the same repository state and accounts. Check what happens when the test agent reports a failure before the other agent has finished.',
        },
        {
          type: 'table',
          headers: ['Check', 'What to look for'],
          rows: [
            ['Isolation', 'Verify that the two sessions show different working folders and that each diff contains one file.'],
            ['Interruption', 'Ask one session to wait for your input. Can you identify it in the <a href="/en/guides/claude-code-dashboard" class="text-neon-cyan hover:text-neon-purple transition-colors">session dashboard</a> without opening every chat? If mobile matters, try responding from the phone. See <a href="/en/guides/codex-mobile-app" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex on your phone</a>.'],
            ['Review', 'Ask which commit passed the tests. In CodeAgentSwarm you can <a href="/en/guides/ai-coding-agent-coordinator#review-handoff" class="text-neon-cyan hover:text-neon-purple transition-colors">ask a coordinator for a second review</a>. Check whether the answer names the tested revision and the three results.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'This is a test you can run on your own setup. We have not timed every product or scored them on this exercise.',
        },
      ],
    },
    {
      id: 'popular-vs-alive',
      title: 'Popular is not the same as alive',
      content: [
        {
          type: 'paragraph',
          text: '<a href="https://www.vibekanban.com/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">Vibe Kanban</a> had about 29,100 stars and a December 5 release when we checked. Its site still announced a move to community maintenance. <a href="https://github.com/winfunc/opcode" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">opcode</a> had about 22,500 stars and a November 6 commit, while its latest release dated back to August 2025.',
        },
        {
          type: 'paragraph',
          text: 'Look for evidence that your own task works. If you depend on OpenCode 2, for example, check the provider version an app supports and test a resume after closing the session.',
        },
        {
          type: 'paragraph',
          text: 'This matters more here than in most software categories, for a specific reason: the products these tools wrap move underneath them. Claude Code, Codex CLI and the rest change flags, output format, session file layout and permission prompts on a scale of weeks. A wrapper that stops being maintained does not announce itself. It works for a while, then one CLI update lands and the diff view goes blank, or session resume stops finding conversations, and the issue sits open. Before committing to any tool here, open its repository and look at the last commit date, not the star count.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Open the commits and inspect what changed. Then check releases and issue responses. A push or README edit is not the same as a new functional release.',
        },
      ],
    },
    {
      id: 'codeagentswarm',
      title: 'CodeAgentSwarm: supervised parallel sessions across twelve CLIs',
      content: [
        {
          type: 'paragraph',
          text: 'We make CodeAgentSwarm, a desktop app for macOS, Windows and Linux. You can give Claude Code a refactor, ask Codex to write the tests and use OpenCode to inspect an unfamiliar module. Terminal conversations are independent. Sessions in the same folder still see the same files.',
        },
        {
          type: 'video',
          src: '/videos/guides/25-terminals.mp4',
          caption: 'Many terminals running at the same time in one CodeAgentSwarm workspace, each with its own agent, its own project and its own conversation.',
        },
        {
          type: 'paragraph',
          text: 'The twelve supported CLIs are Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI and Cline. The advantage is the depth of those integrations: CodeAgentSwarm understands each agent\'s sessions, permissions and capabilities instead of treating every command as an interchangeable terminal process.',
        },
        {
          type: 'image',
          alt: 'Current Kanban board with Pending, Auto, In Progress, In Testing and Completed columns',
          src: '/images/guides/task-board-current.webp',
          caption: 'Sample tasks from three projects, with separate project colors and the Auto queue visible.',
        },
        {
          type: 'paragraph',
          text: 'A desktop notification identifies the agent waiting for input. Inspect its proposed change and check the project diff. Give concurrent edits separate Git worktrees and track the integration on the Kanban board. Check permissions per session. In the Codex terminal, Turbo Mode skips approvals and sandboxing.',
        },
        {
          type: 'image',
          alt: 'Current conversation history with agent filters and sample conversations grouped by date',
          src: '/images/guides/history-browse-current.webp',
          caption: 'Sample conversations from several projects, grouped by date with agent and project indicators.',
        },
        {
          type: 'paragraph',
          text: 'Two more worth naming. The conversation history is cross-agent: sessions from all twelve CLIs land in one searchable place, with resume when the agent supports it, which is not the same as each CLI keeping its own history in its own format on disk. And the quota indicator reads the real usage windows per provider, so you see which agent is about to run out of budget before it stops mid-task rather than after.',
        },
        {
          type: 'paragraph',
          text: '<strong>Where it wins:</strong>',
        },
        {
          type: 'list',
          items: [
            'Twelve CLIs in one workspace, chosen per terminal, including Cursor Agent, Antigravity CLI, Kimi Code and Grok Build',
            'Notifications when an agent finishes or needs input, which is what actually lets you leave the window',
            'One searchable, resumable conversation history across every agent instead of twelve separate ones',
            'A kanban board the agents update themselves over MCP',
            'Per-terminal live diffs and a git worktree per session',
            'Provider quota indicator that reads real usage windows per agent',
          ],
        },
        {
          type: 'paragraph',
          text: '<strong>Where it falls short:</strong>',
        },
        {
          type: 'list',
          items: [
            'Closed source, with no public app repository. If open source is a requirement, stop here and pick T3 Code, Paseo or Nimbalyst.',
            'You can get CodeAgentSwarm for iPhone, iPad and Apple Watch on the <a href="https://apps.apple.com/us/app/codeagentswarm/id6801180696" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">App Store</a>. With Mobile Connect you can answer a Chat from your phone while the host stays online. A web client and an Android beta are also available.',
            'It is beta software, and it behaves like beta software sometimes.',
            'It is not a model provider. You bring your own Claude, OpenAI, Google, opencode-provider and Kimi subscriptions, and it runs on top of them.',
            'No one-click pull request button. T3 Code has that flow and we do not.',
          ],
        },
        {
          type: 'paragraph',
          text: 'It is free during the beta, with the Pro features included. That is the honest state of it: a workspace built around supervision rather than autonomy, which is a real preference and not a universal one.',
        },
      ],
    },
    {
      id: 't3-code',
      title: 'T3 Code: the open-source control plane',
      content: [
        {
          type: 'paragraph',
          text: '<a href="https://t3.codes/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">T3 Code</a> lets you run agents on your machine, review changes and open a pull request from a thread. Its repository had about 116,000 stars and a commit on December 29, 2026. The team released <a href="https://github.com/pingdotgg/t3code/releases/tag/v0.1.17" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">v0.1.17</a> on December 19.',
        },
        {
          type: 'paragraph',
          text: 'The <a href="https://github.com/pingdotgg/t3code#install" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">official installation guide</a> lists desktop downloads and package managers for Windows, macOS and Linux. You can connect from a browser or phone. The provider list includes OpenCode, Claude Code, Codex, Grok Build, Antigravity, Kiro, Pi, Muse Code and fx. T3 Code also accepts ACP agents.',
        },
        {
          type: 'paragraph',
          text: 'T3 Code uses the MIT license. Bring your own provider accounts. For a test with an existing repository, see <a href="/en/guides/t3-code-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">T3 Code vs CodeAgentSwarm</a>.',
        },
        {
          type: 'paragraph',
          text: '<strong>Where it wins:</strong>',
        },
        {
          type: 'list',
          items: [
            'MIT licensed and genuinely free, with your own subscriptions',
            'Each thread can use a separate Git worktree.',
            'Packaged for macOS, Windows and Linux, with web and mobile apps',
            'One-click Commit, Push and Create PR out of a session',
            'Mobile alerts for approvals and questions through T3 Connect.',
          ],
        },
        {
          type: 'paragraph',
          text: '<strong>Where it falls short:</strong>',
        },
        {
          type: 'list',
          items: [
            'Kimi Code and Devin CLI are not built-in providers; they are reachable only through ACP',
            'A project that young is still moving fast, which cuts both ways',
          ],
        },
      ],
    },
    {
      id: 'superset',
      title: 'Superset (now Paradev): an IDE built for many parallel agents',
      content: [
        {
          type: 'paragraph',
          text: 'Superset changed its name to <a href="https://paradev.com" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Paradev</a> on October 12, 2026; the <a href="https://paradev.com/blog" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">announcement</a> says only the name changed, and superset.sh now redirects to paradev.com. It calls itself the IDE for parallel agents, built around one git worktree per task, review, pull requests, an in-app browser and automations. Where CodeAgentSwarm treats the terminal as the unit and Paseo treats the device as the unit, Paradev treats the IDE as the thing you live in.',
        },
        {
          type: 'paragraph',
          text: '<a href="https://github.com/ParadevAI/Paradev" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">Paradev</a> had about 17,800 stars and a commit on December 29, 2026. Its README lists Claude Code, Codex, OpenCode, Gemini and Cursor Agent and explains how to add another CLI. The project moved to MIT on November 4, 2026. The <a href="https://paradev.com/pricing" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">pricing page</a> lists Free, Pro at $20 per user per month, Team at $60 and Ultra at $200 with monthly billing.',
        },
        {
          type: 'paragraph',
          text: 'If running many agents at once is the workload you actually have, this is a serious tool. We put the comparison against our own workspace in <a href="/en/guides/superset-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Superset vs CodeAgentSwarm</a>.',
        },
        {
          type: 'paragraph',
          text: '<strong>Where it wins:</strong>',
        },
        {
          type: 'list',
          items: [
            'Designed for many concurrent agents, with 21 built-in agents and any CLI as a custom one',
            'IDE-shaped workspace with a task board, quota meters and an iPhone app on Pro',
            'Source is on GitHub and actively committed to',
            'Team plans, automations and cloud workspaces (beta) for people who work as a team',
          ],
        },
        {
          type: 'paragraph',
          text: '<strong>Where it falls short:</strong>',
        },
        {
          type: 'list',
          items: [
            'No Windows build yet; Linux is an experimental AppImage, per their README as of December 29, 2026',
            'Team features and automations sit behind paid plans, from $20 per user per month',
          ],
        },
      ],
    },
    {
      id: 'paseo',
      title: 'Paseo: the one you can supervise from your phone',
      content: [
        {
          type: 'paragraph',
          text: 'Paseo calls itself an agentic development environment, and its mobile side is not a marketing word. There are real apps on the iOS App Store and Google Play, backed by a self-hosted daemon that also serves desktop, web and CLI clients; the desktop app starts the daemon for you. That architecture is the whole argument for it: the agents run on your machine, and you check on them from wherever you are.',
        },
        {
          type: 'paragraph',
          text: 'The repository getpaseo/paseo had about 29,100 stars and a commit on December 29, 2026, and since August 27, 2026 its own code is under <a href="https://github.com/getpaseo/paseo/blob/main/LICENSE" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Apache 2.0</a>, replacing AGPL-3.0. It runs Claude Code, Codex, GitHub Copilot, OpenCode, Pi, Antigravity and Muse Code natively and dozens more through ACP, including Cursor, Kimi, Grok, Devin and Cline, the widest published agent list in this guide. It gives you git worktrees, diff review, live streaming of agent output and local-first voice input, and states plainly that there is no telemetry and no forced login.',
        },
        {
          type: 'paragraph',
          text: 'Both apps let you reply from your phone. For Android, Paseo links directly to Google Play and CodeAgentSwarm offers a beta. For iOS, both have an App Store listing. Compare the connection and hosting options in <a href="/en/guides/paseo-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Paseo vs CodeAgentSwarm</a>.',
        },
        {
          type: 'paragraph',
          text: '<strong>Where it wins:</strong>',
        },
        {
          type: 'list',
          items: [
            'Real mobile apps on the iOS App Store and Google Play, plus desktop, web and CLI clients',
            'Self-hosted daemon, so the agents and the code stay on your machine',
            'Apache 2.0, fully open source',
            'Six native agents plus dozens through ACP, covering every CLI we support',
            'No telemetry and no forced login, stated on their own site',
            'Local-first voice input',
          ],
        },
        {
          type: 'paragraph',
          text: '<strong>Where it falls short:</strong>',
        },
        {
          type: 'list',
          items: [
            'A self-hosted daemon is one more thing to run and keep running, which is a cost if you wanted a single app',
            'Some agents run through ACP adapters rather than the vendor CLI; their docs say Antigravity only runs in full access mode',
          ],
        },
      ],
    },
    {
      id: 'the-rest',
      title: 'Conductor, Claude Squad, Vibe Kanban, Nimbalyst and opcode',
      content: [
        {
          type: 'paragraph',
          text: 'Five more tools that belong in the category, each for a narrower reason.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Conductor',
          id: 'tool-conductor',
        },
        {
          type: 'paragraph',
          text: 'Conductor is proprietary software with a macOS app, managed cloud sandboxes and, since October 2026, an iOS app, for Claude Code, Codex, Cursor and OpenCode. Pro adds cloud workspaces that keep running after the app closes, multiplayer collaboration for up to five Pro users and a beta HTTP API; pricing starts at $0 locally and $50/month for Pro. Its install docs say it is not available for Windows or Linux yet, and there is no public repository. Full comparison in <a href="/en/guides/conductor-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Conductor vs CodeAgentSwarm</a>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Claude Squad',
          id: 'tool-claude-squad',
        },
        {
          type: 'paragraph',
          text: 'Claude Squad manages multiple AI terminal agents such as Claude Code, Codex, Gemini and Aider as tmux sessions, and can launch an arbitrary local command. It is AGPL-3.0 and had about 9,000 stars on December 21, 2026. Its last release, v1.0.20, is from August 20, 2026, and its last commit from November 13, 2026. There is no GUI, which is a feature if you want to run it on a remote box over SSH and a problem if you wanted diffs and notifications on a desktop. For terminal purists it is the most natural fit here. We compare the two approaches in <a href="/en/guides/claude-squad-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Squad vs CodeAgentSwarm</a>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Vibe Kanban',
          id: 'tool-vibe-kanban',
        },
        {
          type: 'paragraph',
          text: '<a href="https://www.vibekanban.com/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">Vibe Kanban</a> organizes work around issues and a board. Its site says the project is moving to community maintenance. GitHub lists a <a href="https://github.com/BloopAI/vibe-kanban/releases/tag/v0.1.48.1796459290" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">December 5 release</a>. Compare the workflow in <a href="/en/guides/vibe-kanban-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Vibe Kanban vs CodeAgentSwarm</a>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Nimbalyst',
          id: 'tool-nimbalyst',
        },
        {
          type: 'paragraph',
          text: 'Nimbalyst combines agent sessions with editors for documents, diagrams, mockups and code. Its <a href="https://github.com/nimbalyst/nimbalyst" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">MIT repository</a> had about 2,300 stars and a commit on December 29, 2026. <a href="https://nimbalyst.com/pricing" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">Wiki Teams</a> is free during beta and lists a price of $20 per user per month. See <a href="/en/guides/nimbalyst-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Nimbalyst vs CodeAgentSwarm</a>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'opcode',
          id: 'tool-opcode',
        },
        {
          type: 'paragraph',
          text: 'opcode is a desktop GUI and toolkit for Claude Code under AGPL-3.0, with macOS and Linux builds in its last release, v0.2.0, from August 31, 2025. Checked on December 21, 2026, its latest default-branch commit is a <a href="https://github.com/winfunc/opcode/commit/c24004d3bbc910bd30b49d402daec254dac26ab2" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">November 6 fix</a> for chat output and project paths, the first code change since October 16, 2025. One fix after almost a year does not show that its Claude Code integration has kept up with a year of Claude Code releases. Review releases and functional changes before deciding whether it fits.',
        },
      ],
    },
    {
      id: 'also-worth-knowing',
      title: 'Smaller tools, renames and shutdowns',
      content: [
        {
          type: 'paragraph',
          text: '<a href="https://github.com/greenfield-inc/Pane" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">Pane</a> runs CLI agents on macOS, Windows and Linux. It uses AGPL-3.0 and lets you give each feature its own branch. The repository had about 800 stars on December 29, 2026 and published v2.4.290 on December 20.',
        },
        {
          type: 'paragraph',
          text: '<a href="https://parallelcode.app/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">Parallel Code</a> gives each task a worktree and runs Claude Code, Codex, OpenCode, Copilot and Antigravity. It ships for macOS and Linux. The <a href="https://github.com/johannesjo/parallel-code" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">repository</a> had about 1,100 stars on December 29, 2026. Version 6.0.1 shipped on December 7.',
        },
        {
          type: 'paragraph',
          text: '<strong>Crystal is now Nimbalyst.</strong> The old repository stravu/crystal (MIT, about 3,100 stars, last commit February 26, 2026) says so directly and points to nimbalyst.com. If you find a guide recommending Crystal, it is not wrong, it is just out of date. The current repository is nimbalyst/nimbalyst. <strong>Superset is now Paradev</strong> for the same reason: same product, new name since October 12, 2026.',
        },
        {
          type: 'paragraph',
          text: '<strong>Terragon has shut down.</strong> terragonlabs.com now serves a page titled "Terragon Shutdown" about its February 9, 2026 shutdown, and the repository terragon-labs/terragon-oss describes the product in the past tense: it was a remote background agent orchestrator for running Claude Code, Codex and other coding CLIs in the cloud. It appears in older lists of this category, so it is worth knowing why it is no longer a choice.',
        },
        {
          type: 'paragraph',
          text: '<strong>The vendors now run parallel sessions too.</strong> <a href="https://code.claude.com/docs/en/desktop" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code Desktop</a> runs parallel sessions with Git isolation, each in its own worktree, on macOS and Windows with a Linux beta. OpenAI\'s <a href="https://developers.openai.com/codex/app" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex app page</a> points to the ChatGPT desktop app, which runs projects in parallel on macOS, Windows and Linux and documents Git worktrees. Inside the CLI, Claude Code also has experimental <a href="/en/guides/claude-code-agent-teams-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Agent Teams</a>. Each of these runs only its own vendor\'s agent. If you use one agent, start there; the tools in this guide earn their place when you mix vendors.',
        },
      ],
    },
    {
      id: 'frameworks',
      title: 'LangGraph, CrewAI and AutoGen are a different aisle',
      content: [
        {
          type: 'paragraph',
          text: 'LangGraph, CrewAI and AutoGen come up constantly in answers to "best tools for multiple AI agents", and they do not belong in this comparison. They are frameworks for building agent systems in code: you add them as a dependency, define the agents and the flow between them, and the result is an application you wrote. They are excellent at that, and none of them exists to run Claude Code in a terminal and tell you when it needs a permission.',
        },
        {
          type: 'paragraph',
          text: 'The distinction in one line: the frameworks are for building agents, the tools in this guide are for supervising the coding CLIs someone else built. You write code with the first group. You watch code being written with the second.',
        },
        {
          type: 'paragraph',
          text: 'You might well use both, and they do not overlap when you do. A team can build an internal agent pipeline with LangGraph and still open CodeAgentSwarm, T3 Code or Paseo to write that pipeline with three coding agents at once. If a generic answer offered you CrewAI when you asked how to run several Claude Code sessions in parallel, it had the category wrong, and now you have the actual list.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Which tool can run Claude Code and Codex together on Windows or Linux?',
      answer: 'CodeAgentSwarm supports both agents on macOS, Windows and Linux. You can supervise separate sessions in one workspace and use Git worktrees for isolated changes. It is closed source and free during the open beta; you still need your own provider access. Compare the dated platform and licence details in the table before choosing an alternative.',
    },
    {
      question: 'Is CodeAgentSwarm open source?',
      answer: 'No. CodeAgentSwarm is closed source and there is no public repository for the app. It is free during the beta with the Pro features included. If open source is a requirement for you, T3 Code (MIT), Paseo (Apache 2.0), Nimbalyst (MIT), Claude Squad (AGPL-3.0), Vibe Kanban (Apache-2.0) and Paradev, formerly Superset (MIT since November 4, 2026), are open source alternatives in the same category.',
    },
    {
      question: 'Which of these tools are actively maintained in 2026?',
      answer: 'On December 29, 2026 we found default-branch commits in the past week for T3 Code, Paradev, Paseo, Nimbalyst and Pane. Parallel Code last showed a commit on December 28. Vibe Kanban had a December 5 release and announced a move to community maintenance. Claude Squad and opcode last showed commits on November 13 and 6 respectively.',
    },
    {
      question: 'Are LangGraph, CrewAI or AutoGen alternatives to these tools?',
      answer: 'No. LangGraph, CrewAI and AutoGen are frameworks for building agent systems in code. You import them into a program you write. The tools in this guide are applications that run and supervise coding CLIs such as Claude Code and Codex on your machine, with diffs, notifications and session management. They solve different problems and you can use both at once.',
    },
    {
      question: 'What happened to Crystal?',
      answer: 'Crystal became Nimbalyst. Check nimbalyst/nimbalyst on GitHub for current activity. The older stravu/crystal repository points to the new project.',
    },
    {
      question: 'Is Terragon still available?',
      answer: 'No. Terragon shut down. terragonlabs.com serves a page titled Terragon Shutdown, and its repository terragon-labs/terragon-oss describes the product in the past tense as a remote background agent orchestrator that ran Claude Code, Codex and other coding CLIs in the cloud. It still appears in older lists of this category, but it is no longer a choice.',
    },
    {
      question: 'Do these tools replace Claude Code or Codex?',
      answer: 'No. Every tool in this guide runs on top of the coding CLIs and the subscriptions you already have. They launch Claude Code, Codex CLI, OpenCode and others as real processes, and add parallelism, isolation, diff review, notifications and session management around them. None of them is a model provider, so you still need your own account with Anthropic, OpenAI or whichever provider your agent uses.',
    },
  ],
}

export default guide
