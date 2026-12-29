import type { Guide } from '../types'

const link = 'text-neon-cyan hover:text-neon-purple transition-colors'

export const guide: Guide = {
  meta: {
    slug: 'cursor-cli-on-linux',
    locale: 'en',
    title: 'How to Install Cursor CLI (Cursor Agent) on Linux',
    metaTitle: 'Install Cursor CLI on Linux and verify cursor-agent',
    metaDescription: 'Install Cursor Agent on Linux or WSL, verify the path and log in over SSH. See what to check when agent starts Grok or the ACP command is missing.',
    intro: 'For the Cursor CLI that supports <code>cursor-agent acp</code>, check the binary behind the name first. On Linux, both Cursor and the unified Grok installer can create <code>~/.local/bin/cursor-agent</code>.',
    ctaText: 'Monitor a Cursor Agent task and a second CLI on Linux, with each change alongside its session.',
    ctaAgent: 'cursor-agent',
    highlightedWords: ['Cursor CLI', 'Linux'],
    publishedAt: '2026-09-29',
    updatedAt: '2026-12-29',
    alternateSlug: 'cursor-cli-en-linux',
    relatedSlug: 'cursor-agent-cli-acp-codeagentswarm',
  },
  sections: [
    {
      id: 'quick-install',
      title: 'Install Cursor Agent on Ubuntu, Debian, Fedora or WSL',
      content: [
        {
          type: 'paragraph',
          text: 'For a new standalone terminal after the Cursor transition, use <a href="/en/guides/grok-build-on-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build on Linux</a>. For a project requiring Cursor Agent, check your shell first. Missing names are normal on a fresh machine.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'type -a grok cursor-agent agent',
        },
        {
          type: 'paragraph',
          text: 'If Cursor Agent is missing, review the <a href="https://cursor.com/install" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor installer</a>. The command runs a downloaded script that replaces links for <code>agent</code> and <code>cursor-agent</code> in your user directory.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'curl -fsSL https://cursor.com/install | bash',
        },
      ],
    },
    {
      id: 'requirements',
      title: 'Check the architecture and PATH',
      content: [
        {
          type: 'paragraph',
          text: 'The installer selects an x64 or ARM64 build. You need Bash, curl and tar. Open a fresh terminal as the same user, then check the machine and the launcher.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `uname -m
command -v cursor-agent
ls -l "$HOME/.local/bin/cursor-agent"`,
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'If the file exists but the command is missing, try <code>export PATH="$HOME/.local/bin:$PATH"</code> in this shell. Check the path before making the change permanent.',
        },
      ],
    },
    {
      id: 'agent-or-cursor-agent',
      title: 'Why do agent and cursor-agent start different programs?',
      content: [
        {
          type: 'paragraph',
          text: 'The <a href="https://x.ai/cli/unified/install.sh" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">unified Grok script</a> can link an unused <code>cursor-agent</code> name to <code>agent-host</code>. The Cursor script links it to a version under <code>~/.local/share/cursor-agent</code>. An alias or another directory may still take precedence.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `readlink -f "$HOME/.local/bin/cursor-agent"
cursor-agent --version
cursor-agent --help`,
        },
        {
          type: 'paragraph',
          text: 'If you use <a href="/en/guides/cursor-agent-cli-acp-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor Agent Chat</a>, check for <code>acp</code> in the help. Its presence and the ability to resume a particular session are separate checks.',
        },
      ],
    },
    {
      id: 'first-run-and-login',
      title: 'Sign in locally or over SSH',
      content: [
        {
          type: 'paragraph',
          text: 'On your Linux desktop, use the browser flow and check the active account.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `cursor-agent login
cursor-agent status`,
        },
        {
          type: 'paragraph',
          text: 'Over SSH, ask Cursor Agent to show the login URL. Open the link yourself on a trusted device.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'NO_OPEN_BROWSER=1 cursor-agent login',
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'For unattended jobs that use a Cursor API key, supply <code>CURSOR_API_KEY</code> through your CI secret store. Keep keys and login links out of logs.',
        },
      ],
    },
    {
      id: 'troubleshooting',
      title: 'Fix startup problems',
      content: [
        {
          type: 'table',
          headers: ['Symptom', 'Next check'],
          rows: [
            ['Command missing after SSH login', 'Run <code>command -v cursor-agent</code> inside SSH. Your login shell can load a different PATH.'],
            ['Unsupported architecture', 'Check <code>uname -m</code>. The Cursor script selects x86_64 or aarch64 builds.'],
            ['Wrong account', 'Run <code>cursor-agent status</code> as the user that runs the job.'],
            ['An update changed the command', 'Compare the path with your last working version. Check the <a href="/en/guides/grok-build-vs-cursor" class="text-neon-cyan hover:text-neon-purple transition-colors">two update channels</a> before changing it again.'],
          ],
        },
      ],
    },
    {
      id: 'multiple-sessions-on-linux',
      title: 'Running several Cursor Agent sessions on Linux',
      content: [
        {
          type: 'paragraph',
          text: 'Try one session that edits a failing test and another that reviews the last commit. Give the editor its own working directory.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm in List mode with agents, statuses, current activities and project shortcuts',
          src: '/images/guides/workspace-list.webp',
          caption: 'CodeAgentSwarm List view: each session shows its agent, status and current activity. Sample tasks shown.',
        },
        {
          type: 'paragraph',
          text: '<a href="/en" class="' + link + '">CodeAgentSwarm</a> is a desktop app for exactly that, and it now runs on Linux as a .deb (Ubuntu, Debian and derivatives) or an AppImage (Fedora and most other distros), for x64 and ARM64. It puts several agent sessions side by side and adds desktop notifications when one finishes or needs input, searchable history across every session and a live diff of what each one changed. You can mix Cursor Agent with Claude Code, Codex and other agents in the same window.',
        },
        {
          type: 'paragraph',
          text: 'Good next steps: the <a href="/en/guides/cursor-agent-swarm" class="' + link + '">Cursor Agent swarm guide</a> and the <a href="/en/guides/cursor-agent-cli-acp-codeagentswarm" class="' + link + '">Cursor Agent CLI ACP guide</a>, which explains how Chat works with Cursor.',
        },
      ],
    },
    {
      id: 'conclusion',
      title: 'Before you automate a job',
      content: [
        {
          type: 'paragraph',
          text: 'Record the verified launcher and its version next to the job configuration. Run the same checks from the account that will execute it after an update.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'How do I install Cursor CLI on Ubuntu?',
      answer: 'For Cursor Agent, review cursor.com/install and run it with Bash as your regular user. Verify the link in ~/.local/bin, then run cursor-agent login.',
    },
    {
      question: 'What if cursor-agent opens Grok?',
      answer: 'Check type -a cursor-agent and resolve the link with readlink -f. An unused cursor-agent name can be linked to agent-host by the unified installer.',
    },
    {
      question: 'Can I sign in without a browser on the server?',
      answer: 'With the Cursor Agent CLI, try NO_OPEN_BROWSER=1 cursor-agent login. Open the login link on your own trusted device.',
    },
  ],
}

export default guide
