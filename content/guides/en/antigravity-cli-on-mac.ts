import type { Guide } from '../types'

const link = 'text-neon-cyan hover:text-neon-purple transition-colors'

export const guide: Guide = {
  meta: {
    slug: 'antigravity-cli-on-mac',
    locale: 'en',
    title: 'How to Install Antigravity CLI (agy) on Mac',
    metaTitle: 'Install Antigravity CLI (agy) on Mac: Script or Homebrew',
    metaDescription: 'Install Antigravity CLI (agy) on a Mac with Google\'s script or Homebrew. Sign in, fix "zsh: command not found: agy", update it and uninstall it.',
    intro: `Antigravity CLI runs natively on macOS, on Apple Silicon and Intel. Open Terminal, run "curl -fsSL https://antigravity.google/cli/install.sh | bash", then type "agy" inside a project folder and sign in with your Google account. With Homebrew, "brew install --cask antigravity-cli" installs the same program.

This guide helps you choose between the two. It also covers the first sign-in, updates, how to uninstall agy and the errors that appear on a Mac, such as "zsh: command not found: agy".

Once agy is running, we also show how to keep several Antigravity sessions working at the same time on one Mac.`,
    ctaText: 'Keep Antigravity and Codex in one window on macOS. Follow task status, see which session needs input and check the files each agent changed.',
    ctaAgent: 'antigravity',
    highlightedWords: ['Antigravity CLI', 'Mac'],
    publishedAt: '2026-12-29',
    updatedAt: '2026-12-30',
    alternateSlug: 'antigravity-cli-en-mac',
    relatedSlug: 'run-multiple-antigravity-cli-sessions',
  },
  sections: [
    {
      id: 'quick-install',
      title: 'Quick answer: install Antigravity CLI on Mac',
      content: [
        {
          type: 'callout',
          variant: 'tip',
          content: 'Quick answer: run Google\'s script in Terminal, open a new Terminal window and type <code>agy</code> in your project folder. You do not need sudo, Node.js or Python.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `# Google's install script
curl -fsSL https://antigravity.google/cli/install.sh | bash

# Or Homebrew. Choose one of the two
brew install --cask antigravity-cli

# In a new Terminal window: check it and start it inside a project
agy --version
cd ~/my-project
agy`,
        },
        {
          type: 'paragraph',
          text: 'The script is on Google\'s <a href="https://antigravity.google/docs/getting-started?tab=cli" target="_blank" rel="noopener noreferrer" class="' + link + '">getting started page</a> and the Homebrew package on its <a href="https://formulae.brew.sh/cask/antigravity-cli" target="_blank" rel="noopener noreferrer" class="' + link + '">cask page</a>. We checked both on December 29, 2026. For everyday agy commands on any system, read <a href="/en/guides/how-to-use-antigravity-cli" class="' + link + '">How to use Antigravity CLI</a>.',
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
            'A Mac with Apple Silicon or Intel. Google publishes a build for each, and both install methods pick the right one.',
            'macOS 12 or later if you install with Homebrew. Google gives no minimum version for the CLI. Its desktop app needs macOS 13.',
            'A Google account. Free and Google AI Plus have weekly limits. Paid Pro and Ultra add a five-hour window and a weekly cap. <a href="/en/guides/antigravity-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Compare plans and prices</a>.',
            'Git is optional, but keep your project in a repository. You can then review and undo every change the agent makes.',
          ],
        },
      ],
    },
    {
      id: 'install-methods',
      title: 'Install script or Homebrew: which one to choose',
      content: [
        {
          type: 'table',
          headers: ['', 'Install script', 'Homebrew'],
          rows: [
            ['Install', '<code>curl -fsSL https://antigravity.google/cli/install.sh | bash</code>', '<code>brew install --cask antigravity-cli</code>'],
            ['Program', '<code>~/.local/bin/agy</code>', '<code>/opt/homebrew/bin/agy</code> on Apple Silicon, <code>/usr/local/bin/agy</code> on Intel'],
            ['Updates', 'Automatic, in the background', 'When you run <code>brew upgrade --cask antigravity-cli</code>'],
            ['Uninstall', 'You delete the program', '<code>brew uninstall --cask antigravity-cli</code>'],
          ],
          caption: 'The two ways to install Antigravity CLI on macOS.',
        },
        {
          type: 'paragraph',
          text: 'Use the script if you want agy to keep itself up to date. Use Homebrew if you already manage your tools with it and want to decide when each update arrives. The Homebrew package turns automatic updates off and tells you to run <code>brew upgrade</code> instead of <code>agy update</code>.',
        },
        {
          type: 'paragraph',
          text: 'Check the package name before you press Enter. <code>brew install agy</code> fails, because the package is called <code>antigravity-cli</code>. Two others have similar names: <code>antigravity</code> is the desktop app and <code>antigravity-ide</code> is the code editor.',
        },
      ],
    },
    {
      id: 'what-the-installer-does',
      title: 'What the install script does on your Mac',
      content: [
        {
          type: 'paragraph',
          text: 'The script detects your processor, downloads the matching build, checks its SHA-512 checksum and copies the program to <code>~/.local/bin/agy</code>. It also removes the quarantine mark that makes macOS block programs from unidentified developers. Last, it adds <code>~/.local/bin</code> to your PATH. On our Mac it wrote that line in <code>~/.zshrc</code>, <code>~/.zprofile</code> and <code>~/.profile</code>, under the comment "Added by Antigravity CLI installer".',
        },
        {
          type: 'paragraph',
          text: 'If agy is already installed, the script stops with a notice, because the CLI updates itself. For a clean reinstall, delete the program first. Your settings and conversations are in another folder, so you keep them.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `rm ~/.local/bin/agy
curl -fsSL https://antigravity.google/cli/install.sh | bash`,
        },
      ],
    },
    {
      id: 'first-run-and-login',
      title: 'First run and signing in',
      content: [
        {
          type: 'list',
          items: [
            'Open Terminal in your project folder and run <code>agy</code>. The first launch asks for a color scheme, a rendering mode and whether you trust that folder.',
            'Choose <strong>Continue with Google</strong> and finish in the browser. If you already signed in with the Antigravity desktop app, agy uses the same login.',
            'To check the account, run <code>agy login --status</code>. To sign out, run <code>agy logout</code>. Google\'s docs say that the login is saved in the macOS Keychain.',
          ],
        },
        {
          type: 'paragraph',
          text: 'With your personal Google account, run <a href="https://antigravity.google/docs/cli/commands/usage/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors"><code>agy usage</code></a> in the same Terminal window after signing in. Check the reset time beside the active model group. If two percentages appear, <a href="/en/guides/antigravity-plans-and-pricing#quota-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">check which quota runs out first</a> before starting another job.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'rendering-mode',
          text: 'Which rendering mode to choose',
        },
        {
          type: 'paragraph',
          text: 'Alt-Screen fills the window and has its own scrolling. Google recommends it for terminals such as iTerm2, Ghostty and WezTerm. Inline writes the conversation as normal terminal text, so you can scroll back to it later, and it suits SSH and tmux. You can change it at any time in <code>/config</code>.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'gemini-api-key',
          text: 'Use a Gemini API key',
        },
        {
          type: 'paragraph',
          text: 'To use API billing, set <code>"modelProvider": "gemini"</code> in <code>~/.gemini/antigravity-cli/settings.json</code>. Load <code>GEMINI_API_KEY</code> in this shell through your secret manager. The check below reports whether it is set without displaying the value. With an API key, monitor usage in Google AI Studio.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'if [ -n "${GEMINI_API_KEY:-}" ]; then echo "Key set"; else echo "Key missing"; fi',
        },
      ],
    },
    {
      id: 'mac-details',
      title: 'Sandbox, shortcuts and files on macOS',
      content: [
        {
          type: 'list',
          items: [
            'Check the <a href="/en/guides/antigravity-yolo-mode" class="text-neon-cyan hover:text-neon-purple transition-colors">permission modes</a> before running commands. Auto mode depends on sandbox availability and account eligibility. Open <code>/permissions</code> to inspect the rules.',
            '<strong>Shortcuts:</strong> where Google\'s docs say Alt, press Option. It works without changing your terminal settings.',
            '<strong>Files:</strong> settings and conversations are in <code>~/.gemini/antigravity-cli</code>, MCP servers in <code>~/.gemini/config/mcp_config.json</code> and your instructions for every project in <code>~/.gemini/GEMINI.md</code>.',
          ],
        },
      ],
    },
    {
      id: 'troubleshooting',
      title: 'Common errors on a Mac and how to fix them',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'command-not-found',
          text: '"zsh: command not found: agy"',
        },
        {
          type: 'paragraph',
          text: 'Open a fresh terminal and check both the shell and the default script location. An executable installed through Homebrew can appear on the first line even if the second reports <code>Missing</code>.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `type -a agy || echo "No match"
test -x "$HOME/.local/bin/agy" && echo "Found" || echo "Missing"`,
        },
        {
          type: 'paragraph',
          text: 'Use the zsh change below only if the script installed the file (<code>Found</code>), zsh has no match for it, and that line is absent from your profile. If the command points to a different copy, <a href="/en/guides/how-to-use-antigravity-cli#agy-path" class="text-neon-cyan hover:text-neon-purple transition-colors">interpret the two results</a> first.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc`,
        },
        {
          type: 'paragraph',
          text: 'Keep <code>$HOME</code> in that line. Google\'s troubleshooting page writes the path as <code>"~/.local/bin:$PATH"</code>, but zsh does not expand a <code>~</code> inside quotes. We tried it on macOS 27 and zsh still could not find the program. If you installed agy with Homebrew on Apple Silicon, the folder to check is <code>/opt/homebrew/bin</code>.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'keychain-locked',
          text: '"secret keyring is locked"',
        },
        {
          type: 'paragraph',
          text: 'agy cannot read your login from the Keychain. Open Keychain Access, search for Antigravity CLI, choose Get Info and check in Access Control that <code>agy</code> is on the list of allowed applications. Over SSH, unlock the keychain before you start agy:',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'security unlock-keychain ~/Library/Keychains/login.keychain-db',
        },
        {
          type: 'paragraph',
          text: 'To sign in over SSH, run <code>agy login --no-browser</code>. It prints a link that you open on another device and asks you to paste the code back.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'install-errors',
          text: 'Install and update errors',
        },
        {
          type: 'list',
          items: [
            '<strong>“Another background updater process is already active” (update.lock).</strong> Check whether an update is still running. Give it time to finish and retry once. If the warning persists, check write permissions and follow Google’s troubleshooting steps for a stale lock.',
            '<strong>"Security Halt: The downloaded payload checksum does not match the manifest":</strong> the file that arrived is different from the one Google published, so nothing was installed. Run the script again. If it happens again, try another network.',
            '<strong>"Write Error: Permission denied":</strong> your user cannot write to <code>~/.local/bin</code>. Choose another folder with <code>curl -fsSL https://antigravity.google/cli/install.sh | bash -s -- --dir ~/bin</code>.',
            '<strong>An old version keeps starting:</strong> you may have one copy from the script and another from Homebrew. <code>which -a agy</code> lists them. Uninstall one.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Google explains more cases on its <a href="https://antigravity.google/docs/cli/troubleshooting" target="_blank" rel="noopener noreferrer" class="' + link + '">CLI troubleshooting page</a>.',
        },
      ],
    },
    {
      id: 'update-and-uninstall',
      title: 'Update or uninstall Antigravity CLI',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'update-agy',
          text: 'Update agy',
        },
        {
          type: 'paragraph',
          text: 'If you used the script, the CLI updates itself in the background. These commands update it now, show the installed version and list what changed:',
        },
        {
          type: 'code',
          language: 'bash',
          code: `agy update
agy --version
agy changelog`,
        },
        {
          type: 'paragraph',
          text: 'With Homebrew, run <code>brew upgrade --cask antigravity-cli</code>.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'uninstall-agy',
          text: 'Uninstall agy',
        },
        {
          type: 'paragraph',
          text: 'Google does not document an uninstall command. Sign out first, then remove the program the same way you installed it:',
        },
        {
          type: 'code',
          language: 'bash',
          code: `agy logout

# If you used the script
rm ~/.local/bin/agy

# If you used Homebrew
brew uninstall --cask antigravity-cli`,
        },
        {
          type: 'paragraph',
          text: 'Your settings and conversations stay in <code>~/.gemini/antigravity-cli</code>. Delete that folder only if you no longer need them, and leave the rest of <code>~/.gemini</code>, because the desktop app and Gemini CLI also keep files there.',
        },
      ],
    },
    {
      id: 'desktop-app',
      title: 'The CLI and the Antigravity desktop app',
      content: [
        {
          type: 'paragraph',
          text: 'Google also has a desktop app for Mac, with one download for Apple Silicon and another for Intel. It needs macOS 13 or later, and Homebrew installs it with <code>brew install --cask antigravity</code>. The app and the CLI share your login, so you can use both.',
        },
        {
          type: 'paragraph',
          text: 'Choose the app if you prefer to manage your agents in a window made by Google. The CLI works in any terminal, over SSH and in scripts. From version 1.6.0 it can also show a visual workspace in your browser: run <code>agy --hub</code> and open the address that it prints.',
        },
      ],
    },
    {
      id: 'several-sessions',
      title: 'Run several Antigravity sessions on a Mac',
      content: [
        {
          type: 'paragraph',
          text: 'For a shared task, use <a href="/en/guides/antigravity-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">/swarm</a> if your version supports it. For independent tasks, open one session per project. If you have two writers on one repository, put each in a different Git worktree.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm in List mode with agents, statuses, current activities and project shortcuts',
          src: '/images/guides/workspace-list.webp',
          caption: 'CodeAgentSwarm List view: each session shows its agent, status and current activity. Sample tasks shown.',
        },
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm uses the CLI installed on your Mac. Open an Antigravity task beside a Codex review and follow the status of each. Use the available local Antigravity titles in CodeAgentSwarm 2.6.0 to find an earlier task. To locate a conversation by a word inside a message, <a href="/en/guides/claude-code-history#search-coverage" class="text-neon-cyan hover:text-neon-purple transition-colors">check which agents support that search</a>.',
        },
        {
          type: 'paragraph',
          text: 'Next steps: <a href="/en/guides/run-multiple-antigravity-cli-sessions" class="' + link + '">run multiple Antigravity CLI sessions</a>, or build <a href="/en/guides/antigravity-agent-swarm" class="' + link + '">an Antigravity agent swarm</a> where each agent works in its own git worktree. For your other computers, there are guides for <a href="/en/guides/antigravity-cli-on-windows" class="' + link + '">Windows</a> and <a href="/en/guides/antigravity-cli-on-linux" class="' + link + '">Linux</a>. If you use other agents too, see <a href="/en/guides/claude-code-on-mac" class="' + link + '">Claude Code on Mac</a> and <a href="/en/guides/codex-cli-on-mac" class="' + link + '">Codex CLI on Mac</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'How do I install agy on a Mac?',
      answer: 'Open Terminal and run "curl -fsSL https://antigravity.google/cli/install.sh | bash". Then open a new Terminal window and type "agy" in your project folder. agy is the command that starts Antigravity CLI.',
    },
    {
      question: 'Can I install Antigravity CLI with Homebrew?',
      answer: 'Yes. Run "brew install --cask antigravity-cli". There is no Homebrew package called agy. To update it, run "brew upgrade --cask antigravity-cli", because the Homebrew version does not update itself.',
    },
    {
      question: 'Why does my Mac say "zsh: command not found: agy"?',
      answer: 'Try type -a agy in a new terminal. If the Google script installed the executable in ~/.local/bin, add that directory to PATH once. For Homebrew, check the active brew prefix instead.',
    },
    {
      question: 'Does Antigravity CLI work on Intel Macs?',
      answer: 'Yes. Google publishes one build for Apple Silicon and another for Intel, and the installer downloads the right one for your Mac.',
    },
    {
      question: 'Do I need Node.js or Python for Antigravity CLI?',
      answer: 'No. The CLI is a single program, so there is nothing else to install first.',
    },
    {
      question: 'How do I update agy on macOS?',
      answer: 'If you used Google\'s script, agy updates itself in the background, and "agy update" does it now. With Homebrew, run "brew upgrade --cask antigravity-cli".',
    },
    {
      question: 'How do I uninstall Antigravity CLI from a Mac?',
      answer: 'Run "agy logout". Then delete ~/.local/bin/agy, or run "brew uninstall --cask antigravity-cli" if you installed it with Homebrew. Your conversations stay in ~/.gemini/antigravity-cli until you delete that folder.',
    },
    {
      question: 'Can I run several Antigravity sessions at once on a Mac?',
      answer: 'Yes. Open each session in its own project folder. On macOS, CodeAgentSwarm can show several terminals side by side, with a separate status for each and desktop notifications.',
    },
  ],
}

export default guide
