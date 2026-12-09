import type { Guide } from '../types'

const link = 'text-neon-cyan hover:text-neon-purple transition-colors'

export const guide: Guide = {
  meta: {
    slug: 'claude-code-on-mac',
    locale: 'en',
    title: 'How to Install Claude Code on Mac (Apple Silicon and Intel)',
    metaTitle: 'How to Install Claude Code on Mac: Homebrew or One Line (2026)',
    metaDescription: 'Install Claude Code on macOS with the official one-line installer or Homebrew. Requirements, the zsh "command not found" fix, Keychain login, updates, uninstall and running several sessions.',
    intro: `Claude Code runs natively on macOS, on Apple Silicon and Intel Macs. Open Terminal, run "curl -fsSL https://claude.ai/install.sh | bash", then type "claude" inside a project folder and log in. You need macOS 13 or later. If you manage your tools with Homebrew, "brew install --cask claude-code" installs the same binary.

In this guide we cover both install methods and how they differ on updates, the "command not found: claude" error that zsh shows when the install folder is not on your PATH, where the login is stored, and how to remove Claude Code cleanly.

Once it is running, we also show how to go from one Terminal tab to several Claude Code sessions working in parallel on the same Mac.`,
    ctaText: 'CodeAgentSwarm runs on macOS, on Apple Silicon and Intel. Download it free and run several Claude Code terminals side by side, with notifications, searchable history and live diffs.',
    ctaAgent: 'claude-code',
    highlightedWords: ['Claude Code', 'Mac'],
    publishedAt: '2026-12-09',
    updatedAt: '2026-12-09',
    alternateSlug: 'claude-code-en-mac',
  },
  sections: [
    {
      id: 'quick-install',
      title: 'Quick answer: install Claude Code on Mac in one line',
      content: [
        {
          type: 'callout',
          variant: 'tip',
          content: 'Quick answer: run the official installer in Terminal. No sudo, no Node.js, no Homebrew. When it finishes, open a new Terminal window, type <code>claude</code> in your project and log in.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `# Official native installer (recommended)
curl -fsSL https://claude.ai/install.sh | bash

# Verify the install
claude --version

# Start it inside a project
cd ~/my-project
claude`,
        },
        {
          type: 'paragraph',
          text: 'The installer puts the launcher in <code>~/.local/bin/claude</code>, keeps the downloaded versions under <code>~/.local/share/claude</code> and updates itself in the background. Every command in this guide comes from the <a href="https://code.claude.com/docs/en/setup" target="_blank" rel="noopener noreferrer" class="' + link + '">official Claude Code setup documentation</a>, checked on December 9, 2026.',
        },
      ],
    },
    {
      id: 'requirements',
      title: 'Requirements',
      content: [
        {
          type: 'list',
          items: [
            'macOS 13.0 (Ventura) or later. On older versions the binary does not start.',
            'An Apple Silicon or Intel Mac. Anthropic publishes a build for each, and the installer picks the right one.',
            'At least 4 GB of RAM and an internet connection.',
            'Zsh or Bash. Zsh is the default shell on macOS.',
            'A Claude Pro, Max, Ultra, Team, Enterprise or Console account. The free claude.ai plan does not include Claude Code.',
          ],
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'You do not need Node.js. It only matters if you choose the npm package, which requires Node.js 22 or later and still installs a binary that does not use Node at runtime.',
        },
      ],
    },
    {
      id: 'homebrew',
      title: 'Install with Homebrew',
      content: [
        {
          type: 'paragraph',
          text: 'If Homebrew already manages the rest of your tools, Claude Code is available as a cask. The trade-off is updates: a Homebrew install does not update itself, so you upgrade it like any other package.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `# Stable channel, usually about a week behind
brew install --cask claude-code

# Or the latest channel
brew install --cask claude-code@latest

# Later, to update
brew upgrade claude-code   # or claude-code@latest`,
        },
        {
          type: 'heading',
          level: 3,
          text: 'Native installer, Homebrew or npm?',
          id: 'which-install-method',
        },
        {
          type: 'table',
          headers: ['Method', 'Command', 'Updates', 'Best for'],
          rows: [
            ['Native installer', '<code>curl -fsSL https://claude.ai/install.sh | bash</code>', 'Automatic, in the background', 'Most people'],
            ['Homebrew', '<code>brew install --cask claude-code</code>', 'Manual: <code>brew upgrade claude-code</code>', 'Macs where Homebrew manages everything'],
            ['npm', '<code>npm install -g @anthropic-ai/claude-code@latest</code>', 'Manual: run the same command again', 'Setups that already pin tools through Node.js 22+'],
          ],
          caption: 'Install methods for macOS listed in the official setup documentation, checked December 9, 2026.',
        },
        {
          type: 'paragraph',
          text: 'Pick one and stay with it. Two installs on the same Mac are the usual reason <code>claude --version</code> shows an old number after an update. <code>which -a claude</code> lists every copy on your PATH.',
        },
      ],
    },
    {
      id: 'first-run-and-login',
      title: 'First run and logging in',
      content: [
        {
          type: 'list',
          items: [
            'Open Terminal (or iTerm2, Ghostty, Warp or the terminal inside your editor) in a project folder and type <code>claude</code>.',
            'Your browser opens with the Anthropic login. Sign in with your Claude account.',
            'If the browser does not open, press <code>c</code> to copy the login URL and paste it into any browser.',
            'If the <code>ANTHROPIC_API_KEY</code> environment variable is set, Claude Code asks you once to approve the key and skips the browser.',
          ],
        },
        {
          type: 'paragraph',
          text: 'On macOS your login is stored in the encrypted Keychain, not in a plain file. Inside a session, <code>/login</code> switches account and <code>/logout</code> signs you out. If something looks wrong afterwards, <code>claude doctor</code> prints a read-only report of your install and your settings.',
        },
      ],
    },
    {
      id: 'troubleshooting',
      title: 'Common Mac errors and how to fix them',
      content: [
        {
          type: 'heading',
          level: 3,
          text: 'zsh: command not found: claude',
          id: 'command-not-found',
        },
        {
          type: 'paragraph',
          text: 'This is the error most people hit. zsh only finds the launcher if <code>~/.local/bin</code> is on your PATH, and the installer does not add it for you. Open a new Terminal window first so zsh reloads its configuration. If it still fails, add the folder yourself:',
        },
        {
          type: 'code',
          language: 'bash',
          code: `echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
claude --version`,
        },
        {
          type: 'paragraph',
          text: 'If you switched your Mac to Bash, put the same line in <code>~/.bash_profile</code>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Other errors',
          id: 'other-errors',
        },
        {
          type: 'list',
          items: [
            '<strong>"dyld: Symbol not found" or "Abort trap: 6":</strong> your macOS is older than 13.0. Update macOS. Installing through Homebrew does not help, because it downloads the same binary.',
            '<strong><code>claude doctor</code> warns that the macOS Keychain is not writable:</strong> this happens when the login keychain is locked, for example over SSH. Run <code>security unlock-keychain ~/Library/Keychains/login.keychain-db</code>, then <code>/logout</code> and <code>/login</code> again.',
            '<strong>Search or <code>@file</code> mentions fail:</strong> Claude Code relies on ripgrep. Run <code>brew install ripgrep</code> and set <code>USE_BUILTIN_RIPGREP</code> to <code>0</code> in the <code>env</code> block of your settings.',
            '<strong>Permission errors with npm:</strong> never use <code>sudo npm install -g</code>. Switch to the native installer, which needs no root.',
            '<strong>The version does not change after updating:</strong> you have two installs. Run <code>which -a claude</code> and remove the one you do not use.',
          ],
        },
        {
          type: 'paragraph',
          text: 'The binary is signed by Anthropic PBC and notarized by Apple, so macOS should not block it. For anything else, the <a href="https://code.claude.com/docs/en/troubleshoot-install" target="_blank" rel="noopener noreferrer" class="' + link + '">official install troubleshooting page</a> lists every known error with its fix.',
        },
      ],
    },
    {
      id: 'update-and-uninstall',
      title: 'Updating and uninstalling',
      content: [
        {
          type: 'paragraph',
          text: 'The native install updates itself. To force a check, run <code>claude update</code>. Homebrew and npm installs only change when you upgrade them.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `# Uninstall the native install
rm -f ~/.local/bin/claude
rm -rf ~/.local/share/claude

# Uninstall the Homebrew cask
brew uninstall --cask claude-code   # or claude-code@latest

# Uninstall the npm package
npm uninstall -g @anthropic-ai/claude-code`,
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'Those commands leave your settings and session history in place. Deleting <code>~/.claude</code> and <code>~/.claude.json</code> removes them for good, including allowed tools and MCP server configuration. Only do it if you want a clean slate.',
        },
      ],
    },
    {
      id: 'claude-desktop-on-mac',
      title: 'What about the Claude desktop app for Mac?',
      content: [
        {
          type: 'paragraph',
          text: 'Anthropic also ships a <a href="https://code.claude.com/docs/en/desktop" target="_blank" rel="noopener noreferrer" class="' + link + '">Claude desktop app</a> that includes Claude Code in a graphical interface. If you want Anthropic\'s own app, start there. It can live on the same Mac as the CLI.',
        },
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm solves a different problem: running several terminal agents at once and keeping track of them. It works with the Claude Code CLI you just installed and mixes it with Codex and other agents in the same window. The <a href="/en/guides/claude-code-gui" class="' + link + '">Claude Code GUI guide</a> shows what that looks like next to the raw terminal.',
        },
      ],
    },
    {
      id: 'multiple-sessions-on-mac',
      title: 'Running several Claude Code sessions on a Mac',
      content: [
        {
          type: 'paragraph',
          text: 'With Claude Code working, the next limit shows up quickly: one terminal is one task at a time. You hand Claude a job and wait. More tabs in Terminal or iTerm2 help, until you lose track of which session finished, which one is waiting for permission and what each one changed.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm in List mode with agents, statuses, current activities and project shortcuts',
          src: '/images/guides/workspace-list.webp',
          caption: 'CodeAgentSwarm List view: each session shows its agent, status and current activity. Sample tasks shown.',
        },
        {
          type: 'paragraph',
          text: '<a href="/en" class="' + link + '">CodeAgentSwarm</a> is a desktop app for exactly that, and it runs on macOS on Apple Silicon and Intel. It puts several Claude Code terminals side by side and adds native macOS notifications when an agent finishes or needs input, searchable history across every session and a live diff of what each terminal changed.',
        },
        {
          type: 'paragraph',
          text: 'Good next steps: <a href="/en/guides/how-to-use-multiple-claude-code-terminals" class="' + link + '">how to use multiple Claude Code terminals</a> and <a href="/en/guides/run-multiple-claude-code-sessions" class="' + link + '">run multiple Claude Code sessions</a>. Setting up Codex on the same Mac? See <a href="/en/guides/codex-cli-on-mac" class="' + link + '">Codex CLI on Mac</a>. On another machine, there are guides for <a href="/en/guides/claude-code-on-windows" class="' + link + '">Windows</a> and <a href="/en/guides/claude-code-on-linux" class="' + link + '">Linux</a> too.',
        },
      ],
    },
    {
      id: 'conclusion',
      title: 'Conclusion',
      content: [
        {
          type: 'paragraph',
          text: 'On a Mac, Claude Code is one curl command away, or one Homebrew cask if you prefer to manage updates yourself. If zsh cannot find it, add <code>~/.local/bin</code> to your PATH. When a single terminal stops being enough, CodeAgentSwarm is there to run several at once.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does Claude Code work on Mac?',
      answer: 'Yes. Claude Code runs natively on macOS 13.0 or later, on both Apple Silicon and Intel Macs. It needs at least 4 GB of RAM and a Claude Pro, Max, Ultra, Team, Enterprise or Console account.',
    },
    {
      question: 'How do I install Claude Code on a Mac?',
      answer: 'Open Terminal and run "curl -fsSL https://claude.ai/install.sh | bash". Open a new Terminal window, go to your project folder and type "claude". The installer needs no sudo and no Node.js, and it keeps Claude Code updated in the background.',
    },
    {
      question: 'Can I install Claude Code with Homebrew?',
      answer: 'Yes. Run "brew install --cask claude-code" for the stable channel or "brew install --cask claude-code@latest" for the latest one. Homebrew installs do not update themselves, so run "brew upgrade claude-code" when you want a newer version.',
    },
    {
      question: 'Why does my Mac say "command not found: claude"?',
      answer: 'The launcher lives in ~/.local/bin, and zsh only finds it if that folder is on your PATH. Open a new Terminal window. If it still fails, add the line export PATH="$HOME/.local/bin:$PATH" to your ~/.zshrc and run "source ~/.zshrc".',
    },
    {
      question: 'Do I need Node.js to run Claude Code on macOS?',
      answer: 'No. The native installer and the Homebrew cask install a standalone binary. Node.js 22 or later is only needed if you choose the npm package, and even then the binary does not use Node at runtime.',
    },
    {
      question: 'Does CodeAgentSwarm work on macOS?',
      answer: 'Yes. CodeAgentSwarm runs on macOS on Apple Silicon and Intel, and also on Windows and Linux. It uses your existing Claude Code install and lets you run several sessions in parallel.',
    },
  ],
}

export default guide
