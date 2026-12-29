import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'how-to-use-antigravity-cli',
    locale: 'en',
    title: 'How to Use Antigravity CLI (agy): Install, Commands, and Multiple Sessions',
    metaTitle: 'Antigravity CLI (agy): Install, Commands & Setup (2026)',
    metaDescription: 'One-line agy install for macOS, Linux and Windows, essential agy commands, Gemini CLI migration, MCP config, and running parallel Antigravity sessions.',
    intro: `If you used Gemini CLI and went looking for it recently, you found it gone. On June 18, 2026 Google stopped serving Gemini CLI for free and Google AI Pro and Ultra accounts and moved those users to Antigravity CLI, the <code>agy</code> command. This guide is the practical walkthrough: what Antigravity CLI actually is, how to install it on macOS, Linux, and Windows, the commands you will use every day, and how it picks up your old Gemini config on the first run.

Antigravity CLI is a single compiled binary with no Node or Python runtime to manage, and it offers Gemini and Claude models in the same terminal instead of Gemini alone. It is also multi-agent by default, so a single agy session dispatches and coordinates its own sub-agents inside a task rather than running as one linear chat.

By the end you will be comfortable using Antigravity CLI on its own, and you will know how to run several independent agy sessions in parallel when one terminal stops being enough.`,
    ctaText: 'Run multiple Antigravity CLI sessions in one CodeAgentSwarm workspace, each on its own project, with desktop notifications the moment a session finishes and searchable history across all of them.',
    ctaAgent: 'antigravity',
    highlightedWords: ['Antigravity CLI', 'agy'],
    publishedAt: '2026-06-29',
    updatedAt: '2026-12-29',
    alternateSlug: 'como-usar-antigravity-cli',
    relatedSlug: 'run-multiple-antigravity-cli-sessions',
  },
  sections: [
    {
      id: 'what-is-antigravity-cli',
      title: 'What is Antigravity CLI?',
      content: [
        {
          type: 'paragraph',
          text: 'Antigravity CLI is Google\'s official command-line coding agent, invoked with the <code>agy</code> command. It is the direct successor to Gemini CLI. Google announced the transition on the <a href="https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Google Developers Blog</a>, and on June 18, 2026 Gemini CLI stopped serving free and Google AI Pro and Ultra accounts. Gemini CLI is still maintained for enterprise Gemini Code Assist customers on Google Cloud, but for individual developers <code>agy</code> is the tool now.',
        },
        {
          type: 'paragraph',
          text: 'Three things make Antigravity CLI different from the tool it replaces, and they are worth understanding before you install it.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'One binary, no runtime',
          id: 'single-binary',
        },
        {
          type: 'paragraph',
          text: 'Antigravity CLI ships as a single compiled binary. There is no Node.js or Python to install first, no version mismatch to chase, no global npm package to keep updated. You drop in one executable and run it. That alone removes most of the setup pain people had with the old CLI.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Several model families in one terminal',
          id: 'eight-models',
        },
        {
          type: 'paragraph',
          text: 'Gemini CLI had Gemini models. Antigravity CLI has Gemini and Claude models, and the list depends on your plan. On December 29, 2026 the <a href="https://antigravity.google/docs/models" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">official model list</a> has Gemini Helium and Gemini Hydrogen on every plan. Paid Google AI Pro and Ultra add Gemini Neon, Gemini Carbon, Claude Sonnet 5.5, Claude Opus 5.5 and Orchestrator, which plans with one model and works with another. Switch models with <code>/model</code> or <code>--model</code>, and run <code>agy models</code> to see the list for your account. The <a href="/en/guides/antigravity-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity pricing guide</a> has the limits of each plan.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Multi-agent by default',
          id: 'multi-agent-default',
        },
        {
          type: 'paragraph',
          text: 'A single agy session is not a single linear chat. By default it dispatches and coordinates sub-agents within a task, breaking the work into pieces and managing them itself. You give it a goal and it organizes the steps under the hood. That is a real shift from the one-thread mental model most CLIs use.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'Multi-agent inside one task is different from running several sessions at once. agy coordinates its own sub-agents for the job in front of it. When you want to work on several independent projects or tasks at the same time, you run several independent agy sessions in parallel, which is exactly what <a href="/en/guides/ai-cli-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">an AI CLI agent swarm</a> is about. More on that in the last section.',
        },
      ],
    },
    {
      id: 'install',
      title: 'How to install Antigravity CLI',
      content: [
        {
          type: 'heading',
          level: 3,
          text: 'agy install: the short version',
          id: 'agy-install',
        },
        {
          type: 'paragraph',
          text: 'On macOS and Linux, run <code>curl -fsSL https://antigravity.google/cli/install.sh | bash</code>. On Windows, run <code>irm https://antigravity.google/cli/install.ps1 | iex</code> in PowerShell, which installs the binary under <code>%LOCALAPPDATA%</code>. Then open a new terminal and run <code>agy</code>. That is the whole agy install: there is no Node or Python runtime to set up first.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'macOS and Linux',
          id: 'install-mac-linux',
        },
        {
          type: 'paragraph',
          text: 'Run the official install script from your terminal. It downloads the binary, puts it on your PATH, and you are done.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'curl -fsSL https://antigravity.google/cli/install.sh | bash',
        },
        {
          type: 'paragraph',
          text: 'When it finishes, open a new terminal and run <code>agy</code> to confirm it is on your PATH. The first launch handles sign-in and, if you had Gemini CLI before, offers to bring your old config across (covered in the next section).',
        },
        {
          type: 'paragraph',
          text: 'For Homebrew, PATH and Keychain problems, read <a href="/en/guides/antigravity-cli-on-mac" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity CLI on Mac</a>. For Ubuntu, Debian, Fedora or a server over SSH, read <a href="/en/guides/antigravity-cli-on-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity CLI on Linux</a>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Windows',
          id: 'install-windows',
        },
        {
          type: 'paragraph',
          text: 'On Windows, use the PowerShell installer. It pulls the binary and installs it under <code>%LOCALAPPDATA%</code>, no admin rights or extra runtime required.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: 'irm https://antigravity.google/cli/install.ps1 | iex',
        },
        {
          type: 'paragraph',
          text: 'Open a new PowerShell window afterward so it reads the updated PATH, then run <code>agy</code> to start. If Windows does not recognize <code>agy</code> or blocks the installer, read <a href="/en/guides/antigravity-cli-on-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity CLI on Windows</a>.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'No Node, no Python, no package manager. If you have scripts or CI that still install Gemini CLI through npm and sign in with a personal Google account, that path no longer works. Swap it for the install script above and call <code>agy</code> instead of <code>gemini</code>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'How to update agy',
          id: 'update-agy',
        },
        {
          type: 'paragraph',
          text: 'Antigravity CLI looks for new versions and installs them in the background. To update it now and see which version you have, run:',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'agy update\nagy --version',
        },
        {
          type: 'paragraph',
          text: 'If you installed it with Homebrew, use <code>brew upgrade --cask antigravity-cli</code>, because that version does not update itself.',
        },
      ],
    },
    {
      id: 'first-run-migrate',
      title: 'First launch and migrating from Gemini CLI',
      content: [
        {
          type: 'paragraph',
          text: 'The first time you run <code>agy</code>, it signs you in with your Google account and then checks for an existing Gemini CLI setup. Antigravity reuses the same <code>~/.gemini</code> home directory, so it knows exactly where to look.',
        },
        {
          type: 'paragraph',
          text: 'If <code>~/.gemini</code> exists, agy shows a checklist of the Gemini CLI extensions and global settings it can convert. You can run the same conversion later with <code>agy plugin import gemini</code>, which moves your MCP servers into <code>~/.gemini/config/mcp_config.json</code>. Custom terminal themes may not carry over, and workspace skills in <code>.gemini/skills/</code> have to be moved to <code>.agents/skills/</code> by hand, as the <a href="https://antigravity.google/docs/cli/gcli-migration" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">official migration guide</a> explains.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Where the config lives',
          id: 'config-paths',
        },
        {
          type: 'list',
          items: [
            '<code>~/.gemini</code>: the shared home directory Antigravity reuses, so your existing data and history are right where you left them',
            '<code>~/.gemini/GEMINI.md</code>: your global instructions file, read on every session, the same way the old CLI used it',
            '<code>~/.gemini/antigravity-cli/settings.json</code>: the Antigravity CLI settings file, where the agy-specific configuration is stored',
          ],
        },
        {
          type: 'paragraph',
          text: 'Because <code>GEMINI.md</code> is still the global instructions file, any project conventions or persona you wrote for Gemini CLI keep working under agy with zero changes. Drop your rules there and every session reads them.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'If you never used Gemini CLI, there is nothing to migrate. agy just signs you in and starts fresh, and you can add a <code>~/.gemini/GEMINI.md</code> later whenever you want global instructions.',
        },
      ],
    },
    {
      id: 'essential-commands',
      title: 'Essential Antigravity CLI commands',
      content: [
        {
          type: 'paragraph',
          text: 'You can do almost everything with a handful of commands and flags. Here are the ones worth knowing from day one.',
        },
        {
          type: 'code',
          language: 'bash',
          code: '# Start a new session in the current project\nagy\n\n# Continue your last conversation\nagy -c\n\n# Resume a specific conversation by id\nagy --conversation <id>\n\n# Ask one question and print the answer\nagy -p "Explain what this project does"\n\n# Turbo mode: auto-approve actions, no confirmation prompts\nagy --dangerously-skip-permissions',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Starting and resuming sessions',
          id: 'start-resume',
        },
        {
          type: 'paragraph',
          text: 'Plain <code>agy</code> starts a new session in whatever directory you are in. <code>agy -c</code> picks up the most recent conversation in that directory right where it ended, which is the one you will reach for most. When you have several conversations and want a specific older one, <code>agy --conversation &lt;id&gt;</code> resumes it by id. <code>agy -p</code> answers one prompt and closes, which is useful in scripts.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Turbo mode (skip permissions)',
          id: 'turbo-skip-permissions',
        },
        {
          type: 'paragraph',
          text: 'The <code>--dangerously-skip-permissions</code> flag is the turbo, auto-approve mode. agy stops asking for confirmation and just runs. It is the fastest way to work, and it is exactly as risky as the name says, so use it on trusted tasks where you are happy for the agent to act without a checkpoint on every step.',
        },
        {
          type: 'paragraph',
          text: 'You may not need it. On a personal account agy starts in <code>auto</code> mode if the sandbox is available: it approves the edits in your project, runs commands inside the sandbox and asks you about the risky ones. Press <strong>Shift+Tab</strong> to change the mode. <code>accept-edits</code> approves edits and asks about commands, and <code>default</code> asks about both.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Choosing a model',
          id: 'auto-model',
        },
        {
          type: 'paragraph',
          text: 'You do not have to pass a model flag: agy starts with a default, and whatever you pick persists for the rest of the conversation. To change it, type <code>/model</code> inside a session or start with <code>agy --model &lt;id&gt;</code>. Run <code>agy models</code> to see the ids your plan includes, since the list differs between the free tier and paid Google AI plans.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'MCP servers',
          id: 'mcp-servers',
        },
        {
          type: 'paragraph',
          text: 'Antigravity CLI supports MCP servers, and if you imported your Gemini CLI config they are already wired in. Global servers live in <code>~/.gemini/config/mcp_config.json</code> and per-project ones in <code>.agents/mcp_config.json</code>. Add one with <code>agy mcp add</code> or edit the JSON directly, then type <code>/mcp</code> inside a session to check its status.',
        },
        {
          type: 'code',
          language: 'json',
          code: '// ~/.gemini/config/mcp_config.json\n{\n  "mcpServers": {\n    "my-server": {\n      "command": "npx",\n      "args": ["-y", "@my/mcp-server"]\n    }\n  }\n}',
        },
        {
          type: 'paragraph',
          text: 'Once a server is in that file, agy connects to it on the next session and its tools become available inside the agent. The <code>mcpServers</code> format is the one Gemini CLI used. For a remote server, put the address in <code>serverUrl</code> (<code>url</code> also works). Antigravity does not read the old <code>httpUrl</code> and <code>sseUrl</code> keys.',
        },
      ],
    },
    {
      id: 'multiple-sessions',
      title: 'Running multiple Antigravity CLI sessions in parallel',
      content: [
        {
          type: 'paragraph',
          text: 'One agy session coordinates sub-agents for the task in front of it. But often you want to push on several fronts at once: a feature in one project, a bug fix in another, docs in a third. Each of those is its own agy session, its own process, with its own conversation and context. Running them at the same time is where a visual workspace earns its place.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm in List mode with agents, statuses, current activities and project shortcuts',
          src: '/images/guides/workspace-list.webp',
          caption: 'CodeAgentSwarm List view: each session shows its agent, status and current activity. Sample tasks shown.',
        },
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm is a desktop app for macOS, Windows and Linux built for exactly this. It gives you multiple terminals in one window, and in the SELECT AI AGENT picker you choose the agent per terminal: claude-code, codex cli, or antigravity. Set several terminals to antigravity and you have a control room for parallel agy sessions, all in one place.',
        },
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm is not a model provider. Each agy session keeps using your own Google sign-in and your own Antigravity install. The app just gives the sessions a home and adds the things that matter once you are running more than one:',
        },
        {
          type: 'list',
          items: [
            'Per-terminal dynamic titles, so instead of identical "agy" tabs you see what each session is actually doing right now',
            'Desktop notifications the moment a session finishes or stops to ask you something, so you stop babysitting tabs (more in the <a href="/en/guides/codeagentswarm-notifications" class="text-neon-cyan hover:text-neon-purple transition-colors">notifications guide</a>)',
            'Searchable conversation history across every session, so you can trace what any agy session did and resume it later (see the <a href="/en/guides/claude-code-history" class="text-neon-cyan hover:text-neon-purple transition-colors">conversation history guide</a>)',
            'A kanban board your sessions update themselves over MCP, keeping the big picture in one view',
            'Turbo Mode with granular permissions, so a session moves fast on safe operations while risky ones stay gated (see the <a href="/en/guides/claude-code-yolo-mode-explained" class="text-neon-cyan hover:text-neon-purple transition-colors">Turbo Mode guide</a>)',
            'Per-terminal live file diffs, so overlapping edits between sessions never surprise you (see the <a href="/en/guides/view-claude-code-changes-real-time" class="text-neon-cyan hover:text-neon-purple transition-colors">real-time changes guide</a>)',
          ],
        },
        {
          type: 'paragraph',
          text: 'For the step-by-step on running several agy sessions at once, see <a href="/en/guides/run-multiple-antigravity-cli-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">running multiple Antigravity CLI sessions</a>. If you are still deciding whether to move off the old tool, <a href="/en/guides/antigravity-cli-vs-gemini-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity CLI vs Gemini CLI</a> lays out exactly what changed. And because antigravity sits next to Claude Code and Codex CLI in the same picker, the same workspace also runs <a href="/en/guides/run-multiple-claude-code-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">multiple Claude Code sessions</a> and <a href="/en/guides/run-multiple-codex-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">multiple Codex sessions</a> when a task fits one of them better.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Start with one agy session to get a feel for the multi-agent behavior. When you find yourself wanting a second and a third going at once, open them as separate terminals in CodeAgentSwarm and let the dynamic titles and notifications keep you oriented. The <a href="/en/guides/antigravity-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity agent swarm guide</a> covers that workflow end to end: worktree isolation, why approval mode does not scale past one agent, and how to keep every session supervisable.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'What is Antigravity CLI (agy)?',
      answer: 'Antigravity CLI is Google\'s official command-line coding agent, run with the agy command. It is the direct successor to Gemini CLI, which stopped serving free and Google AI Pro and Ultra accounts in June 2026. agy ships as a single compiled binary, offers Gemini and Claude models in one terminal, and is multi-agent by default, meaning one session coordinates its own sub-agents within a task.',
    },
    {
      question: 'How do I install Antigravity CLI?',
      answer: 'On macOS and Linux, run curl -fsSL https://antigravity.google/cli/install.sh | bash. On Windows, run the PowerShell installer with irm https://antigravity.google/cli/install.ps1 | iex, which installs it under %LOCALAPPDATA%. It is a single binary, so there is no Node or Python runtime to set up first. Open a new terminal afterward and run agy to start.',
    },
    {
      question: 'How do I update agy?',
      answer: 'Run agy update, and then agy --version to see the version you have. Antigravity CLI also updates itself in the background. If you installed it with Homebrew on a Mac, run brew upgrade --cask antigravity-cli.',
    },
    {
      question: 'Is agy the same thing as Antigravity CLI?',
      answer: 'Yes. agy is the command you type; Antigravity CLI is the tool it runs. Google ships Antigravity CLI as a single binary called agy, so "agy install" and "install Antigravity CLI" mean the same thing. On Windows the file is agy.exe, in %LOCALAPPDATA%\\agy\\bin.',
    },
    {
      question: 'Is Antigravity CLI free?',
      answer: 'Yes. You sign in with a Google account and get a free weekly quota, while Google AI Pro and Ultra add higher limits that refresh every five hours. CodeAgentSwarm does not change that, since it is not a model provider. Each agy session keeps using your own Google sign-in, whether you run one session or several in parallel.',
    },
    {
      question: 'Does Antigravity CLI replace Gemini CLI?',
      answer: 'For individual developers, yes. On June 18, 2026 Gemini CLI stopped serving free and Google AI Pro and Ultra accounts, and Google moved those users to Antigravity CLI, as announced on the Google Developers Blog. Gemini CLI remains for enterprise Gemini Code Assist customers. agy reuses the same ~/.gemini home directory and reads global instructions from ~/.gemini/GEMINI.md, so your old config and conventions carry over. On first launch it offers to convert your Gemini CLI extensions and settings, including MCP servers.',
    },
    {
      question: 'What models does Antigravity CLI support?',
      answer: 'It depends on your plan. Every plan has Gemini Helium and Gemini Hydrogen. Paid Google AI Pro and Ultra add Gemini Neon, Gemini Carbon, Orchestrator, Claude Sonnet 5.5 and Claude Opus 5.5. Switch with /model or --model, and run agy models to see the list for your account.',
    },
    {
      question: 'How do I run multiple Antigravity CLI sessions at once?',
      answer: 'Each agy session is an independent process, so you can open several at the same time, one per project or task. The cleanest way is CodeAgentSwarm, a desktop app where you set each terminal to antigravity in the SELECT AI AGENT picker and get dynamic titles, desktop notifications, and searchable history across all of them in one workspace.',
    },
    {
      question: 'Does Antigravity CLI work on Windows?',
      answer: 'Yes. Windows is supported through a PowerShell installer that places the binary under %LOCALAPPDATA% with no admin rights or extra runtime needed. CodeAgentSwarm also runs on Windows, so you can run multiple agy sessions in parallel there in the same visual workspace.',
    },
  ],
}

export default guide
