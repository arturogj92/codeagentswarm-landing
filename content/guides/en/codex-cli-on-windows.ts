import type { Guide } from '../types'

const link = 'text-neon-cyan hover:text-neon-purple transition-colors'

export const guide: Guide = {
  meta: {
    slug: 'codex-cli-on-windows',
    locale: 'en',
    title: 'How to Install Codex CLI on Windows: PowerShell, npm or WSL',
    metaTitle: 'Install Codex CLI on Windows and check PowerShell or WSL',
    metaDescription: 'Install Codex CLI in PowerShell, with npm or in WSL 2. See why one installation may show up three times and check which copy Windows runs.',
    intro: `You can run OpenAI Codex CLI natively on Windows. Open a new PowerShell window, run OpenAI's installer, type "codex" inside a project folder and sign in with your ChatGPT account. You do not need Node.js or WSL for that.

This guide covers the PowerShell installer, the npm alternative and the setup inside WSL 2. It helps you choose between them, explains how Codex limits what commands can do on Windows, and lists the errors that come up most.

Once Codex is running, we also show how to go from one terminal to several Codex sessions working at the same time on one PC.`,
    ctaText: 'CodeAgentSwarm is a native Windows desktop app. Download it free and run several Codex CLI terminals side by side in a visual workspace, with notifications, searchable history and live diffs.',
    ctaAgent: 'codex',
    highlightedWords: ['Codex CLI', 'Windows'],
    publishedAt: '2026-06-24',
    updatedAt: '2026-12-30',
    alternateSlug: 'codex-cli-en-windows',
    relatedSlug: 'run-multiple-codex-sessions',
  },
  sections: [
    {
      id: 'short-answer',
      title: 'Quick answer: install Codex CLI on Windows',
      content: [
        {
          type: 'image',
          alt: 'CodeAgentSwarm in List mode with agents, statuses, current activities and project shortcuts',
          src: '/images/guides/workspace-list.webp',
          caption: 'CodeAgentSwarm List view: each session shows its agent, status and current activity. Sample tasks shown.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Quick answer: open a new PowerShell window and run the installer. When it finishes, open another window, type <code>codex</code> inside a project folder and choose Sign in with ChatGPT.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `# Official installer, from a new PowerShell window (no Node.js needed)
powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"

# Or with npm, if you already have Node.js
npm install -g @openai/codex

# In another window: check it and start it inside a project
codex --version
cd C:\\dev\\my-app
codex`,
        },
        {
          type: 'paragraph',
          text: 'These commands come from <a href="https://learn.chatgpt.com/docs/codex/cli" target="_blank" rel="noopener noreferrer" class="' + link + '">OpenAI\'s Codex CLI page</a>, checked on December 29, 2026. For the first session, the permissions and the commands you will use every day, read <a href="/en/guides/how-to-use-codex-cli" class="' + link + '">How to use Codex CLI</a>. There is also a <a href="/en/guides/claude-code-on-windows" class="' + link + '">Claude Code on Windows guide</a>.',
        },
      ],
    },
    {
      id: 'requirements',
      title: 'What you need before installing',
      content: [
        {
          type: 'list',
          items: [
            'Windows 11, 64-bit, is the version OpenAI recommends. An up-to-date Windows 10 can work from version 1809, but OpenAI says it is less reliable.',
            'PowerShell and <code>winget</code>, which OpenAI expects to find on the PC. If <code>winget</code> is missing, update Windows first.',
            'A ChatGPT account with access to Codex, or an OpenAI API key. The <a href="/en/guides/codex-plans-and-pricing" class="' + link + '">Codex pricing guide</a> compares the plans.',
            'Node.js, only if you choose the npm install.',
          ],
        },
      ],
    },
    {
      id: 'native-install-step-by-step',
      title: 'Install Codex from PowerShell, step by step',
      content: [
        {
          type: 'list',
          items: [
            'Open a new PowerShell window. You do not need to run it as administrator.',
            'Paste the installer command and press Enter. It downloads Codex to <code>%LOCALAPPDATA%\\Programs\\OpenAI\\Codex\\bin</code> and adds that folder to your user PATH.',
            'If you already had Codex from npm or Bun, the installer offers to uninstall that copy. Accept, so that Windows does not keep opening the old one.',
            'At the end it asks "Start Codex now?". Answer no if you want to go to your project folder first.',
            'Open another PowerShell window and run <code>codex --version</code>.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          id: 'install-with-winget',
          text: 'Install Codex with winget',
        },
        {
          type: 'paragraph',
          text: 'OpenAI also publishes every stable version of Codex to winget, the Windows package manager. It is the shortest command, and it does not need Node.js either. Open a new PowerShell window when it finishes.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: 'winget install OpenAI.Codex',
        },
        {
          type: 'heading',
          level: 3,
          id: 'install-with-npm',
          text: 'Install Codex with npm',
        },
        {
          type: 'paragraph',
          text: 'The npm package installs the same CLI and needs Node.js. If you do not have Node.js, <code>winget install OpenJS.NodeJS.LTS</code> installs it. Open a new terminal afterwards and run:',
        },
        {
          type: 'code',
          language: 'powershell',
          code: 'npm install -g @openai/codex',
        },
        {
          type: 'heading',
          level: 3,
          id: 'update-codex',
          text: 'Update Codex on Windows',
        },
        {
          type: 'paragraph',
          text: '<code>codex update</code> works if you installed Codex with the PowerShell installer or with npm. It does not cover winget, so update that copy with winget itself. If your version is too old to have <code>codex update</code>, run the installer again or <code>npm install -g @openai/codex@latest</code>.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `# Installed with the PowerShell installer or npm
codex update

# Installed with winget
winget upgrade OpenAI.Codex`,
        },
      ],
    },
    {
      id: 'first-run-and-login',
      title: 'First run: signing in',
      content: [
        {
          type: 'list',
          items: [
            'Open a terminal in your project folder and type <code>codex</code>.',
            'Choose <strong>Sign in with ChatGPT</strong>. Your browser opens: sign in there and go back to the terminal.',
            'Start with something small, such as <code>Tell me about this project</code>.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Codex remembers the login, so the next time it starts straight away. Each terminal you open is its own Codex session.',
        },
      ],
    },
    {
      id: 'wsl-install',
      title: 'Install Codex CLI in WSL',
      content: [
        {
          type: 'paragraph',
          text: 'WSL (Windows Subsystem for Linux) runs a real Linux system inside Windows. Install Codex there if your repository already lives in WSL, or if its scripts and tools need Linux.',
        },
        {
          type: 'paragraph',
          text: 'If you do not have WSL yet, open PowerShell as administrator and run <code>wsl --install</code>. Then open your WSL 2 terminal (not PowerShell) and run OpenAI\'s install script, which does not need Node.js:',
        },
        {
          type: 'code',
          language: 'bash',
          code: `# Inside your WSL 2 (Linux) terminal
curl -fsSL https://chatgpt.com/codex/install.sh | sh

# Or with npm, if you already have Node.js inside WSL
npm install -g @openai/codex

# Open a new WSL terminal, then start Codex in your project
cd ~/code/my-app
codex`,
        },
        {
          type: 'paragraph',
          text: 'Two things to watch in WSL. If the browser sign-in does not return to the terminal, run <code>codex login --device-auth</code>, open the link it prints and enter the one-time code. This method is in beta and has to be enabled first in your ChatGPT security settings, or by an admin in a workspace. Also keep your project in your Linux home folder, such as <code>~/code</code>, because files under <code>/mnt/c</code> can be slower to work with. <a href="https://learn.chatgpt.com/docs/windows/wsl" target="_blank" rel="noopener noreferrer" class="' + link + '">OpenAI\'s WSL page</a> has the current steps. For Linux-specific flags and SSH device auth, see <a href="/en/guides/codex-cli-on-linux" class="' + link + '">Codex CLI on Linux</a>.',
        },
      ],
    },
    {
      id: 'windows-sandbox',
      title: 'The Codex sandbox on Windows',
      content: [
        {
          type: 'paragraph',
          text: 'Codex runs commands inside a sandbox. By default they can change files in your project folder and have no internet access. On native Windows the sandbox uses features of Windows itself, so you do not need WSL to have one. Codex has three versions of it:',
        },
        {
          type: 'table',
          headers: ['Sandbox', 'What it needs', 'When to use it'],
          rows: [
            ['<code>mxc</code>', 'A compatible Windows 11 (24H2 or 25H2). No administrator step', 'OpenAI recommends it on every PC that supports it'],
            ['<code>elevated</code>', 'An administrator approves the setup once', 'When <code>mxc</code> is not available'],
            ['<code>unelevated</code>', 'No setup', 'When your company blocks the administrator step. It isolates the network less'],
          ],
          caption: 'Windows sandbox options in Codex, from OpenAI\'s documentation, checked December 29, 2026.',
        },
        {
          type: 'paragraph',
          text: 'To let the CLI use <code>mxc</code>, add these lines to <code>%USERPROFILE%\\.codex\\config.toml</code>. On a PC that does not support it, Codex uses one of the other two:',
        },
        {
          type: 'code',
          language: 'toml',
          code: `[features]
prefer_mxc = true`,
        },
        {
          type: 'paragraph',
          text: '<a href="https://learn.chatgpt.com/docs/windows/windows-sandbox" target="_blank" rel="noopener noreferrer" class="' + link + '">OpenAI\'s Windows sandbox page</a> explains how to check whether your PC supports it. To decide when Codex must ask you first, see the <a href="/en/guides/codex-yolo-mode" class="' + link + '">Codex auto mode and YOLO guide</a>.',
        },
      ],
    },
    {
      id: 'native-vs-wsl',
      title: 'Native Windows or WSL: which one should you use?',
      content: [
        {
          type: 'list',
          items: [
            '<strong>Native Windows:</strong> for projects on your Windows drive and for Windows tools such as .NET or Unity. You install it with one PowerShell command.',
            '<strong>WSL 2:</strong> for repositories that already live in WSL and for tools that need Linux. OpenAI also suggests it if the Windows sandbox does not meet your needs.',
            '<strong>WSL 1:</strong> not supported since Codex 0.115. Run <code>wsl -l -v</code> in PowerShell to see which version your distribution uses, and <code>wsl --set-version Ubuntu 2</code> to move Ubuntu to WSL 2.',
          ],
        },
        {
          type: 'paragraph',
          text: 'If you are not sure, start with native Windows. The two installs are separate, so you can add Codex to WSL later and keep both.',
        },
      ],
    },
    {
      id: 'troubleshooting',
      title: 'Common Windows errors and how to fix them',
      content: [
        {
          type: 'paragraph',
          text: 'Before removing an older copy, check what PowerShell actually launches. Run these commands in the same project and terminal where the problem occurs.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `Get-Command -Name codex -All | Select-Object Name, CommandType, Source
where.exe codex`,
        },
        {
          type: 'paragraph',
          text: 'On our Windows machine, PowerShell found <code>codex.ps1</code>, <code>codex.cmd</code> and <code>codex</code>. All three were in one directory. The second command listed only the last two. Three launchers can belong to a single installation. Compare the folders and the first match in PowerShell with the path in CodeAgentSwarm’s provider settings.',
        },
        {
          type: 'list',
          items: [
            '<strong>"codex is not recognized":</strong> that window does not know the install folder yet. Open a new PowerShell window. If the error stays, check that <code>%LOCALAPPDATA%\\Programs\\OpenAI\\Codex\\bin</code> is in your user PATH. With npm, the folder to check is the one that <code>npm config get prefix</code> prints.',
            '<strong>"npm is not recognized":</strong> Node.js is not installed or not on your PATH. Install Node.js LTS and open a new terminal, or use the PowerShell installer, which does not need npm.',
            '<strong>Codex opens an older version.</strong> Check the first match above. Run <code>codex --version</code> in that shell. If you also use WSL, check <code>type -a codex</code> and the version inside WSL separately. Update through the method that installed the active copy.',
            '<strong>Permission errors on <code>npm install -g</code>:</strong> your global npm folder is not writable for your user. Reinstall Node.js with its official Windows installer, or use the PowerShell installer.',
            '<strong>The sandbox setup fails:</strong> the <code>elevated</code> version needs an administrator, and some company PCs block it. Ask your IT team to approve it. Until then, set <code>sandbox = "unelevated"</code> under <code>[windows]</code> in <code>config.toml</code>, if your company allows it.',
            '<strong>Codex has trouble with paths or shell commands:</strong> the project probably expects a Unix shell. Run Codex inside WSL for that project.',
          ],
        },
        {
          type: 'paragraph',
          text: 'For anything else, run <code>codex doctor</code>, which checks the install, the login and the configuration, or search the known issues in the <a href="https://github.com/openai/codex" target="_blank" rel="noopener noreferrer" class="' + link + '">Codex repository</a>.',
        },
      ],
    },
    {
      id: 'multiple-terminals-on-windows',
      title: 'Running multiple Codex sessions on Windows',
      content: [
        {
          type: 'paragraph',
          text: 'With one terminal, you give Codex a task and wait. Most developers open more tabs, and soon they do not know which session has finished, which one is waiting for an approval and what each one changed.',
        },
        {
          type: 'paragraph',
          text: '<a href="/en" class="' + link + '">CodeAgentSwarm</a> is a native desktop app for Windows, macOS and Linux that runs your Codex CLI in a visual workspace. You see several Codex terminals side by side, get a desktop notification when an agent finishes or needs input, search the history of every session and check a live diff of what each terminal changed.',
        },
        {
          type: 'paragraph',
          text: 'Next steps: <a href="/en/guides/codex-agent-swarm" class="' + link + '">running a Codex agent swarm</a>, <a href="/en/guides/run-multiple-codex-sessions" class="' + link + '">running multiple Codex sessions</a> and the <a href="/en/guides/ai-cli-agent-swarm" class="' + link + '">AI CLI agent swarm</a> overview for every CLI. If you want a window in place of terminal tabs, see the <a href="/en/guides/codex-gui" class="' + link + '">Codex GUI guide</a>. On a Mac? See <a href="/en/guides/codex-cli-on-mac" class="' + link + '">Codex CLI on Mac</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does Codex CLI run on Windows?',
      answer: 'Yes. OpenAI Codex CLI runs natively on 64-bit Windows, and OpenAI recommends Windows 11. You can also run it inside WSL 2 if your project needs Linux. Both installs can live on the same PC.',
    },
    {
      question: 'How do I install Codex CLI on Windows?',
      answer: 'Open a new PowerShell window and run: powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex". Then open another window, run "codex" inside a project folder and choose Sign in with ChatGPT. "winget install OpenAI.Codex" works too, and so does "npm install -g @openai/codex" if you have Node.js.',
    },
    {
      question: 'Do I need Node.js to install Codex CLI on Windows?',
      answer: 'No. The PowerShell installer and winget do not need it. Node.js is only necessary if you install Codex with npm.',
    },
    {
      question: 'Do I need WSL to run Codex CLI on Windows?',
      answer: 'No. Codex runs natively on Windows and has its own Windows sandbox. Use WSL 2 when your repository already lives there or when its tools need Linux.',
    },
    {
      question: 'How do I install Codex CLI in WSL?',
      answer: 'Open your WSL 2 terminal, not PowerShell, and run "curl -fsSL https://chatgpt.com/codex/install.sh | sh". It does not need Node.js. Then open a new WSL terminal, run "codex" inside your project folder and sign in. If you do not have WSL yet, run "wsl --install" in PowerShell as administrator first. Codex has not supported WSL 1 since version 0.115.',
    },
    {
      question: 'How do I update Codex CLI on Windows?',
      answer: 'Run "codex update" if you installed it with the PowerShell installer or npm. If you used winget, run "winget upgrade OpenAI.Codex". "codex --version" shows the installed version.',
    },
    {
      question: 'Can I run multiple Codex sessions at once on Windows?',
      answer: 'Yes. Each Codex CLI session is its own process, so you can open several terminals and run codex in each one. CodeAgentSwarm is a native Windows desktop app that shows them in one workspace, with notifications, searchable history and live diffs.',
    },
    {
      question: 'Does CodeAgentSwarm work on Windows?',
      answer: 'Yes. CodeAgentSwarm is a native desktop app for Windows (x64 and ARM64), macOS and Linux. It uses your existing Codex CLI install.',
    },
  ],
}

export default guide
