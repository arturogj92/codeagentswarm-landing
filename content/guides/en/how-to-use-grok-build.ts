import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'how-to-use-grok-build',
    locale: 'en',
    title: 'How to install and use the Grok Build CLI',
    metaTitle: 'Grok Build CLI – Install, sign in and run your first task',
    metaDescription: 'Set up the unified Grok Build CLI on macOS, Linux or Windows. Check your project configuration, log in over SSH and resume a session in the right folder.',
    intro: 'The Grok Build CLI runs as <code>grok</code> in your project folder. Use the unified installer for a new setup. If you already use Cursor Agent or an older Grok CLI, check your current version before switching channels.',
    ctaText: 'Review one task in Grok Build and a second one in Codex from a shared desktop workspace.',
    ctaAgent: 'grok-build',
    highlightedWords: ['Grok Build'],
    publishedAt: '2026-07-28',
    updatedAt: '2026-12-29',
    alternateSlug: 'como-usar-grok-build',
    relatedSlug: 'grok-build-agent-swarm',
  },
  sections: [
    {
      id: 'what-is',
      title: 'Do I need to migrate from Cursor?',
      content: [
        {
          type: 'paragraph',
          text: 'The <a href="https://grok.com/news/cursor-is-now-grok-build" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">November 30 announcement</a> brought the Cursor editor and the Grok terminal under the Grok Build name. Start with <code>grok --version</code> or <code>cursor-agent --version</code> if one is already installed. See <a href="/en/guides/grok-build-vs-cursor" class="text-neon-cyan hover:text-neon-purple transition-colors">which CLI to keep or migrate</a> before changing an existing script.',
        },
      ],
    },
    {
      id: 'install',
      title: 'Install the unified CLI',
      content: [
        {
          type: 'paragraph',
          text: 'Choose one of the following scripts from the <a href="https://docs.grok.com/build/overview#install" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">official installation guide</a>. Review its contents before running it. On macOS, Linux or WSL, use Bash.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'curl -fsSL https://x.ai/cli/unified/install.sh | bash',
        },
        {
          type: 'paragraph',
          text: 'On native Windows, use PowerShell.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: 'Invoke-RestMethod https://x.ai/cli/unified/install.ps1 | Invoke-Expression',
        },
        {
          type: 'paragraph',
          text: 'Open a new terminal and verify the version. If the shell cannot find it, check the <a href="/en/guides/grok-build-on-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Windows PATH</a> or the <a href="/en/guides/grok-build-on-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Linux requirements and links</a>.',
        },
        {
          type: 'code',
          language: 'shell',
          code: 'grok --version',
        },
      ],
    },
    {
      id: 'login',
      title: 'Sign in and verify the project',
      content: [
        {
          type: 'paragraph',
          text: 'Open a trusted Git repository. The first command shows the root directory. On your computer, use the browser to sign in, then check which project rules, tools and skills the CLI found.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `git rev-parse --show-toplevel
grok login
grok inspect`,
        },
        {
          type: 'paragraph',
          text: 'Over SSH, replace the browser login with <code>grok login --device-auth</code>. Complete the sign-in yourself on a trusted device. For CI, configure <code>XAI_API_KEY</code> in your secret store and check <a href="/en/guides/grok-build-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">account and billing options</a>.',
        },
      ],
    },
    {
      id: 'commands',
      title: 'Try a task you can verify',
      content: [
        {
          type: 'paragraph',
          text: 'Run <code>grok</code>. Try this prompt in a repository with tests.',
        },
        {
          type: 'code',
          language: 'text',
          code: 'Find a test for a boundary condition. Name the file, the input and the expected result. Explain how I can run just that test. Do not edit files or run commands.',
        },
        {
          type: 'paragraph',
          text: 'Open the file and compare the assertion with the answer. If you want to test the same task with another tool, see <a href="/en/guides/grok-build-vs-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build and Claude Code</a>. For a larger change, <a href="/en/guides/grok-build-plan-mode" class="text-neon-cyan hover:text-neon-purple transition-colors">ask for a plan</a> before approving edits.',
        },
        {
          type: 'table',
          headers: ['Command', 'When to use it'],
          rows: [
            ['<code>grok --continue</code>', 'Open the latest session for the current directory.'],
            ['<code>grok --resume ID</code>', 'Replace ID with the session you need, especially if several used the same folder.'],
            ['<code>grok --help</code>', 'Check the commands in your version against the <a href="https://docs.grok.com/build/cli/reference" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">CLI reference</a>.'],
          ],
        },
      ],
    },
    {
      id: 'cas',
      title: 'Run Grok Build inside CodeAgentSwarm',
      content: [
        { type: 'image', alt: 'CodeAgentSwarm in List mode with agents, statuses, current activities and project shortcuts', src: '/images/guides/workspace-list.webp', caption: 'CodeAgentSwarm List view: each session shows its agent, status and current activity. Sample tasks shown.' },
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm 2.6.0 has a Grok Build option with its own installer for the earlier CLI. If you already changed channels, check the version your desktop session launches. Try one small task and verify history and reopening before relying on a new CLI for ongoing work.',
        },
        { type: 'paragraph', text: 'That is different from Grok Build\'s own native subagents: those stay inside one vendor session. A CodeAgentSwarm swarm is several independent terminals you supervise. The <a href="/en/guides/grok-build-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build agent swarm guide</a> and the <a href="/en/guides/grok-build-subagents-vs-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">subagents vs swarm comparison</a> spell out the difference.' },
      ],
    },
  ],
  faq: [
    {
      question: 'What is the command for Grok Build?',
      answer: 'Use grok inside your project folder. The first launch can prompt for authentication. Use grok inspect to see what the CLI discovers in that folder.',
    },
    {
      question: 'Can I try Grok Build for free?',
      answer: 'The personal Free plan includes limited agent requests. Check current usage before starting a long run. API billing can be separate.',
    },
    {
      question: 'Why did grok --continue open the wrong task?',
      answer: 'It chooses the latest session for the current directory. Check the working directory or use grok --resume with the session ID.',
    },
  ],
}

export default guide
