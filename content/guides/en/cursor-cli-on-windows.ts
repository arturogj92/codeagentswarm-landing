import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'cursor-cli-on-windows',
    locale: 'en',
    title: 'How to install Cursor CLI in Windows PowerShell',
    metaTitle: 'Cursor CLI on Windows – Install and check cursor-agent',
    metaDescription: 'Install Cursor Agent in native PowerShell, check cursor-agent.cmd, fix a PATH conflict and sign in. Includes the separate Windows setup for Grok Build.',
    intro: 'Use the native PowerShell installer if a Windows app requires <code>cursor-agent</code>. WSL has its own Linux installation. A successful login in WSL will not tell you which command your Windows app can run.',
    ctaText: 'Start one Cursor Agent Chat on Windows and check its permissions and changes alongside another CLI.',
    ctaAgent: 'cursor-agent',
    highlightedWords: ['Cursor CLI', 'Windows'],
    publishedAt: '2026-08-16',
    updatedAt: '2026-12-29',
    relatedSlug: 'cursor-agent-cli-acp-codeagentswarm',
    alternateSlug: 'cursor-cli-en-windows',
  },
  sections: [
    {
      id: 'requirements',
      title: 'Check your Windows commands before installing',
      content: [
        {
          type: 'paragraph',
          text: 'If you want the new standalone CLI after the <a href="/en/guides/grok-build-vs-cursor" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor name change</a>, follow <a href="/en/guides/grok-build-on-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build for Windows</a>. For the Cursor Agent integration in CodeAgentSwarm 2.6.0, open PowerShell with your usual Windows account.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `Get-Command grok, cursor-agent, agent -All -ErrorAction SilentlyContinue |
  Select-Object Name, CommandType, Source`,
        },
        {
          type: 'paragraph',
          text: 'No output means PowerShell found none of these names. If you see <code>cursor-agent</code>, check its version and help before installing anything.',
        },
      ],
    },
    {
      id: 'install-native',
      title: 'Install Cursor Agent without WSL',
      content: [
        {
          type: 'paragraph',
          text: 'Review the <a href="https://cursor.com/install?win32=true" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Windows installer from Cursor</a> before running it. The command downloads and executes a script. It can change the order of the user PATH.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: 'Invoke-RestMethod \'https://cursor.com/install?win32=true\' | Invoke-Expression',
        },
        {
          type: 'paragraph',
          text: 'Open a fresh PowerShell window and check the launcher. Look for <code>acp</code> in the help if you use Cursor Chat.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `Get-Command cursor-agent.cmd -All
cursor-agent --version
cursor-agent --help`,
        },
        {
          type: 'paragraph',
          text: 'The Cursor Agent setup in CodeAgentSwarm 2.6.0 checks for the native <code>cursor-agent.cmd</code>. If Windows finds the launcher but a running desktop app does not, restart the app so it picks up PATH changes.',
        },
      ],
    },
    {
      id: 'authenticate',
      title: 'Sign in and check authentication',
      content: [
        { type: 'code', language: 'powershell', code: 'cursor-agent login\ncursor-agent status' },
        { type: 'paragraph', text: 'The login flow connects the CLI to your Cursor account, and Cursor consumes the subscription or usage attached to that account. For a non-interactive environment, provide <code>CURSOR_API_KEY</code> through your normal secret-management process.' },
        { type: 'paragraph', text: 'Use <code>cursor-agent logout</code> when you need to remove the current login from the machine.' },
      ],
    },
    {
      id: 'avoid-agent-conflict',
      title: 'Why does agent open Grok?',
      content: [
        {
          type: 'paragraph',
          text: 'Multiple installers can register <code>agent</code>. Look up all matches, then compare the first path for each name. A PowerShell function can even take precedence over a file with the same name.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `Get-Command agent, cursor-agent -All -ErrorAction SilentlyContinue |
  Format-Table CommandType, Name, Source -AutoSize`,
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'For a project that requires the Cursor launcher, verify the source of <code>cursor-agent.cmd</code> and check <code>cursor-agent.cmd --help</code>. Leave other programs on PATH until you know which jobs use them.',
        },
      ],
    },
    {
      id: 'run-in-codeagentswarm',
      title: 'Start Cursor ACP Chat in CodeAgentSwarm',
      content: [
        { type: 'paragraph', text: 'Select Cursor Agent when creating a Chat. CodeAgentSwarm launches <code>cursor-agent acp</code> over stdio, completes the ACP handshake and streams text and tool calls into the conversation.' },
        { type: 'paragraph', text: 'You can use Agent, Plan or Ask when the session exposes those modes, choose available models, answer permission requests and cancel an active response. Project and user MCP servers are read from <code>.cursor/mcp.json</code>.' },
        { type: 'paragraph', text: 'For the complete feature flow, read the <a href="/en/guides/cursor-agent-cli-acp-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor Agent CLI ACP guide</a>. To organize several Windows sessions, continue with the <a href="/en/guides/cursor-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor Agent swarm guide</a>.' },
      ],
    },
    {
      id: 'troubleshooting',
      title: 'Fix common Cursor CLI problems on Windows',
      content: [
        {
          type: 'list',
          items: [
            '<strong>Windows cannot find the command.</strong> Check the result of <code>Get-Command cursor-agent.cmd -All</code> in a fresh native PowerShell session. Check any installer error before running it again.',
            '<strong>PowerShell blocks a script.</strong> Verify the source and follow your organization’s policy. Ask the administrator if it blocks the installer.',
            '<strong>Sign-in fails.</strong> Check <code>cursor-agent status</code> and verify the account before retrying login.',
            '<strong>Chat opens but resume fails.</strong> Check whether your version advertises <code>loadSession</code>. Test a recent Cursor Agent release before switching channels.',
            '<strong>An MCP tool is missing.</strong> Check the project and user <code>.cursor/mcp.json</code> files and open a new session.',
          ],
        },
        { type: 'paragraph', text: 'The <a href="/en/guides/cursor-cli-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor CLI conversation history guide</a> explains why resume is conditional. Plan and usage details are in <a href="/en/guides/cursor-cli-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor CLI pricing and usage</a>.' },
      ],
    },
  ],
  faq: [
    {
      question: 'Do I need WSL to install Cursor CLI on Windows?',
      answer: 'No. The Cursor Agent installer for native PowerShell uses the win32=true option. Use the Linux instructions if you run your project inside WSL.',
    },
    {
      question: 'Why are there two cursor-agent entries?',
      answer: 'PowerShell may find both a .ps1 and a .cmd launcher, or copies on several paths. Check the Source column and verify the launcher used by your application.',
    },
    {
      question: 'How do I check that sign-in worked?',
      answer: 'Run cursor-agent status in the Windows environment you use for the project. Verify that the expected account is active.',
    },
  ],
}

export default guide
