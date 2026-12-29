import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'grok-build-on-windows',
    locale: 'en',
    title: 'How to install Grok Build on Windows with PowerShell or WSL',
    metaTitle: 'Grok Build on Windows – PowerShell, PATH and WSL',
    metaDescription: 'Install the unified Grok Build CLI in PowerShell or WSL. Verify grok.exe, check which command Windows finds and fix a missing PATH entry before signing in.',
    intro: 'Install Grok Build where your project runs. For a Windows project use PowerShell. For a repository you build inside Ubuntu on WSL use the Linux installer from that distribution.',
    ctaText: 'Keep an eye on a Windows coding session and see when it needs a decision.',
    ctaAgent: 'grok-build',
    highlightedWords: ['Windows', 'Grok Build'],
    publishedAt: '2026-07-28',
    updatedAt: '2026-12-29',
    alternateSlug: 'grok-build-en-windows',
    relatedSlug: 'how-to-use-grok-build',
  },
  sections: [
    {
      id: 'install-win',
      title: 'Install the Windows CLI in PowerShell',
      content: [
        {
          type: 'paragraph',
          text: 'If you already use Grok or Cursor, check the <a href="/en/guides/grok-build-vs-cursor" class="text-neon-cyan hover:text-neon-purple transition-colors">migration options</a> first. For a new installation review the <a href="https://x.ai/cli/unified/install.ps1" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">official PowerShell script</a>. This command downloads and runs it under your Windows account.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: 'Invoke-RestMethod https://x.ai/cli/unified/install.ps1 | Invoke-Expression',
        },
        {
          type: 'paragraph',
          text: 'Open a fresh PowerShell session in your project directory. Verify the path and version before signing in.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `Get-Command grok -All | Select-Object Name, Source
grok --version
grok login`,
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'If PowerShell cannot find <code>grok</code>, check the install location. A custom <code>GROK_HOME</code> changes the default. The following check reports a path and whether the file exists.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `$root = if ($env:GROK_HOME) { $env:GROK_HOME } else { Join-Path $HOME '.grok' }
$exe = Join-Path $root 'bin\\grok.exe'
$exe
Test-Path -LiteralPath $exe`,
        },
        {
          type: 'paragraph',
          text: 'If the result is True and Get-Command found nothing, check the bin directory in your user PATH. If it is False, review the installer output and the selected home directory.',
        },
      ],
    },
    {
      id: 'wsl',
      title: 'Use the Linux binary inside WSL',
      content: [
        {
          type: 'paragraph',
          text: 'Open your WSL distribution. Use the <a href="/en/guides/grok-build-on-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Linux installer</a> there, then check what the shell resolves. A path under <code>/mnt/c</code> may belong to a Windows installation.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `type -a grok
grok --version
grok login --device-auth`,
        },
        {
          type: 'paragraph',
          text: 'Use the device flow when WSL cannot open the browser. Confirm the login in the same distribution where you plan to work.',
        },
      ],
    },
    {
      id: 'cas-win',
      title: 'Check the CLI your desktop app uses',
      content: [
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm 2.6.0 has separate Grok Build and Cursor Agent integrations. Its Grok setup uses the earlier installer. Check the active CLI in a Windows session before testing the <a href="/en/guides/how-to-use-grok-build" class="text-neon-cyan hover:text-neon-purple transition-colors">first project task</a>. If your project specifically calls <code>cursor-agent.cmd</code>, follow the <a href="/en/guides/cursor-cli-on-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor Agent instructions</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does Grok Build require WSL?',
      answer: 'No. The unified installer supports native Windows PowerShell. Use WSL if your repository and toolchain live there.',
    },
    {
      question: 'Why does grok work in Ubuntu but not PowerShell?',
      answer: 'The Linux binary and the Windows executable are installed separately. Check Get-Command grok -All from PowerShell and type -a grok inside Ubuntu.',
    },
  ],
}

export default guide
