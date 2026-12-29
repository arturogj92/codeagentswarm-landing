import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'grok-build-vs-cursor',
    locale: 'en',
    title: 'Grok Build vs Cursor after the name change',
    metaTitle: 'Grok Build vs Cursor – What changed for the IDE and CLI?',
    metaDescription: 'Cursor became the Grok Build desktop app. Identify your CLI, check which command your scripts use and decide whether to switch channels or keep Cursor Agent.',
    intro: 'Cursor became the Grok Build desktop app on November 30, 2026. You can keep editing in the IDE. If you also use the terminal, check which executable runs your scripts before changing anything.',
    ctaText: 'Run a Cursor Agent task next to a Codex review and check the files each session touched.',
    ctaAgent: 'multi',
    highlightedWords: ['Grok Build', 'Cursor'],
    publishedAt: '2026-07-28',
    updatedAt: '2026-12-29',
    alternateSlug: 'grok-build-vs-cursor',
    relatedSlug: 'cursor-agent-cli-acp-codeagentswarm',
  },
  sections: [
    {
      id: 'category',
      title: 'What happened to Cursor?',
      content: [
        {
          type: 'paragraph',
          text: 'The <a href="https://grok.com/news/cursor-is-now-grok-build" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">November 30 announcement</a> groups the editor and terminal under one brand. What you need to do depends on how you start your work.',
        },
        {
          type: 'table',
          headers: ['What you use', 'What to check'],
          rows: [
            ['Cursor IDE', 'Open the Grok Build desktop app. The editor and existing sessions are still there.'],
            ['A new terminal setup', 'Follow the <a href="/en/guides/how-to-use-grok-build" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build CLI installation guide</a> for <code>grok</code>.'],
            ['An existing script', 'Find the path behind <code>agent</code> and check its help output. The same name can launch a different program after installation.'],
            ['Cursor Agent in CodeAgentSwarm 2.6.0', 'The <a href="/en/guides/cursor-agent-cli-acp-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor integration</a> starts <code>cursor-agent acp</code>. The unified CLI documents <code>grok agent stdio</code> for ACP.'],
          ],
        },
      ],
    },
    {
      id: 'when',
      title: 'Which CLI is my project using?',
      content: [
        {
          type: 'paragraph',
          text: 'In Bash or zsh, list every matching command. A missing name is normal if you installed only one CLI.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'type -a grok cursor-agent agent',
        },
        {
          type: 'paragraph',
          text: 'In Windows PowerShell, look at the Source column.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `Get-Command grok, cursor-agent, agent -All -ErrorAction SilentlyContinue |
  Select-Object Name, CommandType, Source`,
        },
        {
          type: 'paragraph',
          text: 'Check the version and help for each program you recognize. For example, a project that launches <code>cursor-agent acp</code> needs that subcommand. A successful <code>grok --version</code> alone tells you nothing about it.',
        },
      ],
    },
    {
      id: 'migration',
      title: 'When to switch channels',
      content: [
        {
          type: 'paragraph',
          text: 'If you want the new terminal features, use the <a href="https://docs.grok.com/build/whats-new" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">official migration instructions</a> for the CLI you already have. For an organization-managed account, the admin must unify the plans first.',
        },
        {
          type: 'table',
          headers: ['Starting point', 'Optional migration command'],
          rows: [
            ['Older Cursor CLI', '<code>cursor-agent update --channel grok</code>'],
            ['Older Grok CLI', '<code>grok update --channel unified</code>'],
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'Pick only the row for your current installation. Finish any open work, record the old version and test one disposable project before changing a shared script. Check login, the first response and reopening the session separately.',
        },
        {
          type: 'paragraph',
          text: 'If the goal is to review one change with two providers, you can leave a working integration in place and try the <a href="/en/guides/ai-cli-agent-swarm#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">two-agent Git exercise</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Do I need to reinstall the Cursor IDE to use the terminal?',
      answer: 'The terminal has a separate installer. Keep using the desktop editor and install the CLI only if you need it.',
    },
    {
      question: 'Are agent and grok always the same program?',
      answer: 'It depends on your PATH, aliases and update channel. Check where each command points in the shell that runs your project.',
    },
    {
      question: 'Will my old ACP client work after migration?',
      answer: 'Check the command the client launches and its supported capabilities. Test a new session and a resume separately before relying on it.',
    },
  ],
}

export default guide
