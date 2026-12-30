import type { Guide } from '../types'

const link = (href: string, text: string) => `<a href="${href}" class="text-neon-cyan hover:text-neon-purple transition-colors">${text}</a>`

const guide: Guide = {
  meta: {
    slug: 'cline-vs-claude-code',
    locale: 'en',
    title: 'Cline vs Claude Code: which CLI agent to use',
    metaTitle: 'Cline vs Claude Code: Pricing, Models and CLI Compared',
    metaDescription: 'Cline CLI vs Claude Code compared on pricing, models, rules files, permissions, MCP and resume, and how to run both side by side in one workspace.',
    intro: 'Choose Cline to bring your own provider or run a compatible local model. Choose Claude Code to use an eligible Claude subscription directly. Both can work in the same project. Check how you will pay before moving an existing task.',
    ctaText: 'You do not have to choose: run Cline and Claude Code side by side in CodeAgentSwarm and give each the task that suits it.',
    ctaAgent: 'cline',
    highlightedWords: ['Cline', 'Claude Code'],
    publishedAt: '2026-10-31',
    updatedAt: '2026-12-30',
    alternateSlug: 'cline-vs-claude-code',
    relatedSlug: 'how-to-use-cline-cli',
    socialImage: '/images/guides/cline-cli-og-en.png',
  },
  sections: [
    {
      id: 'at-a-glance',
      title: 'Cline vs Claude Code at a glance',
      content: [
        { type: 'image', src: '/icons/apps/cline-icon.svg', alt: 'Cline', size: 'inline' },
        {
          type: 'table',
          headers: ['Question', 'Cline CLI', 'Claude Code'],
          rows: [
            ['Command', '<code>cline</code>', '<code>claude</code>'],
            ['How you pay', 'Provider billing or a compatible local model', 'Claude subscription, Claude Console (API billing) or a cloud provider'],
            ['Models', 'Anthropic, OpenAI, Gemini, OpenRouter, Bedrock, Vertex, Groq, Cerebras and OpenAI-compatible endpoints', 'Claude models'],
            ['Project instructions', '<code>.clinerules/</code>, <code>.cline/rules/</code> or <code>AGENTS.md</code>', '<code>CLAUDE.md</code>, or <code>AGENTS.md</code> when there is no <code>CLAUDE.md</code>'],
            ['Resume', '<code>cline --id &lt;id&gt;</code> or <code>cline history</code>', '<code>claude --resume</code> or <code>--continue</code>'],
            ['ACP server', '<code>cline --acp</code>', 'Not described in the official docs'],
          ],
          caption: 'Cline: CLI reference, rules and installation docs, checked October 31, 2026. Claude Code: official docs, checked October 8, 2026.',
        },
        {
          type: 'paragraph',
          text: 'Short version: pick Cline when you want to choose the model vendor yourself, or already use the Cline extension in your editor. Pick Claude Code when you already pay for Claude and your project rules live in <code>CLAUDE.md</code>.',
        },
      ],
    },
    {
      id: 'pricing',
      title: 'Pricing: pay per use or a Claude plan',
      content: [
        {
          type: 'paragraph',
          text: 'Cline is free to install. New account sign-ups closed on December 16, 2026. Per <a href="https://docs.cline.bot/joining-replit" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Cline’s transition notice</a>, Cline credits, ClinePass and account sign-in end on January 15, 2027. To keep working on an existing local task, <a href="/en/guides/how-to-use-cline-cli#sign-in" class="text-neon-cyan hover:text-neon-purple transition-colors">switch the provider with cline auth</a> and reopen its ID. Your local history stays in place.',
        },
        {
          type: 'paragraph',
          text: 'Claude Code accepts an eligible Claude subscription, a Claude Console account billed by API usage or a supported cloud provider. Compare <a href="/en/guides/claude-code-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code plans and pricing</a> and check which account is active before you launch a long run.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'The two are not exclusive. Cline can use your Anthropic API key and run Claude models, but that bills the API, not your Claude Pro or Max plan.',
        },
      ],
    },
    {
      id: 'models',
      title: 'Models: one vendor or many',
      content: [
        {
          type: 'paragraph',
          text: 'Cline routes to whichever provider you connect with <code>cline auth</code>, and you switch per run with <code>-P</code> (provider) and <code>-m</code> (model). Reasoning effort is <code>--thinking</code>, from none to xhigh. That makes Cline a good fit for trying an open model on one task and a frontier model on the next.',
        },
        {
          type: 'paragraph',
          text: `Claude Code runs Claude models. You pick one with <code>--model</code> and an alias such as <code>sonnet</code>, <code>opus</code> or <code>haiku</code>, and set effort with <code>--effort</code>. Source: ${link('https://code.claude.com/docs/en/cli-reference', 'Claude Code CLI reference')}, checked October 8, 2026.`,
        },
      ],
    },
    {
      id: 'permissions',
      title: 'Permissions and plan mode',
      content: [
        {
          type: 'paragraph',
          text: 'Cline has two modes, plan and act, and a single switch for tool approval, <code>--auto-approve</code>. The CLI reference lists it as on by default, and off in ACP mode. Pass <code>--auto-approve false</code> if you want to review each tool call in the terminal.',
        },
        {
          type: 'paragraph',
          text: `Claude Code has more modes: Manual (<code>default</code>), <code>acceptEdits</code>, <code>plan</code>, <code>auto</code>, <code>dontAsk</code> and <code>bypassPermissions</code>, which you cycle with Shift+Tab or set with <code>--permission-mode</code>. Source: ${link('https://code.claude.com/docs/en/permission-modes', 'Claude Code permission modes')}, checked October 8, 2026.`,
        },
        {
          type: 'callout',
          variant: 'warning',
          content: `Skipping every prompt is risky in both tools. Before you turn it on, read ${link('/en/guides/claude-code-yolo-mode-explained', 'Claude Code yolo mode explained')}.`,
        },
      ],
    },
    {
      id: 'mcp-rules',
      title: 'MCP, rules and extras',
      content: [
        {
          type: 'table',
          headers: ['What', 'Cline CLI', 'Claude Code'],
          rows: [
            ['User MCP servers', '<code>~/.cline/data/settings/cline_mcp_settings.json</code>, managed with <code>cline mcp</code>', '<code>~/.claude.json</code>'],
            ['Global instructions', '<code>~/.cline/rules/</code>', '<code>~/.claude/CLAUDE.md</code>'],
            ['Skills', '<code>~/.cline/skills/</code> and <code>.cline/skills/</code>', '<code>~/.claude/skills/</code> and <code>.claude/skills/</code>'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Cline also bundles a few extras around the agent: <code>cline kanban</code> opens a board app, <code>cline schedule</code> runs agents on a cron, and <code>cline connect</code> links a session to Telegram, Slack, Discord and other chat apps.',
        },
      ],
    },
    {
      id: 'both',
      title: 'Run both in one workspace',
      content: [
        {
          type: 'image',
          src: '/images/guides/cline-agent-picker.webp',
          alt: 'Cline selected in the CodeAgentSwarm agent picker next to other agents',
          caption: 'Real capture from the CodeAgentSwarm 2.5.0 release demo. Each session picks its own agent.',
          size: 'full',
        },
        {
          type: 'paragraph',
          text: `CodeAgentSwarm 2.5.0 adds Cline, in beta, to the agents it runs side by side. You choose the agent per session, so Cline can try a refactor on a cheaper model while Claude Code reviews another branch, each in its own folder or git worktree. Both show up in one ${link('/en/guides/cline-conversation-history', 'conversation history')} and one usage panel: Claude with its quota ring, Cline with its session spend.`,
        },
        {
          type: 'paragraph',
          text: `New to Cline? Start with ${link('/en/guides/how-to-use-cline-cli', 'how to install and use Cline CLI')}. To compare more agents, see ${link('/en/guides/github-copilot-cli-vs-claude-code', 'GitHub Copilot CLI vs Claude Code')} and ${link('/en/guides/cursor-cli-vs-claude-code', 'Cursor CLI vs Claude Code')}.`,
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Is Cline better than Claude Code?',
      answer: 'Neither wins everywhere. Cline is open source and lets you pick any model provider. Claude Code is built around Claude models and a Claude subscription. Many people use both for different tasks.',
    },
    {
      question: 'What is the difference between Cline CLI and Claude Code?',
      answer: 'Both are terminal coding agents. Cline CLI works with many providers, reads .clinerules and AGENTS.md and resumes with cline --id. Claude Code runs Claude models, reads CLAUDE.md and resumes with claude --resume.',
    },
    {
      question: 'Can Cline use Claude models?',
      answer: 'Yes. Connect your own Anthropic, Bedrock or Vertex credentials. In that setup your provider bills the requests separately from a Claude subscription.',
    },
    {
      question: 'Is Cline free?',
      answer: 'The agent is free and open source. Bring your own provider or run a compatible local model. January 15, 2027 is the end date for Cline credits and ClinePass.',
    },
    {
      question: 'Can I run Cline and Claude Code at the same time?',
      answer: 'Yes. In CodeAgentSwarm 2.5.0 you pick the agent per session and run them side by side, each in its own folder or worktree. Cline support is in beta.',
    },
  ],
}

export default guide
