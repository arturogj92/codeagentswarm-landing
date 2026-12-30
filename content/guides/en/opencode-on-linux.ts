import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'opencode-on-linux',
    locale: 'en',
    title: 'How to install OpenCode on Linux, from Ubuntu to Arch',
    metaTitle: 'Install OpenCode on Linux (Ubuntu, Debian, Fedora, Arch)',
    metaDescription: 'Install OpenCode 2 on Linux with the official script, npm or the Arch AUR package. Choose the right binary, fix PATH and check your first session.',
    intro: `On Ubuntu, Debian and Fedora, the <a href="https://opencode.ai/docs/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">OpenCode 2 installer</a> picks a Linux binary for your machine. If you already use npm, <code>npm install -g @opencode/cli</code> works too. On Arch, <a href="#package-managers" class="text-neon-cyan hover:text-neon-purple transition-colors">check the AUR package</a> if you prefer to manage updates there.

Looking for a .deb, .rpm or AppImage? Those are <a href="https://opencode.ai/docs/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">OpenCode Desktop packages</a>, for the graphical app.`,
    ctaText: 'Run OpenCode in one project and watch tests in another with CodeAgentSwarm for Linux. Choose a .deb for Ubuntu or Debian, or an AppImage for Fedora or Arch.',
    ctaAgent: 'opencode',
    highlightedWords: ['OpenCode', 'Linux'],
    publishedAt: '2026-09-29',
    updatedAt: '2026-12-30',
    alternateSlug: 'opencode-en-linux',
    relatedSlug: 'run-multiple-opencode-sessions',
  },
  sections: [
    {
      id: 'quick-install',
      title: 'Install the CLI on Ubuntu, Debian or Fedora',
      content: [
        {
          type: 'paragraph',
          text: 'Check <code>type -a opencode</code> first. If you already have a copy, run <code>opencode --version</code>. On a new machine with Bash and curl, read the <a href="https://opencode.ai/v2/install" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">official installer</a> before running it as your usual user.',
        },
        { type: 'code', language: 'bash', code: 'curl -fsSL https://opencode.ai/v2/install | bash' },
        {
          type: 'paragraph',
          text: 'Open a new terminal to pick up PATH changes. The first command shows which copy will run. The second should report version 2.x.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `type -a opencode
opencode --version`,
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'Upgrading from 1.x? The script replaces the old binary. If a package manager installed v1, remove that package first. Keep a copy of your settings and conversations and read the <a href="https://opencode.ai/docs/migrate-v1/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">plugin migration notes</a>.',
        },
      ],
    },
    {
      id: 'requirements',
      title: 'Choose x64 or ARM64 and check the C library',
      content: [
        {
          type: 'code',
          language: 'bash',
          code: `uname -m
ldd --version`,
        },
        {
          type: 'paragraph',
          text: 'For a manual install, match <code>x86_64</code> to x64 or <code>aarch64</code> to ARM64. The <a href="https://opencode.ai/docs/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">Linux CLI downloads</a> list glibc and musl separately. Ubuntu, Debian, Fedora and Arch normally use glibc. A musl build is useful on Alpine. Check the command output before choosing.',
        },
        {
          type: 'paragraph',
          text: 'On an older x64 CPU without AVX2, look for the baseline build. OpenCode still requires SSE4.2 and POPCNT. The installer and npm check this for you.',
        },
      ],
    },
    {
      id: 'package-managers',
      title: 'Install with npm or use the Arch Linux AUR',
      content: [
        {
          type: 'paragraph',
          text: 'If you already manage tools with npm, install <code>@opencode/cli</code>. Its postinstall step selects the binary. In the 2.7.0 package we checked, the Linux candidates distinguish x64 and ARM64, glibc and musl, and a baseline x64 variant for older CPUs. <a href="#which-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">Check which executable starts</a> if you still see 1.x.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `npm install -g @opencode/cli
opencode --version`,
        },
        {
          type: 'paragraph',
          text: 'On Arch Linux, the <a href="https://opencode.ai/docs/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">OpenCode installation page</a> lists <code>opencode-beta</code> in the AUR for version 2. If you use paru, review the package build instructions before accepting the install.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `paru -S opencode-beta
opencode --version`,
        },
        {
          type: 'paragraph',
          text: 'For Ubuntu or Debian inside Windows, use the <a href="/en/guides/opencode-on-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">WSL instructions</a> to check which executable your shell picks up.',
        },
      ],
    },
    {
      id: 'which-opencode',
      title: 'Why does the terminal still show 1.x after an npm install?',
      content: [
        {
          type: 'paragraph',
          text: 'Run these checks in the Bash shell you use for the project. They report the command search order, global npm packages and install policy. Skip the npm lines for a standalone install.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `type -a opencode
opencode --version
npm prefix -g
npm ls -g --depth=0 @opencode/cli opencode-ai
npm config get ignore-scripts`,
        },
        {
          type: 'list',
          items: [
            '<strong>Two paths.</strong> Suppose <code>~/.opencode/bin/opencode</code> comes before <code>/usr/local/bin/opencode</code> and npm reports <code>/usr/local</code>. The first copy can still report 1.x after npm installed 2.x in the second directory. Check each trusted executable by its full path.',
            '<strong>One older package.</strong> <code>opencode-ai</code> is the 1.x line. Read the migration notes before replacing a version you use. Check your shell again after opening a fresh terminal.',
            '<strong>Scripts disabled.</strong> If npm reports <code>true</code>, the binary selection step can be skipped. Use a permitted method in the <a href="https://opencode.ai/docs/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode installation options</a>. Check the distribution and CPU before picking a standalone binary.',
          ],
        },
        {
          type: 'paragraph',
          text: 'In WSL, an entry under <code>/mnt/c/</code> can point to the Windows installation. For history, check the Linux user and original project directory, then compare <a href="/en/guides/opencode-conversation-history#searchable-history-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode 1 and 2 history in CodeAgentSwarm</a>.',
        },
      ],
    },
    {
      id: 'first-run-and-login',
      title: 'Connect a provider from your project',
      content: [
        {
          type: 'paragraph',
          text: 'Open a terminal in your repository. Check the working directory with <code>pwd</code> and start <code>opencode</code>. Enter <code>/connect</code> in the terminal interface to set up a provider. Use <code>/models</code> to choose a model available to that account.',
        },
        {
          type: 'paragraph',
          text: 'Ask “Which command runs one unit test here? Point me to the script that defines it.” If you get a path you can verify, the model can see the project. Check <a href="/en/guides/opencode-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode pricing</a> before starting long jobs.',
        },
      ],
    },
    {
      id: 'troubleshooting',
      title: 'Fix “command not found” or the wrong version',
      content: [
        {
          type: 'table',
          headers: ['Symptom', 'Check this first'],
          rows: [
            [
              '<code>opencode: command not found</code>',
              'Reopen the shell. Compare <code>echo "$PATH"</code> with the directory reported by the installer. For npm on Linux, check the bin subdirectory under <code>npm prefix -g</code>.',
            ],
            [
              'The version still says 1.x',
              'Use <code>type -a opencode</code> to locate competing executables. Check which package installed the first one.',
            ],
            [
              'An existing file gives “No such file or directory”',
              'Compare <code>uname -m</code> and <code>ldd --version</code> with the selected binary. A missing loader can cause this message.',
            ],
            [
              'The CLI starts but a model fails',
              'Check the active provider and model with <code>/models</code>. Confirm that your account has access.',
            ],
          ],
        },
        {
          type: 'paragraph',
          text: 'If the CLI still fails to start, check the <a href="https://opencode.ai/docs/troubleshooting/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">OpenCode troubleshooting guide</a> before changing configuration files.',
        },
      ],
    },
    {
      id: 'multiple-sessions-on-linux',
      title: 'Run two Linux sessions without sharing edits',
      content: [
        {
          type: 'paragraph',
          text: 'For two changes to the same repository, <a href="/en/guides/run-multiple-opencode-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">create a worktree for each session</a>. Keep one terminal in each directory. In <a href="/en" class="text-neon-cyan hover:text-neon-purple transition-colors">CodeAgentSwarm</a>, open both directories and check the project name before approving a change.',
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
      title: 'Find the session again',
      content: [
        {
          type: 'paragraph',
          text: 'Run <code>opencode session list</code> from the repository to <a href="/en/guides/opencode-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">resume an earlier session</a>. If your second terminal runs <a href="/en/guides/claude-code-on-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a> or <a href="/en/guides/codex-cli-on-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex</a>, verify that CLI separately in the directory where you will use it.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'How do I install OpenCode on Ubuntu without Node.js?',
      answer: 'Use the official Linux installation script with Bash and curl, or download a standalone Linux binary matching your processor and C library. Open a new shell and run opencode --version.',
    },
    {
      question: 'Should I use a .deb, an RPM or an AppImage?',
      answer: 'Those packages install OpenCode Desktop. The CLI has its own installer and standalone binaries. For the separate CodeAgentSwarm app, Ubuntu and Debian users can choose .deb, while Fedora and Arch users can choose AppImage.',
    },
    {
      question: 'Which OpenCode package should I check on Arch?',
      answer: 'The OpenCode 2 instructions list opencode-beta in the AUR. Check the installed version and use type -a opencode to catch an older executable earlier on your PATH.',
    },
  ],
}

export default guide
