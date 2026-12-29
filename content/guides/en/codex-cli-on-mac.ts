import type { Guide } from '../types'

const link = 'text-neon-cyan hover:text-neon-purple transition-colors'

export const guide: Guide = {
  meta: {
    slug: 'codex-cli-on-mac',
    locale: 'en',
    title: 'How to Install and Run Codex CLI on Mac',
    metaTitle: 'How to Install OpenAI Codex CLI on Mac: Homebrew or npm (2026)',
    metaDescription: 'Install OpenAI Codex CLI on macOS with the official script, Homebrew or npm. Sign in with ChatGPT or an API key, fix "command not found", update each install and run several Codex sessions.',
    intro: `Codex CLI runs natively on macOS. The quickest path is OpenAI's install script: open Terminal, run "curl -fsSL https://chatgpt.com/codex/install.sh | sh", then type "codex" in a project folder and sign in with your ChatGPT account. If you prefer a package manager, "brew install --cask codex" and "npm install -g @openai/codex" install the same CLI.

In this guide we cover the install methods and how to update each one, signing in with ChatGPT or an API key, where Codex keeps its configuration, the macOS sandbox, and the errors that come up most on a Mac.

Once Codex is running, we also show how to run several Codex sessions in parallel on the same Mac without losing track of them.`,
    ctaText: 'CodeAgentSwarm runs on macOS, on Apple Silicon and Intel. Download it free and run several Codex CLI terminals side by side, with notifications, searchable history and live diffs.',
    ctaAgent: 'codex',
    highlightedWords: ['Codex CLI', 'Mac'],
    publishedAt: '2026-12-09',
    updatedAt: '2026-12-09',
    alternateSlug: 'codex-cli-en-mac',
    relatedSlug: 'codex-gui',
  },
  sections: [
    {
      id: 'quick-install',
      title: 'Quick answer: install Codex CLI on Mac',
      content: [
        {
          type: 'callout',
          variant: 'tip',
          content: 'Quick answer: run the official install script in Terminal, open a new Terminal window, then run <code>codex</code> inside a project and choose Sign in with ChatGPT.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `# Official install script (no Node.js needed)
curl -fsSL https://chatgpt.com/codex/install.sh | sh

# Or with Homebrew
brew install --cask codex

# Or with npm, if you already have Node.js
npm install -g @openai/codex

# Start it inside a project
cd ~/my-project
codex`,
        },
        {
          type: 'paragraph',
          text: 'These commands come from the <a href="https://github.com/openai/codex" target="_blank" rel="noopener noreferrer" class="' + link + '">Codex repository</a> and the <a href="https://learn.chatgpt.com/docs/codex/cli" target="_blank" rel="noopener noreferrer" class="' + link + '">official Codex CLI docs</a>, checked on December 9, 2026. Install options change from time to time, so look there if a command stops working. For the first session, the permissions and the commands you will use every day, read <a href="/en/guides/how-to-use-codex-cli" class="' + link + '">How to use Codex CLI</a>.',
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
            'A Mac with Apple Silicon or Intel. OpenAI publishes a build for each.',
            'Node.js only if you install through npm. The install script, the Homebrew cask and the prebuilt binaries do not need it.',
            'A ChatGPT plan that includes Codex (the repository lists Plus, Pro, Business, Edu and Enterprise), or an OpenAI API key.',
            'Git is strongly recommended: work inside a repository so every change Codex makes is easy to review and undo.',
          ],
        },
      ],
    },
    {
      id: 'install-methods',
      title: 'Install script, Homebrew, npm or a binary',
      content: [
        {
          type: 'table',
          headers: ['Method', 'Install', 'Update'],
          rows: [
            ['Install script', '<code>curl -fsSL https://chatgpt.com/codex/install.sh | sh</code>', 'Run the same script again'],
            ['Homebrew', '<code>brew install --cask codex</code>', '<code>brew upgrade --cask codex</code>'],
            ['npm', '<code>npm install -g @openai/codex</code>', '<code>npm install -g @openai/codex@latest</code>'],
            ['Prebuilt binary', 'Download from the latest GitHub release', 'Download the new release'],
          ],
          caption: 'Ways to install Codex CLI on macOS. The script and package names come from the Codex repository, checked December 9, 2026.',
        },
        {
          type: 'paragraph',
          text: 'If you take the binary route, pick <code>codex-aarch64-apple-darwin.tar.gz</code> for Apple Silicon or <code>codex-x86_64-apple-darwin.tar.gz</code> for an Intel Mac. Not sure which Mac you have? <code>uname -m</code> prints <code>arm64</code> on Apple Silicon and <code>x86_64</code> on Intel. Each archive holds a single file with the platform in its name, so rename it to <code>codex</code> and move it to a folder on your PATH.',
        },
        {
          type: 'paragraph',
          text: 'Pick one method and stay with it. If <code>codex</code> keeps starting an old version after an update, run <code>which -a codex</code> to see whether two installs are competing.',
        },
      ],
    },
    {
      id: 'sign-in',
      title: 'Signing in: ChatGPT or an API key',
      content: [
        {
          type: 'paragraph',
          text: 'The first time you run <code>codex</code> it asks how to sign in. Choose <strong>Sign in with ChatGPT</strong> to use Codex as part of your plan: the browser opens, you log in and the terminal continues on its own.',
        },
        {
          type: 'paragraph',
          text: 'To pay per token with an API key, pipe the key in so it never lands in your shell history:',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'printenv OPENAI_API_KEY | codex login --with-api-key',
        },
        {
          type: 'paragraph',
          text: 'When you reach your Mac over SSH and no browser can open, <code>codex login --device-auth</code> prints a link and a one-time code to finish on another device. Device code login is in beta and has to be enabled in your ChatGPT security settings, or by an admin in a workspace. The <a href="https://learn.chatgpt.com/docs/auth" target="_blank" rel="noopener noreferrer" class="' + link + '">authentication docs</a> list the fallbacks.',
        },
      ],
    },
    {
      id: 'config-and-sandbox',
      title: 'Where Codex keeps its files, and the macOS sandbox',
      content: [
        {
          type: 'list',
          items: [
            '<strong>Configuration:</strong> <code>~/.codex/config.toml</code> for your user. A project can add its own <code>.codex/config.toml</code>, which only loads once you trust that project.',
            '<strong>Login:</strong> cached in <code>~/.codex/auth.json</code> or in the system credential store. The <code>cli_auth_credentials_store</code> setting chooses between <code>file</code>, <code>keyring</code>, <code>auto</code> and <code>ephemeral</code>.',
            '<strong>Sandbox:</strong> on macOS Codex uses the built-in Seatbelt framework, so it works with nothing extra to install. <code>codex sandbox macos</code> lets you test a command inside it.',
          ],
        },
        {
          type: 'paragraph',
          text: 'The sandbox has three modes, <code>read-only</code>, <code>workspace-write</code> and <code>danger-full-access</code>, and it works together with the approval policy that decides when Codex asks you first. Our <a href="/en/guides/codex-yolo-mode" class="' + link + '">Codex auto mode and YOLO guide</a> explains each combination and which ones are safe.',
        },
      ],
    },
    {
      id: 'codex-desktop-on-mac',
      title: 'What about the Codex desktop app for Mac?',
      content: [
        {
          type: 'paragraph',
          text: 'OpenAI also offers a <a href="https://learn.chatgpt.com/codex/app" target="_blank" rel="noopener noreferrer" class="' + link + '">desktop app</a> for macOS, and the download is for Apple Silicon. If you want OpenAI\'s own app for coordinating projects and long-running tasks, it is worth a try.',
        },
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm does a different job. It runs the Codex CLI you just installed: several Codex terminals at once, next to Claude Code and other agents if you use them, with one place to see which agent is done and what each one changed. The <a href="/en/guides/codex-gui" class="' + link + '">Codex GUI guide</a> shows what that looks like next to the raw terminal.',
        },
      ],
    },
    {
      id: 'troubleshooting',
      title: 'Common Mac errors and how to fix them',
      content: [
        {
          type: 'list',
          items: [
            '<strong>"zsh: command not found: codex":</strong> the install folder is not on your PATH yet. Open a new Terminal window first. With npm, run <code>npm prefix -g</code> and make sure its <code>bin</code> folder is on your PATH. With Homebrew on Apple Silicon, check that <code>/opt/homebrew/bin</code> is on your PATH.',
            '<strong>EACCES errors with <code>npm install -g</code>:</strong> do not use sudo. Install Node.js with nvm, or skip npm and use the install script or Homebrew.',
            '<strong>Login hangs over SSH:</strong> the browser callback cannot reach the remote Mac. Use <code>codex login --device-auth</code>. It is in beta and must be enabled first.',
            '<strong>Wrong account or expired session:</strong> run <code>codex logout</code>, then <code>codex login</code> again.',
            '<strong>An old version keeps starting:</strong> you have two installs. <code>which -a codex</code> shows both; remove the one you do not use.',
          ],
        },
      ],
    },
    {
      id: 'multiple-sessions-on-mac',
      title: 'Running several Codex sessions on a Mac',
      content: [
        {
          type: 'paragraph',
          text: 'Once Codex works, one terminal quickly feels slow: you give it a task and wait. More tabs in Terminal or iTerm2 help, until you forget which session finished, which one is waiting for an approval and what each one touched.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm in List mode with agents, statuses, current activities and project shortcuts',
          src: '/images/guides/workspace-list.webp',
          caption: 'CodeAgentSwarm List view: each session shows its agent, status and current activity. Sample tasks shown.',
        },
        {
          type: 'paragraph',
          text: '<a href="/en" class="' + link + '">CodeAgentSwarm</a> is a desktop app for running several agent terminals at once, and it runs on macOS on Apple Silicon and Intel. You pick Codex in each terminal and get native macOS notifications when an agent finishes or needs input, searchable history across sessions and a live diff per terminal.',
        },
        {
          type: 'paragraph',
          text: 'Next steps: <a href="/en/guides/codex-agent-swarm" class="' + link + '">running a Codex agent swarm</a> and <a href="/en/guides/run-multiple-codex-sessions" class="' + link + '">running multiple Codex sessions</a>. Want Claude Code on the same Mac? See <a href="/en/guides/claude-code-on-mac" class="' + link + '">Claude Code on Mac</a>. On another machine, there are guides for <a href="/en/guides/codex-cli-on-windows" class="' + link + '">Windows</a> and <a href="/en/guides/codex-cli-on-linux" class="' + link + '">Linux</a> too.',
        },
      ],
    },
    {
      id: 'conclusion',
      title: 'Conclusion',
      content: [
        {
          type: 'paragraph',
          text: 'Codex CLI on a Mac is one script, one Homebrew cask or one npm install away. Sign in with ChatGPT, work inside a git repository, and when one terminal is not enough, run several side by side in CodeAgentSwarm.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does Codex CLI work on Mac?',
      answer: 'Yes. OpenAI Codex CLI runs natively on macOS, on Apple Silicon and Intel Macs. You can install it with the official install script, with Homebrew, with npm or from prebuilt binaries.',
    },
    {
      question: 'How do I install Codex CLI on a Mac?',
      answer: 'Open Terminal and run "curl -fsSL https://chatgpt.com/codex/install.sh | sh". Open a new Terminal window and run "codex" inside a project folder. "brew install --cask codex" and "npm install -g @openai/codex" work too.',
    },
    {
      question: 'Can I install Codex with Homebrew?',
      answer: 'Yes. Run "brew install --cask codex". Codex is a cask, not a formula. To update it later, run "brew upgrade --cask codex".',
    },
    {
      question: 'Do I need Node.js to run Codex CLI on macOS?',
      answer: 'No. Node.js is only needed if you install through npm. The install script, the Homebrew cask and the prebuilt binaries do not need it.',
    },
    {
      question: 'Is there a Codex desktop app for Mac?',
      answer: 'Yes. OpenAI offers a desktop app for macOS, and the download is for Apple Silicon. CodeAgentSwarm is a separate desktop app that runs your Codex CLI in several terminals at once, alongside other agents.',
    },
    {
      question: 'Does CodeAgentSwarm work on macOS?',
      answer: 'Yes. CodeAgentSwarm runs on macOS on Apple Silicon and Intel, and also on Windows and Linux. It uses your existing Codex CLI install.',
    },
  ],
}

export default guide
