import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'run-multiple-claude-chats',
    locale: 'en',
    title: 'Can you run multiple Claude chats at once?',
    metaTitle: 'Run multiple Claude chats at once on web and in Claude Code',
    metaDescription: 'Open two chats on claude.ai, check what memory they share, or start two Claude Code sessions in separate Git worktrees and verify their folders.',
    intro: `Yes. On claude.ai, open a second tab and start a new chat. Duplicating the tab alone opens the same conversation. In Claude Code, start another session in a second terminal. If both sessions can edit your repository, give each one a separate working directory.

<a href="#web-app" class="text-neon-cyan hover:text-neon-purple transition-colors">Two web chats</a> · <a href="#developer" class="text-neon-cyan hover:text-neon-purple transition-colors">Two coding sessions</a>`,
    ctaText: 'See which Claude Code session needs a reply, check the project and review both sets of changes in CodeAgentSwarm.',
    ctaAgent: 'claude-code',
    highlightedWords: ['multiple Claude chats', 'at once'],
    publishedAt: '2026-06-07',
    updatedAt: '2026-12-30',
    alternateSlug: 'varios-chats-de-claude-a-la-vez',
    relatedSlug: 'run-multiple-claude-code-sessions',
  },
  sections: [
    {
      id: 'short-answer',
      title: 'What do two Claude chats share?',
      content: [
        {
          type: 'table',
          headers: ['Where you started', 'Separate', 'Can still be shared'],
          rows: [
            ['Two web chats', 'Conversation threads', 'Project files, instructions and context from memory, depending on settings'],
            ['Two terminals in one folder', 'Claude Code sessions', 'Files on disk, the current Git branch and running services'],
            ['Two Git worktrees', 'Working copies and checked-out branches', 'Account limits, local ports and external services'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Opening another tab does not give your account a new allowance. If both tasks draw from the same plan, check usage before starting a long run. Try the <a href="/en/guides/claude-code-weekly-limit-daily-budget#quota-calculator" class="text-neon-cyan hover:text-neon-purple transition-colors">weekly budget calculator</a> with your remaining percentage.',
        },
      ],
    },
    {
      id: 'web-app',
      title: 'How to open two chats on claude.ai',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'separate-tabs',
          text: 'Start a new chat in the second tab',
        },
        {
          type: 'list',
          items: [
            'Keep the first chat open. Ask it to draft a release note from a short list of changes.',
            'In another tab, open <a href="https://claude.ai/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">claude.ai</a> and select New chat. Give it the same list and ask for a checklist of things to test.',
            'After sending the first message in each tab, compare the conversation URLs. They should be different.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          id: 'projects',
          text: 'Check project files and memory',
        },
        {
          type: 'paragraph',
          text: 'For repeated work, put the release checklist in <a href="https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">project knowledge</a>. Each chat in that project can then use the same reference. Include any requirement that must be followed in both tasks.',
        },
        {
          type: 'paragraph',
          text: 'Separate chats can still draw on earlier context through <a href="https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">chat search and memory</a>. Check which options your account or organization enables. If you want an independent review, check Memory in the + menu before the first message and review the files and instructions attached to the project.',
        },
      ],
    },
    {
      id: 'developer',
      title: 'How to run two Claude Code sessions without overwriting files',
      content: [
        {
          type: 'paragraph',
          text: 'In a Git repository you trust, check that your version lists <code>--worktree</code> in <code>claude --help</code>. If this is your first session in that repository, open <code>claude</code> there first to review the trust prompt. Start both terminals in the original repository.',
        },
        {
          type: 'paragraph',
          text: 'In the first terminal, start a session to write a failing test. Use a new worktree name.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'claude --worktree shipping-tests',
        },
        {
          type: 'paragraph',
          text: 'In the second terminal, start a session to fix the shipping calculation.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'claude --worktree shipping-fix',
        },
        {
          type: 'paragraph',
          text: 'From a shell in the original repository, check for two different folders and branches.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'git worktree list',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'If both agents still report the same directory, pause the edits. Even with separate folders, two development servers can compete for the same port. Give each a different port and configure dependencies in both copies.',
        },
        {
          type: 'paragraph',
          text: 'Each worktree starts with its own files. The fix cannot see the other session’s new test until you bring the changes together. Follow the <a href="/en/guides/ai-cli-agent-swarm#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">shipping example</a> to check the fee at 4,999, 5,000 and 5,001 cents. Read <a href="https://code.claude.com/docs/en/worktrees" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code’s worktree documentation</a> before removing a working directory.',
        },
        {
          type: 'paragraph',
          text: 'To repeat the experiment with another agent, use the commands for <a href="/en/guides/run-multiple-codex-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">parallel Codex sessions</a> or <a href="/en/guides/run-multiple-opencode-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">separate OpenCode sessions</a>. Check which folder each process opened before asking it to edit.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'codeagentswarm',
          text: 'How to tell the two sessions apart in CodeAgentSwarm',
        },
        {
          type: 'paragraph',
          text: 'In List view, check which task needs your reply. Before approving a change, check the folder and diff. The test session should touch <code>shipping.test.cjs</code> and the fix should touch <code>shipping.cjs</code>.',
        },
        {
          type: 'image',
          alt: 'List view in CodeAgentSwarm showing project names, agent tasks and statuses',
          src: '/images/guides/workspace-list.webp',
          caption: 'Sample tasks. Match the project and activity before replying.',
        },
        {
          type: 'paragraph',
          text: 'If you closed a coding session, look for a distinctive file name in the available local history. <a href="/en/guides/claude-code-history#session-finder" class="text-neon-cyan hover:text-neon-purple transition-colors">Try finding the shipping test</a> in a sample where Codex wrote the test and Claude Code wrote the fix. For other ways to manage parallel work, see <a href="/en/guides/run-multiple-claude-code-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">multiple Claude Code sessions</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does duplicating a browser tab create a new chat?',
      answer: 'No. It usually opens the same conversation URL. Start a new chat in the second tab and compare the two URLs after sending a message.',
    },
    {
      question: 'Can one Claude chat remember another?',
      answer: 'Yes, depending on your settings. Check the memory and chat search options for your account. Files in project knowledge are also available to chats in that project.',
    },
    {
      question: 'Can both Claude Code sessions use the same repository?',
      answer: 'Yes. When both can write files, use a different Git worktree for each. Check the paths with git worktree list and run the combined tests after integration.',
    },
    {
      question: 'Does an extra session increase my usage allowance?',
      answer: 'No. Check which account and billing method each session uses. Two sessions on one plan can consume the same allowance.',
    },
  ],
}

export default guide
