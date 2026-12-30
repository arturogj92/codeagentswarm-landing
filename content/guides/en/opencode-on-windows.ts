import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'opencode-on-windows',
    locale: 'en',
    title: 'How to install OpenCode on Windows with PowerShell or WSL',
    metaTitle: 'Install OpenCode on Windows with PowerShell or WSL',
    metaDescription: 'Install the OpenCode 2 CLI on Windows with npm or inside WSL. Check which executable runs, fix PATH errors and connect your first model.',
    intro: `Use PowerShell if you build and test your project on Windows. Run <code>npm install -g @opencode/cli</code> there to install OpenCode 2. If you run your tests in Ubuntu, <a href="#wsl-install" class="text-neon-cyan hover:text-neon-purple transition-colors">install the Linux CLI inside WSL</a> instead.

Already have OpenCode? Check <code>opencode --version</code> first. Versions 1 and 2 use the same command.`,
    ctaText: 'Once OpenCode works in PowerShell, open two projects side by side in CodeAgentSwarm for Windows. See which session needs your approval while the other keeps working.',
    ctaAgent: 'opencode',
    highlightedWords: ['OpenCode', 'Windows'],
    publishedAt: '2026-07-05',
    updatedAt: '2026-12-30',
    alternateSlug: 'opencode-en-windows',
    relatedSlug: 'run-multiple-opencode-sessions',
  },
  sections: [
    {
      id: 'short-answer',
      title: 'Which Windows download do you need?',
      content: [
        {
          type: 'table',
          headers: ['Where you work', 'What to install'],
          rows: [
            ['PowerShell with npm', 'The <code>@opencode/cli</code> package in Windows.'],
            [
              'PowerShell without Node.js',
              'The Windows x64 or ARM64 binary under CLI in the <a href="https://opencode.ai/docs/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">OpenCode downloads</a>.',
            ],
            ['Ubuntu in WSL', 'The Linux CLI inside your distribution. Keep the repository in your Linux home directory.'],
            ['A graphical interface without a terminal', 'OpenCode Desktop under Desktop on the same downloads page.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'The download buttons on this site install CodeAgentSwarm, a separate app for managing several agents. The commands in this guide install OpenCode itself.',
        },
      ],
    },
    {
      id: 'requirements',
      title: 'Check PowerShell before installing',
      content: [
        {
          type: 'paragraph',
          text: 'In PowerShell, check for npm and any copies of OpenCode already on your PATH. The last line prints nothing on a fresh machine.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `node --version
npm --version
Get-Command opencode -All -ErrorAction SilentlyContinue`,
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'If <code>opencode --version</code> reports 1.x, back up your configuration and sessions. Remove a package-managed v1 with the same package manager before installing v2. Check any plugins against the <a href="https://opencode.ai/docs/migrate-v1/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">migration guide</a>.',
        },
      ],
    },
    {
      id: 'native-install-step-by-step',
      title: 'Install the OpenCode CLI in PowerShell',
      content: [
        {
          type: 'paragraph',
          text: 'With Node.js and npm available, use the package listed in the <a href="https://opencode.ai/docs/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode installation options</a>. It runs a postinstall step to select the native executable. Check for a 2.x version on the last line. If you already installed it and still see 1.x, <a href="#which-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">check which copy runs</a> before reinstalling.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `npm install -g @opencode/cli
where.exe opencode
opencode --version`,
        },
        {
          type: 'paragraph',
          text: 'If you chose the standalone binary, put the executable in a folder on your user PATH. Open a new PowerShell window and run the last two checks. You can skip npm.',
        },
      ],
    },
    {
      id: 'which-opencode',
      title: 'Why does PowerShell still run OpenCode 1?',
      content: [
        {
          type: 'paragraph',
          text: 'In our Windows test, the same command gave two answers. A global <code>opencode-ai</code> install reported <code>1.18.23</code>. An isolated copy of <code>@opencode/cli</code> reported <code>opencode v2.7.0</code>. Both use the name <code>opencode</code>.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `Get-Command opencode -All | Select-Object Name, Source
npm ls -g --depth=0 @opencode/cli opencode-ai
npm config get ignore-scripts`,
        },
        {
          type: 'table',
          headers: ['What you see', 'What to check'],
          rows: [
            ['Three entries in one directory', 'We saw <code>opencode.ps1</code>, <code>opencode.cmd</code> and <code>opencode</code> for a single npm installation. Keep them together.'],
            ['Two different directories', 'Compare the first entry with <code>npm prefix -g</code>. If they differ, identify which installer owns the first copy. Check again in a new PowerShell window.'],
            ['The package exists but the CLI cannot start', 'With install scripts disabled, the 2.7.0 package contained a 229-byte placeholder at <code>bin/opencode.exe</code>. After its postinstall step the executable reported 2.7.0. If scripts are restricted, use an approved standalone binary. Keep the system policy in place.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'The npm list covers globally installed packages only. A standalone executable or WSL install can be missing from it. Check the version inside the terminal that will run your agent. For older conversations, compare <a href="/en/guides/opencode-conversation-history#searchable-history-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode 1 and 2 history in CodeAgentSwarm</a>.',
        },
      ],
    },
    {
      id: 'first-run',
      title: 'Connect a model and check the project',
      content: [
        {
          type: 'paragraph',
          text: 'Open PowerShell in your repository. Check the directory with <code>Get-Location</code>, then run <code>opencode</code>. Inside OpenCode, type <code>/connect</code> to choose a provider and <code>/models</code> to select a model.',
        },
        {
          type: 'paragraph',
          text: 'For a first check, ask “Which file defines the test command in this repository? Give me the path and the command without running it.” Compare the answer with the file on disk. A response about a different project usually means you opened the wrong folder.',
        },
      ],
    },
    {
      id: 'wsl-install',
      title: 'Install OpenCode in WSL 2 with Ubuntu',
      content: [
        {
          type: 'paragraph',
          text: 'Run <code>wsl --list --verbose</code> in PowerShell. If Ubuntu is missing, follow <a href="https://learn.microsoft.com/en-us/windows/wsl/install" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">Microsoft’s WSL setup</a> and start Ubuntu. Run the next block in its Linux shell. The first line tells you whether a Windows copy is already visible under <code>/mnt/c/</code>.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `type -a opencode
uname -m`,
        },
        {
          type: 'paragraph',
          text: 'On a fresh installation, use the <a href="https://opencode.ai/docs/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">official Linux installer</a> in Ubuntu. Then open a fresh Ubuntu shell so it picks up any PATH change.',
        },
        { type: 'code', language: 'bash', code: 'curl -fsSL https://opencode.ai/v2/install | bash' },
        {
          type: 'code',
          language: 'bash',
          code: `type -a opencode
opencode --version
pwd`,
        },
        {
          type: 'paragraph',
          text: 'The first result should point to the Linux executable. Change into your project, for example <code>cd $HOME/src/store</code>, then run <code>opencode</code>. If you need a standalone binary, see <a href="/en/guides/opencode-on-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode on Linux</a>.',
        },
      ],
    },
    {
      id: 'native-vs-wsl',
      title: 'PowerShell or WSL for the same repository?',
      content: [
        {
          type: 'paragraph',
          text: 'Use the shell where the project already builds. Microsoft recommends <a href="https://learn.microsoft.com/en-us/windows/wsl/filesystems" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">keeping files on the same file system as your tools</a>. A Windows project might live in <code>C:\\src\\store</code>. A Linux project might live in <code>/home/alex/src/store</code>. Opening the Windows path through WSL can slow down tools that scan thousands of files.',
        },
      ],
    },
    {
      id: 'troubleshooting',
      title: 'Fix “opencode is not recognized” and PATH conflicts',
      content: [
        {
          type: 'code',
          language: 'powershell',
          code: `Get-Command opencode -All
where.exe opencode
npm prefix -g`,
        },
        {
          type: 'list',
          items: [
            '<strong>No command found.</strong> If you used npm, check that its global prefix is on your Windows user PATH. Reopen the terminal after changing it.',
            '<strong>PowerShell blocks npm.ps1.</strong> If your organization permits npm, run <code>npm.cmd --version</code> to check the Windows command wrapper. Keep the existing execution policy.',
            '<strong>Several matches.</strong> Compare the folders before assuming you installed two versions. Look at the first result of <code>Get-Command</code>.',
            '<strong>Only WSL works.</strong> The Linux and Windows shells resolve commands independently. Check <code>type -a opencode</code> in Ubuntu and <code>where.exe opencode</code> in Windows.',
          ],
        },
      ],
    },
    {
      id: 'multiple-terminals-on-windows',
      title: 'Open a second Windows session',
      content: [
        {
          type: 'paragraph',
          text: 'Open a second PowerShell tab and start <code>opencode</code> in the next project. If both sessions will edit one repository, give each a <a href="/en/guides/run-multiple-opencode-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">separate Git worktree</a>. In <a href="/en" class="text-neon-cyan hover:text-neon-purple transition-colors">CodeAgentSwarm</a>, open the two folders as projects and check each session’s status in List view.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm in List mode with agents, statuses, current activities and project shortcuts',
          src: '/images/guides/workspace-list.webp',
          caption: 'The List view shows each session’s project, agent and status. These tasks are examples.',
        },
      ],
    },
    {
      id: 'conclusion',
      title: 'Pick up where you left off',
      content: [
        {
          type: 'paragraph',
          text: 'Back in the same project, run <code>opencode session list</code> to <a href="/en/guides/opencode-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">find a previous conversation</a>. If you also use <a href="/en/guides/claude-code-on-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a> or <a href="/en/guides/codex-cli-on-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex</a> on Windows, check that each CLI works in the shell you chose.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does OpenCode require WSL on Windows?',
      answer: 'No. The CLI runs directly on Windows x64 and ARM64. WSL is useful when your compilers, dependencies and tests already run in Linux.',
    },
    {
      question: 'Can I install OpenCode on Windows without npm?',
      answer: 'Yes. Choose the standalone Windows CLI binary for your processor from the official OpenCode downloads. The Desktop installer provides the graphical application.',
    },
    {
      question: 'Why does my old npm command install a different version?',
      answer: 'The npm package opencode-ai belongs to the 1.x line. OpenCode 2 uses @opencode/cli. Both can provide the opencode command. Compare Get-Command opencode -All with npm ls -g --depth=0 @opencode/cli opencode-ai and check opencode --version in the terminal you use.',
    },
  ],
}

export default guide
