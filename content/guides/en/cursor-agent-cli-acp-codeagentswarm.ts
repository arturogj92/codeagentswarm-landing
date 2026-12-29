import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'cursor-agent-cli-acp-codeagentswarm',
    locale: 'en',
    title: 'How to install Cursor CLI and check Cursor Agent over ACP',
    metaTitle: 'Install Cursor CLI on Mac, Windows or Linux and check ACP',
    metaDescription: 'Choose between Cursor Agent and the unified Grok Build CLI. Install cursor-agent, verify login and check whether your version supports ACP Chat and resume.',
    intro: 'For the Cursor Agent integration in CodeAgentSwarm 2.6.0, you need <code>cursor-agent</code> with the <code>acp</code> command. For a fresh install of the successor to Cursor CLI, use <code>grok</code>. Check which one your project calls before running an installer.',
    ctaText: 'Run Cursor Agent beside your other coding agents with streaming Chat, visible permissions, project history and one place to supervise the work.',
    ctaAgent: 'cursor-agent',
    highlightedWords: ['Cursor CLI', 'ACP'],
    publishedAt: '2026-08-16',
    updatedAt: '2026-12-29',
    alternateSlug: 'cursor-agent-cli-acp-codeagentswarm',
    relatedSlug: 'cursor-cli-conversation-history',
  },
  sections: [
    {
      id: 'what',
      title: 'Which Cursor CLI do I need?',
      content: [
        {
          type: 'paragraph',
          text: 'Cursor and Grok Build <a href="/en/guides/grok-build-vs-cursor" class="text-neon-cyan hover:text-neon-purple transition-colors">now share a brand</a>. For a new standalone terminal, use the <a href="/en/guides/how-to-use-grok-build" class="text-neon-cyan hover:text-neon-purple transition-colors">unified Grok Build installer</a>. Its <a href="https://docs.grok.com/build/cli/reference" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">CLI reference</a> lists <code>grok agent stdio</code> for the Agent Client Protocol (ACP).',
        },
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm 2.6.0 starts <code>cursor-agent acp</code> for Cursor Chat. If you already have Cursor Agent, check its help first. Look for <code>acp</code> in the command list. If it is there, go straight to login.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `cursor-agent --version
cursor-agent --help`,
        },
      ],
    },
    {
      id: 'install',
      title: 'Install Cursor Agent CLI and sign in',
      content: [
        {
          type: 'callout',
          variant: 'warning',
          content: 'The installers below run a downloaded script and may change which executable the short name <code>agent</code> opens. Review the script for your platform and choose one installer.',
        },
        {
          type: 'paragraph',
          text: 'On macOS or <a href="/en/guides/cursor-cli-on-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Linux</a>, use the <a href="https://cursor.com/install" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor Bash installer</a>.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'curl -fsSL https://cursor.com/install | bash',
        },
        {
          type: 'paragraph',
          text: 'For <a href="/en/guides/cursor-cli-on-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">native Windows</a>, use the <a href="https://cursor.com/install?win32=true" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor PowerShell installer</a>.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: 'Invoke-RestMethod \'https://cursor.com/install?win32=true\' | Invoke-Expression',
        },
        {
          type: 'paragraph',
          text: 'Open a new terminal. Check the version and sign in to the account that should own this session.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `cursor-agent --version
cursor-agent login
cursor-agent status`,
        },
        {
          type: 'paragraph',
          text: 'In a trusted project, start a Cursor Agent Chat and select Ask if available. Ask “Which test covers the main entry point? Name the file and do not edit anything.” Check that an answer appears. If the command is missing, verify your PATH and installer before changing any MCP settings.',
        },
      ],
    },
    {
      id: 'modes',
      title: 'Use Agent, Plan and Ask mode',
      content: [
        { type: 'paragraph', text: 'Choose the interaction before sending a prompt. <strong>Agent</strong> can inspect and change the project, <strong>Plan</strong> prepares an implementation approach before editing, and <strong>Ask</strong> is the read-only choice for explanations and investigation. CodeAgentSwarm preserves that selection when you reopen the Chat or move a session from the terminal view into Chat.' },
        { type: 'paragraph', text: 'The same Chat can display Cursor model choices and image attachments when the connected version advertises those ACP capabilities. Responses, tool calls and permission requests appear as they happen, and Stop cancels the active turn.' },
      ],
    },
    {
      id: 'mcp',
      title: 'MCP, rules, skills and Cursor extensions',
      content: [
        { type: 'paragraph', text: 'CodeAgentSwarm reads user and project MCP servers from <code>.cursor/mcp.json</code> without modifying either file. Project entries override same-named user entries, and the merged servers are sent through ACP\'s native <code>mcpServers</code> field. Cursor rules and skills remain owned by Cursor.' },
        { type: 'paragraph', text: 'The ACP adapter also understands Cursor-specific requests for questions, plans, todos, delegated tasks and generated images. They become native CodeAgentSwarm timeline items instead of raw JSON.' },
        {
          type: 'paragraph',
          text: 'To check which servers win, compare the entry names in both files. If a tool appears for one repository only, check that project’s configuration first.',
        },
      ],
    },
    {
      id: 'resume',
      title: 'Conversation history and version compatibility',
      content: [
        { type: 'paragraph', text: 'Cursor versions differ in ACP resume support. CodeAgentSwarm enables ACP <code>session/load</code> only when the handshake reports <code>agentCapabilities.loadSession: true</code>. That avoids a resume button that could never work.' },
        {
          type: 'code',
          language: 'shell',
          code: 'cursor-agent update',
        },
        { type: 'callout', variant: 'info', content: 'An older Cursor CLI can still start a new Chat. CodeAgentSwarm shows an update instruction and does not save that Chat as resumable until the capability is available.' },
        { type: 'paragraph', text: 'The dedicated <a href="/en/guides/cursor-cli-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">history and resume guide</a> explains what changes when an older ACP version reports <code>loadSession: false</code>.' },
      ],
    },
    {
      id: 'parallel',
      title: 'Run Cursor Agent beside other coding agents',
      content: [
        { type: 'paragraph', text: 'Create a Cursor Chat for one task and start Codex, Claude Code or another supported CLI for the next. Each agent gets its own session and project context while CodeAgentSwarm keeps status, permissions, task progress and history visible in one place.' },
        { type: 'paragraph', text: 'This is useful when you want Cursor models and project rules without moving every task into the Cursor editor, or when a mixed-agent workflow needs one shared supervision surface.' },
        { type: 'paragraph', text: 'See the <a href="/en/guides/cursor-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor Agent swarm guide</a> for isolation and task-splitting patterns, or compare the workflow in <a href="/en/guides/cursor-cli-vs-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor CLI vs Claude Code</a>.' },
      ],
    },
  ],
  faq: [
    {
      question: 'How do I install Cursor CLI on a Mac?',
      answer: 'If a client requires cursor-agent acp, review the script at cursor.com/install and run it with Bash. Open a new shell and verify cursor-agent --help. For the new standalone CLI use the unified Grok Build installer.',
    },
    {
      question: 'Why does agent work while Cursor Chat fails?',
      answer: 'The agent command can point to another program. Check cursor-agent --help in the same environment and confirm the acp subcommand exists.',
    },
    {
      question: 'Who pays for the Cursor session?',
      answer: 'Your signed-in account and its provider plan govern usage. CodeAgentSwarm does not include model credits.',
    },
    {
      question: 'Can I resume every Cursor Chat?',
      answer: 'A new Chat and a restored Chat use different ACP capabilities. CodeAgentSwarm checks whether your version advertises loadSession before offering resume.',
    },
  ],
}

export default guide
