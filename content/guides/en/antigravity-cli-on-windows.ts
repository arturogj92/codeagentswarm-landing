import type { Guide } from '../types'

const link = 'text-neon-cyan hover:text-neon-purple transition-colors'

export const guide: Guide = {
  meta: {
    slug: 'antigravity-cli-on-windows',
    locale: 'en',
    title: 'How to Install Antigravity CLI on Windows (Native or WSL)',
    metaTitle: 'Install Antigravity CLI (agy) on Windows: PowerShell or WSL',
    metaDescription: 'Install Antigravity CLI (agy) on Windows with one PowerShell or CMD command. Sign in, update it, fix "agy is not recognized" and choose native or WSL.',
    intro: `Antigravity CLI runs natively on Windows. Open PowerShell, run "irm https://antigravity.google/cli/install.ps1 | iex", then type "agy" inside a project folder and sign in with your Google account. It is a single program, so there is no Node.js, Python or WSL to set up first.

This guide covers the install commands for PowerShell and Command Prompt, the first sign-in, updates and the errors people hit most on Windows. It also helps you choose between native Windows and WSL and shows where the CLI keeps its files.

Once agy is running, we also show how to keep several Antigravity sessions working at the same time on one PC.`,
    ctaText: 'Keep Antigravity and Codex in one window on Windows. Follow task status, see which session needs input and check the files each agent changed.',
    ctaAgent: 'antigravity',
    highlightedWords: ['Antigravity CLI', 'Windows'],
    publishedAt: '2026-08-05',
    updatedAt: '2026-12-30',
    alternateSlug: 'antigravity-cli-en-windows',
    relatedSlug: 'run-multiple-antigravity-cli-sessions',
  },
  sections: [
    {
      id: 'quick-install',
      title: 'Quick answer: install Antigravity CLI on Windows',
      content: [
        {
          type: 'callout',
          variant: 'tip',
          content: 'Quick answer: open PowerShell, paste the install command and press Enter. You do not need an administrator window. When it finishes, open a new PowerShell window and run <code>agy --version</code>.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `# Official installer, from PowerShell
irm https://antigravity.google/cli/install.ps1 | iex

# In a new PowerShell window: check it and start it inside a project
agy --version
cd C:\\dev\\my-project
agy`,
        },
        {
          type: 'paragraph',
          text: 'If you use Command Prompt (CMD), run this command instead:',
        },
        {
          type: 'code',
          language: 'cmd',
          code: 'curl -fsSL https://antigravity.google/cli/install.cmd -o install.cmd && install.cmd && del install.cmd',
        },
        {
          type: 'paragraph',
          text: 'Both commands come from Google\'s <a href="https://antigravity.google/docs/getting-started?tab=cli" target="_blank" rel="noopener noreferrer" class="' + link + '">getting started page</a>, checked on December 29, 2026. For everyday agy commands on any system, read <a href="/en/guides/how-to-use-antigravity-cli" class="' + link + '">How to use Antigravity CLI</a>.',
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
            'Windows 10 or 11, 64-bit, on an x64 or ARM64 processor. The installer detects yours and downloads the matching build.',
            'PowerShell or Command Prompt, both included with Windows.',
            'A Google account. Free and Google AI Plus have weekly limits. Paid Pro and Ultra add a five-hour window and a weekly cap. <a href="/en/guides/antigravity-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Compare plans and prices</a>.',
            'Windows 11 24H2 with the August 2026 update or later, only if you want the terminal sandbox and <code>auto</code> mode. On older versions agy works, but it does not offer them.',
          ],
        },
      ],
    },
    {
      id: 'what-the-installer-does',
      title: 'What the installer does',
      content: [
        {
          type: 'paragraph',
          text: 'The script downloads the build for your processor, checks its SHA-512 checksum, copies <code>agy.exe</code> to <code>%LOCALAPPDATA%\\agy\\bin</code> and adds that folder to your user PATH. A window that was already open keeps the old PATH, so open a new one before you type <code>agy</code>.',
        },
        {
          type: 'paragraph',
          text: 'If you run the installer again while agy is installed, it stops with a notice, because the CLI updates itself. For a clean reinstall, delete the program first:',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `Remove-Item "$env:LOCALAPPDATA\\agy\\bin\\agy.exe" -Force
irm https://antigravity.google/cli/install.ps1 | iex`,
        },
        {
          type: 'paragraph',
          text: 'Your settings and conversations are in a different folder, so a reinstall keeps them.',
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
            'Open a terminal in your project folder and run <code>agy</code>. The first launch asks for a color scheme, a rendering mode and whether you trust that folder.',
            'Choose <strong>Continue with Google</strong> and finish in the browser. If you already signed in with the Antigravity desktop app, agy uses the same login.',
            'To check the account from any terminal, run <code>agy login --status</code>. To sign out, run <code>agy logout</code>. Windows keeps the login in Credential Manager.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          id: 'gemini-api-key',
          text: 'Use a Gemini API key',
        },
        {
          type: 'paragraph',
          text: 'For API billing, set <code>"modelProvider": "gemini"</code> in <code>%USERPROFILE%\\.gemini\\antigravity-cli\\settings.json</code>. Supply <code>GEMINI_API_KEY</code> to the current PowerShell session through your secret manager. Check that the variable exists without printing its value. This test only checks whether it is set.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: 'if ($env:GEMINI_API_KEY) { "Key set" } else { "Key missing" }',
        },
      ],
    },
    {
      id: 'update-agy',
      title: 'Update Antigravity CLI on Windows',
      content: [
        {
          type: 'paragraph',
          text: 'The CLI updates itself in the background. To update it now, or to see which version you have, use these commands:',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `agy update
agy --version
agy changelog`,
        },
        {
          type: 'paragraph',
          text: 'If you prefer to choose when it updates, run <code>setx AGY_CLI_DISABLE_AUTO_UPDATE true</code> and open a new terminal.',
        },
      ],
    },
    {
      id: 'troubleshooting',
      title: 'Common errors on Windows and how to fix them',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'agy-not-recognized',
          text: '"agy is not recognized"',
        },
        {
          type: 'paragraph',
          text: 'If PowerShell says “The term agy is not recognized” or CMD cannot find it, open a fresh PowerShell window and run these two checks. They leave PATH unchanged.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `Get-Command -Name agy -All -ErrorAction SilentlyContinue | Select-Object CommandType, Source
Test-Path -LiteralPath "$env:LOCALAPPDATA\\agy\\bin\\agy.exe" -PathType Leaf`,
        },
        {
          type: 'paragraph',
          text: 'If there is no match and the file check says <code>True</code>, the executable is present. Use the user PATH repair below, then open a fresh terminal. If it says <code>False</code>, check the install location first. For multiple matches, <a href="/en/guides/how-to-use-antigravity-cli#agy-path" class="text-neon-cyan hover:text-neon-purple transition-colors">interpret the two results</a> before making changes.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `$binDir = "$env:LOCALAPPDATA\\agy\\bin"
$userPath = [System.Environment]::GetEnvironmentVariable("Path", "User")
if (($userPath -split ";") -notcontains $binDir) {
    [System.Environment]::SetEnvironmentVariable("Path", (("$userPath".TrimEnd(";"), $binDir | Where-Object { $_ }) -join ";"), "User")
}`,
        },
        {
          type: 'heading',
          level: 3,
          id: 'access-denied',
          text: '"Access is denied" during the install',
        },
        {
          type: 'paragraph',
          text: 'Microsoft Defender can block the one-line command, because it downloads a script and runs it straight away. We saw this on Windows 11 in August 2026, when another program launched the command. Keep Defender on and save the script to a file first. Google documents the same form for installs with options:',
        },
        {
          type: 'code',
          language: 'powershell',
          code: 'irm https://antigravity.google/cli/install.ps1 -OutFile install.ps1; powershell -ExecutionPolicy Bypass -File .\\install.ps1; del install.ps1',
        },
        {
          type: 'heading',
          level: 3,
          id: 'other-errors',
          text: 'Update and API key errors',
        },
        {
          type: 'list',
          items: [
            '<strong>“Another background updater process is already active” (update.lock).</strong> Check whether an update is still running. Give it time to finish and retry once. If the warning persists, check write permissions and follow Google’s troubleshooting steps for a stale lock.',
            '<strong>agy ignores your API key:</strong> <code>modelProvider</code> is missing from <code>settings.json</code>, or the key is in a <code>.env</code> file, which agy does not read.',
            '<strong>agy closes at startup because <code>GEMINI_API_KEY</code> is not set:</strong> set the variable, or remove <code>modelProvider</code> to sign in with your Google account again.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Google explains more cases on its <a href="https://antigravity.google/docs/cli/troubleshooting" target="_blank" rel="noopener noreferrer" class="' + link + '">CLI troubleshooting page</a>.',
        },
      ],
    },
    {
      id: 'native-or-wsl',
      title: 'Native Windows or WSL: which one to choose',
      content: [
        {
          type: 'paragraph',
          text: 'Run agy on the same side as your code. If the project is on your Windows drive, use the native version. If it lives in the Linux file system of WSL, install agy inside WSL.',
        },
        {
          type: 'table',
          headers: ['', 'Native Windows', 'WSL'],
          rows: [
            ['Your code is in', '<code>C:\\dev\\my-project</code>', '<code>~/my-project</code>'],
            ['Good for', '.NET, PowerShell and other Windows tools', 'Docker, make and shell scripts written for Linux'],
            ['Installer', '<code>install.ps1</code> or <code>install.cmd</code>', '<code>install.sh</code>'],
            ['Settings and history', '<code>%USERPROFILE%\\.gemini</code>', '<code>~/.gemini</code> inside WSL'],
          ],
          caption: 'Antigravity CLI on native Windows and inside WSL.',
        },
        {
          type: 'paragraph',
          text: 'Working across the two sides is slow. Each file that a Windows program reads from WSL, or that WSL reads from <code>/mnt/c</code>, goes through a translation layer, and an agent reads a lot of files. Tools that watch files can also miss changes made on the other side.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `# Inside your WSL terminal
curl -fsSL https://antigravity.google/cli/install.sh | bash`,
        },
        {
          type: 'paragraph',
          text: 'Inside WSL, follow the <a href="/en/guides/antigravity-cli-on-linux" class="' + link + '">Antigravity CLI on Linux guide</a> for the keyring and the sign-in.',
        },
      ],
    },
    {
      id: 'where-files-live',
      title: 'Where Antigravity CLI keeps its files on Windows',
      content: [
        {
          type: 'table',
          headers: ['What', 'Where'],
          rows: [
            ['Program', '<code>%LOCALAPPDATA%\\agy\\bin\\agy.exe</code>'],
            ['Settings', '<code>%USERPROFILE%\\.gemini\\antigravity-cli\\settings.json</code>'],
            ['Conversations', 'The <code>%USERPROFILE%\\.gemini\\antigravity-cli</code> folder'],
            ['Instructions for every project', '<code>%USERPROFILE%\\.gemini\\GEMINI.md</code>'],
            ['Login', 'Windows Credential Manager'],
          ],
          caption: 'Antigravity CLI files on native Windows.',
        },
        {
          type: 'paragraph',
          text: 'Native Windows and WSL each have their own <code>.gemini</code> folder. A conversation that you started in WSL does not appear in native Windows, and it works the same way in the other direction. It is still saved: open agy on the side where you started it. The <a href="/en/guides/antigravity-cli-conversation-history" class="' + link + '">conversation history guide</a> explains how to find and resume old sessions.',
        },
      ],
    },
    {
      id: 'path-traps',
      title: 'Folders that cause problems',
      content: [
        {
          type: 'list',
          items: [
            '<strong>Network folders.</strong> Paths such as <code>\\\\wsl$\\Ubuntu\\home\\you\\project</code> or <code>\\\\server\\share</code> have no drive letter. CMD does not accept them as the current folder, and other tools fail with confusing messages. Work from a local folder, or give the share a drive letter with <code>net use</code>.',
            '<strong>Long paths.</strong> Many Windows programs stop at 260 characters unless long path support is on. A deep <code>node_modules</code> folder inside <code>C:\\Users\\you\\Documents</code> gets there quickly. A short folder such as <code>C:\\dev</code> avoids the problem.',
          ],
        },
      ],
    },
    {
      id: 'quota-display',
      title: 'Why is the Windows quota display empty or out of date?',
      content: [
        {
          type: 'paragraph',
          text: 'For a personal Google account, run <code>agy login --status</code> and <a href="https://antigravity.google/docs/cli/commands/usage/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors"><code>agy usage</code></a> in the same PowerShell or WSL environment where you run the agent. Compare the model group and reset time with <code>/usage</code> in the active session. If your plan shows both limits, <a href="/en/guides/antigravity-plans-and-pricing#quota-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">check which quota runs out first</a>. Gemini API key usage appears in Google AI Studio.',
        },
        {
          type: 'paragraph',
          text: 'In CodeAgentSwarm 2.6.0, if neither local Antigravity service responds, the app can request the CLI’s usage report. It caches a successful fallback for three minutes. For an immediate reading after a long task, use the CLI directly. If only WSL finds <code>agy</code>, check the Windows installation separately.',
        },
      ],
    },
    {
      id: 'windows-on-arm',
      title: 'Windows on ARM',
      content: [
        {
          type: 'paragraph',
          text: 'Google publishes an ARM64 build, and the installer picks it for you. Errors on these PCs usually come from the project: a dependency with native code, such as SQLite for Node.js, may have installed its x64 version. The error names that module and does not mention the processor. Install the ARM64 version of Node.js, or of the language you use, and then reinstall the project\'s dependencies.',
        },
      ],
    },
    {
      id: 'several-sessions',
      title: 'Run several Antigravity sessions on Windows',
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
          text: 'In CodeAgentSwarm on Windows, confirm that both sessions point to the intended folders before you assign the work. Use the available local Antigravity titles in CodeAgentSwarm 2.6.0 to find an earlier task. To locate a conversation by a word inside a message, <a href="/en/guides/claude-code-history#search-coverage" class="text-neon-cyan hover:text-neon-purple transition-colors">check which agents support that search</a>.',
        },
        {
          type: 'paragraph',
          text: 'Next steps: <a href="/en/guides/run-multiple-antigravity-cli-sessions" class="' + link + '">run multiple Antigravity CLI sessions</a>, or build <a href="/en/guides/antigravity-agent-swarm" class="' + link + '">an Antigravity agent swarm</a> where each agent works in its own git worktree. For your other computers, there are guides for <a href="/en/guides/antigravity-cli-on-mac" class="' + link + '">Mac</a> and <a href="/en/guides/antigravity-cli-on-linux" class="' + link + '">Linux</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'How do I install Antigravity CLI on Windows?',
      answer: 'Open PowerShell and run "irm https://antigravity.google/cli/install.ps1 | iex". Then open a new PowerShell window and type "agy" in your project folder. In Command Prompt, run "curl -fsSL https://antigravity.google/cli/install.cmd -o install.cmd && install.cmd && del install.cmd".',
    },
    {
      question: 'Does Antigravity CLI work on Windows 10?',
      answer: 'Yes, on 64-bit Windows 10 and 11. The terminal sandbox, and the auto mode that depends on it, need Windows 11 24H2 with the August 2026 update or later.',
    },
    {
      question: 'Do I need WSL or Node.js for Antigravity CLI?',
      answer: 'No. The CLI is a single Windows program. WSL is useful when your code and tools already live there. In that case, install agy inside WSL with the Linux command.',
    },
    {
      question: 'Why does Windows say that agy is not recognized?',
      answer: 'Open a new PowerShell window and use Get-Command agy -All. If it finds nothing, check for agy.exe in the install folder. Add that folder to your user PATH only once you know the file is there.',
    },
    {
      question: 'How do I update Antigravity CLI on Windows?',
      answer: 'It updates itself in the background. Run "agy update" to update it now and "agy --version" to see the installed version.',
    },
    {
      question: 'Where does Antigravity CLI store its files on Windows?',
      answer: 'The program is in %LOCALAPPDATA%\\agy\\bin. Settings and conversations are in %USERPROFILE%\\.gemini\\antigravity-cli. WSL has its own .gemini folder, separate from the Windows one.',
    },
    {
      question: 'Why does my Antigravity history disappear when I switch between WSL and Windows?',
      answer: 'Each side has its own .gemini folder, so a session that you started in WSL does not appear in Windows. It is still saved. Open agy on the side where you started it.',
    },
    {
      question: 'Can I run several Antigravity sessions at once on Windows?',
      answer: 'Yes. Open each session in its own project folder. On Windows, CodeAgentSwarm can show several terminals side by side, with a separate status for each and desktop notifications.',
    },
  ],
}

export default guide
