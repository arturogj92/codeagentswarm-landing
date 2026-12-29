import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'grok-build-on-linux',
    locale: 'en',
    title: 'How to install Grok Build on Linux and sign in over SSH',
    metaTitle: 'Install Grok Build on Linux – glibc, PATH and SSH login',
    metaDescription: 'Check CPU and glibc support, install the unified Grok Build CLI on Linux and use a device code over SSH. Fix missing commands and conflicting links.',
    intro: 'The unified Grok Build CLI supports Linux on x86_64 and ARM64 with glibc 2.28 or newer. Check the environment where the agent will actually run, especially inside a container. You can sign in over SSH with a device code.',
    ctaText: 'Review agent activity from your Linux desktop, with notifications for tasks that need an answer.',
    ctaAgent: 'grok-build',
    highlightedWords: ['Grok Build', 'Linux'],
    publishedAt: '2026-09-29',
    updatedAt: '2026-12-29',
    alternateSlug: 'grok-build-en-linux',
    relatedSlug: 'how-to-use-grok-build',
  },
  sections: [
    {
      id: 'quick-install',
      title: 'Install the Linux CLI',
      content: [
        {
          type: 'paragraph',
          text: 'For a fresh setup, review the <a href="https://x.ai/cli/unified/install.sh" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">unified installer</a> before running it with Bash. If the machine already runs Cursor Agent or Grok, check the <a href="/en/guides/grok-build-vs-cursor" class="text-neon-cyan hover:text-neon-purple transition-colors">migration instructions</a> first.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'curl -fsSL https://x.ai/cli/unified/install.sh | bash',
        },
        {
          type: 'paragraph',
          text: 'Open a new terminal as the same user and verify the version.',
        },
        {
          type: 'code',
          language: 'shell',
          code: 'grok --version',
        },
      ],
    },
    {
      id: 'requirements',
      title: 'Check your Linux distribution and container',
      content: [
        {
          type: 'code',
          language: 'bash',
          code: `uname -m
getconf GNU_LIBC_VERSION`,
        },
        {
          type: 'paragraph',
          text: 'For example, <code>x86_64</code> and <code>glibc 2.35</code> meet the <a href="https://docs.grok.com/build/overview#install" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">official installation guide</a> requirements. Alpine and other musl systems are unsupported. If <code>getconf</code> is missing, check your distribution or base image before drawing conclusions about the C library.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'A supported Ubuntu host can run an Alpine container. Run both checks inside the environment where the binary will start.',
        },
      ],
    },
    {
      id: 'what-the-installer-does',
      title: 'Find the program behind grok',
      content: [
        {
          type: 'paragraph',
          text: 'The installer uses the bin directory under <code>GROK_HOME</code>, normally <code>~/.grok/bin</code>. It can also create links in <code>~/.local/bin</code>. Check for aliases, links and older versions in the order your shell sees them.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `type -a grok agent cursor-agent
command -v grok
grok --help`,
        },
        {
          type: 'paragraph',
          text: 'If <code>cursor-agent</code> also appears, inspect its target before using it with an ACP client. The <a href="/en/guides/cursor-cli-on-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor CLI guide</a> explains the possible links.',
        },
      ],
    },
    {
      id: 'first-run-and-login',
      title: 'Sign in over SSH without a local browser',
      content: [
        {
          type: 'paragraph',
          text: 'Run this command on the remote machine as the user who will run the project.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'grok login --device-auth',
        },
        {
          type: 'paragraph',
          text: 'Open the URL on your own device, verify the site and complete the code prompt. Return to the SSH session, enter a trusted repository and run <code>grok inspect</code>. On a Linux desktop, <code>grok login</code> uses the browser. Check <a href="/en/guides/grok-build-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">the plan and usage limits</a> for the active account.',
        },
      ],
    },
    {
      id: 'troubleshooting',
      title: 'What to check when Grok will not start',
      content: [
        {
          type: 'table',
          headers: ['Symptom', 'Next step'],
          rows: [
            ['<code>grok: command not found</code>', 'Check <code>echo "$PATH"</code> in the failing shell. Verify the installed path before changing a startup file.'],
            ['Missing GLIBC version', 'Compare the container’s glibc with the minimum version. Use a supported image.'],
            ['Browser login stalls', 'Start the device flow on the server. Keep codes and keys out of logs.'],
            ['Works in SSH, fails in CI', 'Check the runner account, PATH and <a href="/en/guides/grok-build-headless-ci" class="text-neon-cyan hover:text-neon-purple transition-colors">CI authentication</a>.'],
          ],
        },
      ],
    },
    {
      id: 'multiple-sessions-on-linux',
      title: 'Run a second agent from the Linux desktop',
      content: [
        {
          type: 'paragraph',
          text: 'On a Linux desktop, CodeAgentSwarm shows each task and its status in List view. Version 2.6.0 uses the earlier Grok installer. Verify which version starts before depending on session history after a channel change.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm in List mode with agents, statuses, current activities and project shortcuts',
          src: '/images/guides/workspace-list.webp',
          caption: 'CodeAgentSwarm List view: each session shows its agent, status and current activity. Sample tasks shown.',
        },
        {
          type: 'paragraph',
          text: 'For related changes, use <a href="/en/guides/git-worktrees-for-ai-coding-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">separate Git worktrees</a> and let a second agent check the tests against a specific commit.',
        },
      ],
    },
    {
      id: 'conclusion',
      title: 'Verify the first run',
      content: [
        {
          type: 'paragraph',
          text: 'Try the <a href="/en/guides/how-to-use-grok-build" class="text-neon-cyan hover:text-neon-purple transition-colors">first project task</a> and compare the reported file with the checkout you actually opened. That catches an unexpected working directory before you ask for edits.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does Grok Build work on Alpine?',
      answer: 'The unified CLI requires glibc 2.28 or newer. Alpine normally uses musl. Choose a supported glibc-based distribution or container.',
    },
    {
      question: 'Do I need a browser on the Linux server?',
      answer: 'Run grok login --device-auth over SSH. Complete the login on your own device and return to the server.',
    },
    {
      question: 'Why are there multiple grok paths?',
      answer: 'The installer can create links in ~/.local/bin in addition to the bin folder under GROK_HOME. Check the targets and PATH order before removing anything.',
    },
  ],
}

export default guide
