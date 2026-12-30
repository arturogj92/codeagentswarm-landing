import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'how-to-use-antigravity-cli',
    locale: 'en',
    title: 'How to Use Antigravity CLI (agy): Install, Commands, and Multiple Sessions',
    metaTitle: 'How to use Antigravity CLI (agy) from install to first task',
    metaDescription: 'Install agy on Windows, macOS or Linux. Diagnose a missing command, check login and quota, resume a session and divide a task between two agents.',
    intro: `Install Antigravity CLI with the script for your operating system. Open a new terminal in your project and run agy --version, then agy. After signing in, use agy models to check access and agy usage to see your personal quota.

If you already use Gemini CLI, check which settings and MCP servers migrated before starting your first task. The command agy install only works once your terminal can already find agy. <a href="#agy-path" class="text-neon-cyan hover:text-neon-purple transition-colors">Check which agy your shell finds.</a>`,
    ctaText: 'Run Antigravity and Codex side by side in CodeAgentSwarm. Check which task needs an answer and review the files each session changed.',
    ctaAgent: 'antigravity',
    highlightedWords: ['Antigravity CLI', 'agy'],
    publishedAt: '2026-06-29',
    updatedAt: '2026-12-30',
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
          text: 'Before you migrate, check the executable, the models your account can use and how you want to split the work.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'One binary, no runtime',
          id: 'single-binary',
        },
        {
          type: 'paragraph',
          text: 'The installer supplies a single executable called <code>agy</code>, or <code>agy.exe</code> on Windows. The CLI itself runs without Node.js or Python. Projects and MCP servers can still require their own dependencies.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Several model families in one terminal',
          id: 'eight-models',
        },
        {
          type: 'paragraph',
          text: 'Run <code>agy models</code> after signing in. Free and Google AI Plus include Gemini Helium and Gemini Hydrogen. Paid Pro and Ultra add models from Google and partners. A trial can have a smaller selection. Compare the output with the <a href="https://antigravity.google/docs/models/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">model catalog</a> and <a href="/en/guides/antigravity-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">the plans and quotas</a>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'One change or several independent tasks?',
          id: 'multi-agent-default',
        },
        {
          type: 'paragraph',
          text: 'One session can delegate subtasks. For a shipping bug, ask one agent to find the fee calculation and another to locate the tests. Ask both for file names and line numbers before anyone edits.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'If the tasks need separate edits, choose who owns each file. <a href="/en/guides/ai-cli-agent-swarm#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">Try splitting the shipping fix and its regression test</a> before you start a second writer.',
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
          text: 'Do I download agy or run agy install?',
          id: 'agy-install',
        },
        {
          type: 'paragraph',
          text: 'Start with the installer for your system below. On Windows we checked <code>agy install --help</code> with version 1.5.29. The <code>install</code> subcommand configures paths and shell settings once the executable is already present. If your shell cannot find <code>agy</code>, open a new terminal after installation and check <code>agy --version</code>.',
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
          content: 'The commands above download and run scripts. Check the source against <a href="https://antigravity.google/docs/cli/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Google’s CLI documentation</a> and inspect the script before running it. On a managed computer use your organization’s approved installation method.',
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
      id: 'agy-path',
      title: 'Why does my terminal still say “agy: command not found”?',
      content: [
        {
          type: 'paragraph',
          text: 'Open a new terminal first. The installer can add a folder to PATH while your existing shell still has its old value. Check the command and the file separately. If your shell already finds the right executable, changing PATH will not fix a login or quota error.',
        },
        {
          type: 'demo',
          demo: 'agy-path',
          caption: 'Pick the result you see. No commands run here and you do not need to paste terminal output.',
        },
        {
          type: 'paragraph',
          text: 'On a Windows system with Antigravity CLI 1.5.29, PowerShell returned one application and <code>True</code>. We confirmed the version with <code>agy --version</code>. If only CodeAgentSwarm opens a different copy, compare the detected path in <strong>Settings → Providers → Antigravity</strong> with the first match. Check any custom path before changing the system-wide configuration.',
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
            '<code>~/.gemini</code> contains data for several Google tools. Check each tool’s own directory before moving or cleaning files.',
            '<code>~/.gemini/GEMINI.md</code>: your global instructions file, read on every session, the same way the old CLI used it',
            '<code>~/.gemini/antigravity-cli/settings.json</code>: the Antigravity CLI settings file, where the agy-specific configuration is stored',
          ],
        },
        {
          type: 'paragraph',
          text: 'Review the instructions in <code>GEMINI.md</code> and check which tools and extensions came across. Keep the original configuration until your first project works.',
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
          text: 'From a new terminal, check the installed version, available options and login status. We verified these options in the Windows help for agy 1.5.29. With a Google account, a signed-out status means you need to sign in before checking quota.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `agy --version
agy --help
agy login --status`,
        },
        {
          type: 'heading',
          level: 3,
          text: 'Starting and resuming sessions',
          id: 'start-resume',
        },
        {
          type: 'paragraph',
          text: 'Open the original project folder. Use <code>agy</code> to start, <code>agy -c</code> to continue the most recent conversation there or <code>/resume</code> inside a session to choose one. If the list looks incomplete, <a href="/en/guides/antigravity-cli-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">find a missing agy session</a>. The shell command <code>agy conversations list</code> defaults to the 20 largest conversations, which can hide yesterday’s short chat.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Choose what agy can approve',
          id: 'turbo-skip-permissions',
        },
        {
          type: 'paragraph',
          text: 'Check <code>/permissions</code> before the first edit. For a review, try <code>agy --mode=plan</code> and ask for the files and tests the change would affect. Review the proposed steps before switching modes.',
        },
        {
          type: 'paragraph',
          text: 'The <code>accept-edits</code> mode can approve workspace edits. <code>auto</code> requires a supported sandbox and an eligible account. The separate <code>--dangerously-skip-permissions</code> option requests broad tool approval. Leave it off during setup. <a href="/en/guides/antigravity-yolo-mode" class="text-neon-cyan hover:text-neon-purple transition-colors">Compare the modes and explicit rules</a>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Choosing a model',
          id: 'auto-model',
        },
        {
          type: 'paragraph',
          text: 'Select a model with <code>/model</code> inside a session. To request a specific model at startup, use <code>agy --model &lt;id&gt;</code> with an ID from <code>agy models</code>. For one question in a script, <code>agy -p "Explain the test command"</code> prints the answer and exits. Model calls can consume quota.',
        },
        {
          type: 'paragraph',
          text: 'With a personal Google account, run <code>agy usage</code>. Read the remaining amount and reset time for the group that contains your model. If two limits appear, <a href="/en/guides/antigravity-plans-and-pricing#quota-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">compare your five-hour and weekly balances</a> before starting another job. With a Gemini API key, check Google AI Studio instead. See Google’s <a href="https://antigravity.google/docs/cli/commands/usage/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">quota guide</a>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'MCP servers',
          id: 'mcp-servers',
        },
        {
          type: 'paragraph',
          text: 'After a migration, list configured servers before adding another copy. Global definitions live in <code>~/.gemini/config/mcp_config.json</code>. Check the project’s <code>.agents/mcp_config.json</code> too. Review the command and source of each server before enabling it.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `agy mcp list
agy mcp add --help`,
        },
        {
          type: 'paragraph',
          text: 'Use <code>/mcp</code> in the session to check which servers actually connected. If a migrated remote server is missing, verify its URL field and authentication. Keep the output private if it contains internal server names.',
        },
      ],
    },
    {
      id: 'multiple-sessions',
      title: 'Running multiple Antigravity CLI sessions in parallel',
      content: [
        {
          type: 'paragraph',
          text: 'For a shared task, use <code>/swarm</code> if your version offers it. For independent tasks, open a session in each working directory. Before editing the same repository in parallel, use separate Git worktrees and check which files each task will touch.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm in List mode with agents, statuses, current activities and project shortcuts',
          src: '/images/guides/workspace-list.webp',
          caption: 'CodeAgentSwarm List view: each session shows its agent, status and current activity. Sample tasks shown.',
        },
        {
          type: 'paragraph',
          text: 'In CodeAgentSwarm on macOS, Windows or Linux, choose Antigravity in one terminal and Codex in another. Point them to their respective folders. Give the first agent the implementation and the second the test.',
        },
        {
          type: 'paragraph',
          text: 'Each CLI keeps its own sign-in. Two Antigravity sessions under one account can share the same quota. CodeAgentSwarm helps you follow the work in both terminals.',
        },
        {
          type: 'list',
          items: [
            'Per-terminal dynamic titles, so instead of identical "agy" tabs you see what each session is actually doing right now',
            'Desktop notifications the moment a session finishes or stops to ask you something, so you stop babysitting tabs (more in the <a href="/en/guides/codeagentswarm-notifications" class="text-neon-cyan hover:text-neon-purple transition-colors">notifications guide</a>)',
            'In CodeAgentSwarm 2.6.0, search the available local Antigravity titles. For a file buried in a message, <a href="/en/guides/claude-code-history#search-coverage" class="text-neon-cyan hover:text-neon-purple transition-colors">check which other agents support message search</a>.',
            'A kanban board your sessions update themselves over MCP, keeping the big picture in one view',
            'Review approvals for each task. Check the <a href="/en/guides/antigravity-yolo-mode" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity CLI permission modes</a> before allowing unattended work.',
            'Review <a href="/en/guides/view-claude-code-changes-real-time" class="text-neon-cyan hover:text-neon-purple transition-colors">file changes</a> before merging and rerun the tests on the combined result.',
          ],
        },
        {
          type: 'paragraph',
          text: 'For the step-by-step on running several agy sessions at once, see <a href="/en/guides/run-multiple-antigravity-cli-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">running multiple Antigravity CLI sessions</a>. If you are still deciding whether to move off the old tool, <a href="/en/guides/antigravity-cli-vs-gemini-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity CLI vs Gemini CLI</a> lays out exactly what changed. And because antigravity sits next to Claude Code and Codex CLI in the same picker, the same workspace also runs <a href="/en/guides/run-multiple-claude-code-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">multiple Claude Code sessions</a> and <a href="/en/guides/run-multiple-codex-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">multiple Codex sessions</a> when a task fits one of them better.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'If both agents change the same file, stop one and check the diff. <a href="/en/guides/antigravity-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Compare native /swarm, Agent View and separate worktrees</a> with the same two-file task.',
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
      answer: 'Yes. The executable is agy on macOS and Linux and agy.exe on Windows. Download it first. In agy 1.5.29 the command agy install configures paths and shell settings for the executable you already have.',
    },
    {
      question: 'Is Antigravity CLI free?',
      answer: 'Yes. Free and Google AI Plus have weekly limits. Paid Google AI Pro and Ultra have both a five-hour limit and a weekly cap. Some Pro trials have lower allowances. With a personal Google account, check agy usage for each model group.',
    },
    {
      question: 'Does Antigravity CLI replace Gemini CLI?',
      answer: 'For individual developers, yes. On June 18, 2026 Gemini CLI stopped serving free and Google AI Pro and Ultra accounts, and Google moved those users to Antigravity CLI, as announced on the Google Developers Blog. Gemini CLI remains for enterprise Gemini Code Assist customers. agy reuses the same ~/.gemini home directory and reads global instructions from ~/.gemini/GEMINI.md, so your old config and conventions carry over. On first launch it offers to convert your Gemini CLI extensions and settings, including MCP servers.',
    },
    {
      question: 'What models does Antigravity CLI support?',
      answer: 'Run agy models after signing in. Free and Google AI Plus include Gemini Helium and Gemini Hydrogen. Paid Pro and Ultra add frontier Gemini models and partner models. Availability varies by account.',
    },
    {
      question: 'How do I run multiple Antigravity CLI sessions at once?',
      answer: 'Open a session in each project directory. For concurrent edits in one repository, separate the files with Git worktrees. Use /swarm for coordinated work if supported, or CodeAgentSwarm to follow Antigravity and other CLIs in one window.',
    },
    {
      question: 'Does Antigravity CLI work on Windows?',
      answer: 'Yes. Windows is supported through a PowerShell installer that places the binary under %LOCALAPPDATA% with no admin rights or extra runtime needed. CodeAgentSwarm also runs on Windows, so you can run multiple agy sessions in parallel there in the same visual workspace.',
    },
  ],
}

export default guide
