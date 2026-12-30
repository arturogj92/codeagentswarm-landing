import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'claude-code-history',
    locale: 'en',
    title: 'Search Claude Code and Codex history across projects',
    metaTitle: 'Search Claude Code and Codex history by file or error',
    metaDescription: 'Try a sample search across five chats. Find the failing test, tell it apart from the fix and reopen the right project in CodeAgentSwarm.',
    intro: `You remember the filename <code>shipping.cjs</code>. Did Claude Code fix it or did Codex only write the test? Search for the filename, then check the project and the working folder before reopening the conversation.

<a href="#session-finder" class="text-neon-cyan hover:text-neon-purple transition-colors">Try the search</a> · <a href="#search-coverage" class="text-neon-cyan hover:text-neon-purple transition-colors">Check your agent</a>`,
    ctaText: 'Open Conversation History in CodeAgentSwarm and try a filename from one of your projects. Preview the match before you resume.',
    ctaAgent: 'claude-code',
    highlightedWords: ['history', 'Claude Code', 'Codex'],
    publishedAt: '2026-02-10',
    updatedAt: '2026-12-30',
    alternateSlug: 'historial-claude-code',
    relatedSlug: 'ai-cli-agent-swarm',
  },
  sections: [
    {
      id: 'session-finder',
      title: 'Which conversation contains the failing test?',
      content: [
        {
          type: 'paragraph',
          text: 'Select <strong>shop</strong> to exclude the tutorial. Then replace the filename with <strong>490</strong>, the fee the customer still paid. Open the result to see the folder.',
        },
        {
          type: 'demo',
          demo: 'history-search',
          caption: 'Five fictional conversations. This example matches literal terms in your browser and has no access to your chats.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'why-history-matters',
          text: 'Why the filename returns three results',
        },
        {
          type: 'paragraph',
          text: 'OpenCode mentions the file in a tutorial. Codex found a 490-cent fee on an order of exactly 5,000 cents in <code>shipping-tests</code>. Claude Code changed the comparison in <code>shipping-fix</code>. Both agents can be right because each is looking at a different copy of the code.',
        },
        {
          type: 'paragraph',
          text: 'Reset the example, select Claude Code and open the match. You can <a href="/en/guides/ai-cli-agent-swarm#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">run the same three tests in Git</a> to see why the failure persists until you combine the changes.',
        },
      ],
    },
    {
      id: 'what-is-history',
      title: 'When to use the native picker',
      content: [
        {
          type: 'paragraph',
          text: 'If you know which agent you used, start there. Run <code>claude --resume</code> for <a href="/en/guides/claude-code-history-complete-guide" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code sessions and archives</a> or <code>codex resume --all</code> for <a href="/en/guides/codex-cli-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex sessions across directories</a>.',
        },
        {
          type: 'paragraph',
          text: 'In CodeAgentSwarm 2.6.0, local search covers titles and messages for Claude Code and Codex. For OpenCode 1 and Antigravity, search the title and open the result to read its messages. A missing result can mean a different computer, profile or storage format. Check <a href="/en/guides/opencode-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode version support</a> before relying on its results.',
        },
      ],
    },
    {
      id: 'search-coverage',
      title: 'Which agents support message search in 2.6.0?',
      content: [
        {
          type: 'paragraph',
          text: 'We checked how the local search in CodeAgentSwarm 2.6.0 handles a title and a message for each of the 12 agents. The table assumes the conversation is available in the app. A profile, archive or format the reader cannot open can still be absent.',
        },
        {
          type: 'table',
          headers: ['Where the term can appear', 'Local agent history'],
          rows: [
            ['Title or message', 'Claude Code, Codex CLI, Pi, Devin CLI, Muse Code, Cline, GitHub Copilot CLI'],
            ['Title or displayed first prompt', '<a href="/en/guides/antigravity-cli-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity CLI</a>, <a href="/en/guides/opencode-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode 1</a>, <a href="/en/guides/kimi-code-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">Kimi Code</a>, <a href="/en/guides/grok-build-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build</a>, <a href="/en/guides/cursor-cli-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor Agent</a>'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Use a title if the error was only mentioned in a tool result. If you are browsing a paired computer, its list searches the displayed titles. Open a row to read the conversation.',
        },
      ],
    },
    {
      id: 'how-to-access-history',
      title: 'Open Conversation History in CodeAgentSwarm',
      content: [
        {
          type: 'paragraph',
          text: 'Select <strong>Conversation History</strong> in the top toolbar. Start with all agents and all projects. The Resume option you see when opening a project already narrows the list to a project and agent.',
        },
        {
          type: 'image',
          alt: 'Conversation History control in the workspace toolbar',
          src: '/images/guides/history-button-current.webp',
          caption: 'Use this shortcut when you are unsure which project to open.',
          size: 'full',
        },
        {
          type: 'heading',
          level: 3,
          id: 'how-history-is-organized',
          text: 'Read the agent and project on each row',
        },
        {
          type: 'image',
          alt: 'History grouped by date with an agent icon and project on each row',
          src: '/images/guides/history-browse-current.webp',
          caption: 'Check the project before picking the most recent result.',
          size: 'full',
        },
      ],
    },
    {
      id: 'searching-past-conversations',
      title: 'Search messages and narrow the results',
      content: [
        {
          type: 'paragraph',
          text: 'Try <code>EADDRINUSE</code> in the example. It appears in an Antigravity title. Searching for <code>3000</code> returns nothing because the port is only in the message. If you get several matches, select a project. Switch on <strong>Match whole word only</strong> to keep <code>ship</code> from matching <code>shipping</code>. Clear that option when you remember only part of a name.',
        },
        {
          type: 'image',
          alt: 'Project filter open above the conversation list',
          src: '/images/guides/history-filter-current.webp',
          caption: 'Remove the project filter if a different repository may contain the answer.',
          size: 'full',
        },
        {
          type: 'heading',
          level: 3,
          id: 'real-example-mcp-marketplace',
          text: 'What a matching title leaves out',
        },
        {
          type: 'paragraph',
          text: 'In this second example, searching for <code>skills marketplace</code> finds a Codex conversation. Read the matching messages to tell whether the agent discussed an idea, changed a file or verified the result.',
        },
        {
          type: 'image',
          alt: 'Codex conversation matching skills marketplace in the search results',
          src: '/images/guides/history-search-current.webp',
          caption: 'A shared term can lead to the right thread even if another agent wrote it.',
          size: 'full',
        },
      ],
    },
    {
      id: 'resuming-old-conversations',
      title: 'Preview a conversation before resuming',
      content: [
        {
          type: 'paragraph',
          text: 'Select the result and read the last test output or the last proposed step. If all you need is the reason for a decision, you can stop at the preview.',
        },
        {
          type: 'image',
          alt: 'Message preview of a selected conversation',
          src: '/images/guides/history-detail-current.webp',
          caption: 'Look for evidence that the change actually ran.',
          size: 'full',
        },
        {
          type: 'heading',
          level: 3,
          id: 'selecting-conversation-on-resume',
          text: 'Choose how to reopen it',
        },
        {
          type: 'paragraph',
          text: 'Use the available CLI or Chat option for that agent. If the project is missing, open one conversation at a time and choose its folder. If the session is already running, check its existing tab first.',
        },
        {
          type: 'image',
          alt: 'Options to reopen a conversation in CLI or Chat',
          src: '/images/guides/history-reopen-current.webp',
          caption: 'Available modes depend on the agent.',
          size: 'full',
        },
      ],
    },
    {
      id: 'real-benefits',
      title: 'Verify the files you have now',
      content: [
        {
          type: 'paragraph',
          text: 'Before you ask for another edit, run these read-only commands in the reopened project.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `git status --short --branch
git worktree list
git log -1 --oneline -- shipping.cjs`,
        },
        {
          type: 'heading',
          level: 3,
          id: 'typical-use-cases',
          text: 'The folder was removed or the branch changed',
        },
        {
          type: 'paragraph',
          text: 'Check the worktree list and compare the last commit that touched the file with the conversation. A blank log can mean this branch never tracked that path. Review the <a href="/en/guides/view-claude-code-changes-real-time" class="text-neon-cyan hover:text-neon-purple transition-colors">current file changes</a> before you ask the agent to repeat a fix.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'conclusion',
          text: 'Leave a clue for the next search',
        },
        {
          type: 'paragraph',
          text: 'End the session with a short note such as “shipping.cjs, lab/tests, 5,000 still charged 490”. That gives you three ways to find the test next time you have <a href="/en/guides/how-to-use-multiple-claude-code-terminals" class="text-neon-cyan hover:text-neon-purple transition-colors">several terminals open</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does this page read my local conversations?',
      answer: 'No. It filters five fictional examples in your browser. Use the desktop app to search your available local sessions.',
    },
    {
      question: 'Why can I see a title but no matching messages?',
      answer: 'Titles can match on their own. A paired computer may only provide titles for search. Check the original computer and open the conversation there to inspect its messages.',
    },
    {
      question: 'Will resuming restore my branch or deleted files?',
      answer: 'No. Reopening the conversation gives the agent its saved context. Use Git and your backups to check or recover the files.',
    },
  ],
}

export default guide
