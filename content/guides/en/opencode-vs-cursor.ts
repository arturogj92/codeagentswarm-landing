import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'opencode-vs-cursor',
    locale: 'en',
    title: 'OpenCode vs Cursor after the move to Grok Build',
    metaTitle: 'OpenCode vs Cursor | Compare the editor and CLI workflows',
    metaDescription: 'Compare OpenCode 2 with the former Cursor IDE and the Grok Build CLI. Try the same shipping bug, check the diff and see which workflow fits your project.',
    intro: `Choose OpenCode if you want to keep your editor and choose a model provider for each project. If you already work in the Cursor editor, start with the Grok Build desktop app. Both products also have terminal and graphical interfaces. The useful question is where you want to run the task and review its changes.

<a href="#comparison" class="text-neon-cyan hover:text-neon-purple transition-colors">Compare features</a> · <a href="#when-to-use" class="text-neon-cyan hover:text-neon-purple transition-colors">Try the same bug</a>`,
    ctaText: 'Compare two solutions side by side in CodeAgentSwarm. Give each agent a separate checkout and review the files it touched.',
    ctaAgent: 'opencode',
    highlightedWords: ['OpenCode', 'Cursor'],
    publishedAt: '2026-07-05',
    updatedAt: '2026-12-30',
    alternateSlug: 'opencode-vs-cursor',
    relatedSlug: 'ai-cli-agent-swarm',
  },
  sections: [
    {
      id: 'overview',
      title: 'What happened to Cursor?',
      content: [
        {
          type: 'paragraph',
          text: 'On November 30, 2026, <a href="https://grok.com/news/cursor-is-now-grok-build" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor became the Grok Build desktop app</a>. The terminal product also changed. A new Grok Build installation and an existing <code>cursor-agent</code> integration can use different commands. See <a href="/en/guides/grok-build-vs-cursor" class="text-neon-cyan hover:text-neon-purple transition-colors">which executable your project needs</a>.',
        },
        {
          type: 'paragraph',
          text: 'The comparison below separates three tasks that often get bundled together. Writing inline code, delegating an edit and checking the diff can happen in different tools.',
        },
      ],
    },
    {
      id: 'comparison',
      title: 'OpenCode 2 vs Cursor and Grok Build',
      content: [
        {
          type: 'table',
          headers: ['Decision', 'OpenCode 2', 'Cursor / Grok Build'],
          rows: [
            ['<span id="comparison-type" class="scroll-mt-24">Starting point</span>', 'An open source coding agent with several clients', 'The former Cursor editor and its companion CLI'],
            ['<span id="comparison-runs" class="scroll-mt-24">Where it runs</span>', 'Terminal, desktop or web. Check which server owns the session.', 'Desktop editor or Grok Build TUI. Check whether a tool still calls Cursor Agent.'],
            ['<span id="comparison-inline" class="scroll-mt-24">Inline editing</span>', 'Keep your current editor and its completion setup.', 'Try a suggestion inside the editor with the file open.'],
            ['<span id="comparison-agentic" class="scroll-mt-24">Delegated changes</span>', 'Give the agent one task and review its permission requests.', 'Start an agent in the app or CLI and review the resulting changes.'],
            ['<span id="comparison-scripting" class="scroll-mt-24">Terminal scripts</span>', '<code>opencode run --help</code>', 'Check <code>grok --help</code> and the executable in each script.'],
            ['<span id="comparison-models" class="scroll-mt-24">Models</span>', 'Choose a configured provider and model.', 'Check the models enabled for the account and interface you use.'],
            ['<span id="comparison-open-source" class="scroll-mt-24">Source code</span>', '<a href="https://github.com/anomalyco/opencode" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode repository</a>', '<a href="https://docs.grok.com/build" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build product documentation</a>'],
            ['<span id="comparison-mcp" class="scroll-mt-24">MCP tools</span>', 'Verify the servers available in the active configuration.', 'Verify the tools available in the editor or CLI you selected.'],
            ['<span id="comparison-lockin" class="scroll-mt-24">Changing tools</span>', 'Keep prompts and acceptance tests in the repository.', 'Check integrations that call <code>cursor-agent</code> before changing commands.'],
            ['<span id="comparison-pricing" class="scroll-mt-24">Cost</span>', '<a href="/en/guides/opencode-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Provider or OpenCode billing</a>', 'Check the account and usage shown for the chosen model.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Check the <a href="https://opencode.ai/docs/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode clients</a> and the <a href="https://docs.grok.com/build/whats-new" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build CLI changes</a> before reproducing an older tutorial. Model access and pricing depend on your account.',
        },
      ],
    },
    {
      id: 'when-to-use',
      title: 'Compare both tools on one shipping bug',
      content: [
        {
          type: 'paragraph',
          text: 'Use the starting file and reference tests from the <a href="/en/guides/ai-cli-agent-swarm#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">shipping exercise</a>. Make two clean copies at the same commit with the tests in each. Give both tools the same requirement.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'Change only shipping.cjs. Shipping costs 490 cents for an order below 5,000 cents. It is free at exactly 5,000 and above. Keep the tests unchanged. Show the diff and the three results.',
        },
        {
          type: 'paragraph',
          text: 'Check the files yourself before running the tests in each trusted copy.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `git status --short
git diff -- shipping.cjs
node --test shipping.test.cjs`,
        },
        {
          type: 'table',
          headers: ['Order in cents', 'Expected fee in cents'],
          rows: [
            ['4999', '490'],
            ['5000', '0'],
            ['5001', '0'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Record unexpected file changes, how many approvals you needed and how long it took to verify the result. Keep the model and settings the same where possible. These are acceptance criteria for your run. We have not ranked the tools on completion speed.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'when-opencode',
          text: 'Choose OpenCode for a repeatable terminal task',
        },
        {
          type: 'paragraph',
          text: 'If most of the work happens in an existing shell, check how quickly you can select the right model, inspect a command and rerun the same test.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'when-cursor',
          text: 'Choose the editor for hands-on changes',
        },
        {
          type: 'paragraph',
          text: 'If you usually write the fix yourself, try editing the comparison in place and reviewing the suggestion at the cursor. Count the steps needed to accept only that line.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'when-both',
          text: 'Use both on separate copies',
        },
        {
          type: 'paragraph',
          text: 'Keep the editor on one worktree and OpenCode on the second. Run the tests from the intended folder and integrate one reviewed fix.',
        },
      ],
    },
    {
      id: 'opencode',
      title: 'What to check in OpenCode',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'opencode-what',
          text: 'Identify the active version',
        },
        {
          type: 'paragraph',
          text: 'Run <code>opencode --version</code> in the shell you use for the project. OpenCode 1 and 2 have different configuration formats.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'opencode-strengths',
          text: 'Check what the agent can run',
        },
        {
          type: 'paragraph',
          text: 'Compare the <a href="/en/guides/opencode-yolo-mode" class="text-neon-cyan hover:text-neon-purple transition-colors">permission rules</a> with the checks the task actually needs. An allow rule for one command can remove repeated approvals without granting every request.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'opencode-limits',
          text: 'Check how the session is stored',
        },
        {
          type: 'paragraph',
          text: 'OpenCode 2 normally connects to a background service. Use <a href="/en/guides/opencode-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">the native session list</a> to locate the chat after closing a window.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'opencode-best-for',
          text: 'Split work only when needed',
        },
        {
          type: 'paragraph',
          text: 'For one focused question, use a single session. For an investigation that needs a second opinion, consider an <a href="/en/guides/opencode-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode subagent</a>.',
        },
      ],
    },
    {
      id: 'cursor',
      title: 'What to check in Cursor and Grok Build',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'cursor-what',
          text: 'Identify the editor and command',
        },
        {
          type: 'paragraph',
          text: 'An editor shortcut and a terminal script can start different programs. For the unified CLI, check <code>grok --version</code>. For an existing Cursor Agent setup, check <code>cursor-agent --version</code>.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'cursor-strengths',
          text: 'Review a small change in context',
        },
        {
          type: 'paragraph',
          text: 'Open the source file next to the failing test. Compare how easily you can move between the changed line, the proposed diff and the test output.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'cursor-limits',
          text: 'Check existing integrations',
        },
        {
          type: 'paragraph',
          text: 'A successful Grok Build login alone cannot confirm the <a href="/en/guides/cursor-agent-cli-acp-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor Agent ACP integration</a>. Check which program the integration starts before replacing any command.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'cursor-best-for',
          text: 'Return to the matching chat',
        },
        {
          type: 'paragraph',
          text: 'Use <a href="/en/guides/grok-build-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build session search</a> for a chat created by the unified CLI. For a previous Cursor Agent conversation, check <a href="/en/guides/cursor-cli-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor session compatibility</a>.',
        },
      ],
    },
    {
      id: 'skip-the-choice-codeagentswarm',
      title: 'Supervise two sessions in CodeAgentSwarm',
      content: [
        {
          type: 'paragraph',
          text: 'Place separate tasks in two checkouts. In List view, check which agent needs input and compare the files in each project. For OpenCode 2 history in CodeAgentSwarm 2.6.0, use <code>opencode session list</code> in its terminal.',
        },
        {
          type: 'image',
          alt: 'List view in CodeAgentSwarm with project labels and current agent tasks',
          src: '/images/guides/workspace-list.webp',
          caption: 'Sample tasks. Verify the branch in each checkout before accepting a change.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Can I use OpenCode with my existing editor?',
      answer: 'Yes. Run OpenCode in a terminal in the project. If another agent will edit the same file, give it a separate working copy.',
    },
    {
      question: 'Is Cursor still the name of the desktop editor?',
      answer: 'The desktop app became Grok Build in November 2026. Older integrations can still use the cursor-agent executable. Check each integration separately.',
    },
    {
      question: 'Does using the same model make the two tools equivalent?',
      answer: 'No. Project context, included files, tools and permission settings can differ. Give both tools the same test and review the actual changes.',
    },
  ],
}

export default guide
