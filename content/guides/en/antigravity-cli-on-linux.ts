import type { Guide } from '../types'

const link = 'text-neon-cyan hover:text-neon-purple transition-colors'

export const guide: Guide = {
  meta: {
    slug: 'antigravity-cli-on-linux',
    locale: 'en',
    title: 'How to Install Antigravity CLI on Linux (Ubuntu, Debian, Fedora)',
    metaTitle: 'Install Antigravity CLI (agy) on Linux: Ubuntu, Debian, Fedora',
    metaDescription: 'Install Antigravity CLI on Ubuntu, Debian or Fedora. Check whether Bash or zsh can find agy and fix common PATH, GNOME Keyring and SSH login problems.',
    intro: `Antigravity CLI runs natively on Linux. Open a terminal, run "curl -fsSL https://antigravity.google/cli/install.sh | bash", then type "agy" inside a project folder and sign in with your Google account. It is a single binary, so there is no Node.js or Python to install first.

In this guide we cover the requirements (the one that matters is your glibc version), what the installer does, signing in on a desktop, over SSH or with an API key, and the Linux errors people hit most often.

Once agy is running, we also show how to go from one terminal to several Antigravity sessions working in parallel on the same Linux machine.`,
    ctaText: 'Keep Antigravity and Codex in one window on Linux. Follow task status, see which session needs input and check the files each agent changed.',
    ctaAgent: 'antigravity',
    highlightedWords: ['Antigravity CLI', 'Linux'],
    publishedAt: '2026-09-29',
    updatedAt: '2026-12-30',
    alternateSlug: 'antigravity-cli-en-linux',
    relatedSlug: 'antigravity-agent-swarm',
  },
  sections: [
    {
      id: 'quick-install',
      title: 'Quick answer: install Antigravity CLI on Linux in one line',
      content: [
        {
          type: 'callout',
          variant: 'tip',
          content: 'Quick answer: run the official installer in any terminal. No sudo, no Node.js. When it finishes, open a new terminal, type <code>agy</code> in your project and sign in.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `# Official installer for macOS and Linux
curl -fsSL https://antigravity.google/cli/install.sh | bash

# Start it inside a project
cd ~/my-project
agy`,
        },
        {
          type: 'paragraph',
          text: 'This page focuses on Linux distributions, glibc requirements, keyring auth and SSH. If you want the general cross-platform install and everyday agy commands, read <a href="/en/guides/how-to-use-antigravity-cli" class="' + link + '">How to use Antigravity CLI (agy)</a>. Every command below comes from the <a href="https://antigravity.google/docs/getting-started?tab=cli" target="_blank" rel="noopener noreferrer" class="' + link + '">official Antigravity CLI getting started page</a> and its <a href="https://antigravity.google/docs/install?tab=cli" target="_blank" rel="noopener noreferrer" class="' + link + '">install and auth guide</a>.',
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
            'A 64-bit Linux on x64 or ARM64.',
            'glibc 2.28 or newer and glibcxx 3.4.25 or newer. Google gives Ubuntu 20, Debian 10, Fedora 36 and RHEL 8 as examples of distributions that meet it.',
            'Bash or Zsh, plus <code>curl</code> to run the installer.',
            'A Google account. Free and Google AI Plus have weekly limits. Paid Pro and Ultra add a five-hour window and a weekly cap. <a href="/en/guides/antigravity-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Compare plans and prices</a>.',
          ],
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'Check your glibc with <code>ldd --version</code>. The requirement is glibc, so musl-based distributions such as Alpine are not in the supported list.',
        },
      ],
    },
    {
      id: 'install',
      title: 'What the installer does',
      content: [
        {
          type: 'paragraph',
          text: 'The script downloads the <code>agy</code> binary to <code>~/.local/bin/agy</code> and adds that folder to the PATH in your shell profile. Nothing goes into system directories, which is why it needs no root. That is also why you should open a new terminal afterwards: the current one has not read the updated profile yet.',
        },
        {
          type: 'paragraph',
          text: 'agy updates itself in the background, so there is no apt or dnf package to upgrade. If you manage versions yourself, set <code>AGY_CLI_DISABLE_AUTO_UPDATE=true</code> in your environment to turn the updater off.',
        },
        {
          type: 'paragraph',
          text: 'Antigravity keeps its settings and conversations under <code>~/.gemini</code>, the same home Gemini CLI used. If you had Gemini CLI installed, the first launch offers to import your old config. The <a href="/en/guides/how-to-use-antigravity-cli" class="' + link + '">guide to using Antigravity CLI</a> covers that import and the everyday commands.',
        },
      ],
    },
    {
      id: 'first-run-and-login',
      title: 'First run and signing in (also over SSH)',
      content: [
        {
          type: 'list',
          items: [
            'Open a terminal in a project folder and type <code>agy</code>. The first launch asks for a color scheme and rendering mode and whether you trust the workspace.',
            'On a Linux desktop, agy stores your credentials in the system keyring through Secret Service (GNOME Keyring or KWallet). It either signs you in silently or opens your browser for the Google login.',
            'For an interactive SSH session without a browser on the server, run <code>agy login --no-browser</code>. Open the sign-in link on your own device and enter the authorization code only in the terminal that requested it.',
            'In CI, inject <code>GEMINI_API_KEY</code> from your secret store and set <code>"modelProvider": "gemini"</code> in <code>~/.gemini/antigravity-cli/settings.json</code>. Check API key usage in Google AI Studio.',
          ],
        },
        {
          type: 'paragraph',
          text: 'After Google sign-in, run <code>agy login --status</code> as the same Linux user in the same SSH session. Check <a href="https://antigravity.google/docs/cli/commands/usage/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors"><code>agy usage</code></a> for that account. If there are both five-hour and weekly limits, <a href="/en/guides/antigravity-plans-and-pricing#quota-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">check which quota runs out first</a>. Use <code>agy logout</code> when you want to remove the saved login.',
        },
      ],
    },
    {
      id: 'troubleshooting',
      title: 'Common Linux errors and how to fix them',
      content: [
        {
          type: 'paragraph',
          text: 'In Bash or zsh, check as the user who will run the agent. On a remote host, run the checks inside the SSH session.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `type -a agy || echo "No match"
test -x "$HOME/.local/bin/agy" && echo "Found" || echo "Missing"`,
        },
        {
          type: 'paragraph',
          text: 'You can <a href="/en/guides/how-to-use-antigravity-cli#agy-path" class="text-neon-cyan hover:text-neon-purple transition-colors">interpret the two results</a> without pasting your paths. If you see <code>Missing</code> and no shell match, check the install location and permissions before changing your shell profile.',
        },
        {
          type: 'list',
          items: [
            '<strong>“agy: command not found” with Found.</strong> In this shell, try <code>export PATH="$HOME/.local/bin:$PATH"</code> and run <code>type -a agy</code> again. If that fixes it, add the export once to the profile your shell reads.',
            '<strong>"secret keyring is locked":</strong> GNOME Keyring or KWallet is locked or unreachable. Open it and enter its password, and on a headless or SSH session start a D-Bus session first with <code>export $(dbus-launch)</code>. On servers, the API key route above avoids the keyring entirely.',
            '<strong>"local pasteboard is empty or unreachable over SSH connection":</strong> plain SSH does not forward the clipboard. Use a terminal that supports it, such as Ghostty or iTerm2, and if you work inside tmux add <code>set -s set-clipboard on</code> to your tmux config.',
            '<strong>“Another background updater process is already active” (update.lock).</strong> Check whether an update is still running. Give it time to finish and retry once. If the warning persists, check write permissions and follow Google’s troubleshooting steps for a stale lock.',
          ],
        },
        {
          type: 'paragraph',
          text: 'For anything else, see the <a href="https://antigravity.google/docs/cli/troubleshooting" target="_blank" rel="noopener noreferrer" class="' + link + '">official Antigravity CLI troubleshooting page</a>.',
        },
      ],
    },
    {
      id: 'multiple-sessions-on-linux',
      title: 'Running several Antigravity sessions on Linux',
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
          text: 'On a Linux desktop, CodeAgentSwarm is available as a .deb or AppImage for x64 and ARM64. You can follow Antigravity and Codex in the same window and review the changed files. Use the available local Antigravity titles in CodeAgentSwarm 2.6.0 to find an earlier task. To locate a conversation by a word inside a message, <a href="/en/guides/claude-code-history#search-coverage" class="text-neon-cyan hover:text-neon-purple transition-colors">check which agents support that search</a>.',
        },
        {
          type: 'paragraph',
          text: 'Good next steps: <a href="/en/guides/run-multiple-antigravity-cli-sessions" class="' + link + '">run multiple Antigravity CLI sessions</a> and, if you also use another computer, <a href="/en/guides/antigravity-cli-on-windows" class="' + link + '">Antigravity CLI on Windows</a> or <a href="/en/guides/antigravity-cli-on-mac" class="' + link + '">on Mac</a>.',
        },
      ],
    },
    {
      id: 'conclusion',
      title: 'Conclusion',
      content: [
        {
          type: 'paragraph',
          text: 'On Linux, Antigravity CLI is one curl command away. Check your glibc version, open a new terminal after installing, and sign in through the browser, the SSH code flow or an API key. When a single terminal stops being enough, CodeAgentSwarm lets you run several agy sessions at once.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does Antigravity CLI work on Linux?',
      answer: 'Yes. Antigravity CLI runs natively on Linux, on x64 and ARM64. It needs glibc 2.28 or newer, which covers Ubuntu 20, Debian 10, Fedora 36, RHEL 8 and later releases.',
    },
    {
      question: 'How do I install Antigravity CLI on Ubuntu?',
      answer: 'Run "curl -fsSL https://antigravity.google/cli/install.sh | bash" in a terminal, open a new terminal and type "agy". The binary goes to ~/.local/bin/agy and updates itself, so you do not need sudo or a package repository.',
    },
    {
      question: 'Do I need Node.js or Python to run Antigravity CLI on Linux?',
      answer: 'No. Antigravity CLI is a single compiled binary. Unlike Gemini CLI, which was installed through npm, there is no runtime to set up first.',
    },
    {
      question: 'Can I use Antigravity CLI on a Linux server over SSH?',
      answer: 'Yes. For interactive SSH, use agy login --no-browser and finish signing in from your own device. In unattended CI, configure the gemini model provider and supply GEMINI_API_KEY from the secret store.',
    },
    {
      question: 'Does CodeAgentSwarm work on Linux?',
      answer: 'Yes. CodeAgentSwarm runs on Linux as a .deb for Ubuntu, Debian and derivatives or as an AppImage for Fedora and most other distros, on x64 and ARM64. It uses your existing Antigravity install and lets you run several agy sessions in parallel.',
    },
  ],
}

export default guide
