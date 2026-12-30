import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'run-multiple-antigravity-cli-sessions',
    locale: 'en',
    title: 'How to Run Multiple Antigravity CLI Sessions in Parallel',
    metaTitle: 'How to Run Multiple Antigravity CLI Sessions in Parallel (2026)',
    metaDescription: 'Use agy agentview for parallel Antigravity CLI sessions. Check the version, recover a read-only conversation, set alerts and separate Git edits on older versions.',
    intro: 'Run <code>agy agentview</code> to monitor several Antigravity CLI conversations, find the one waiting for you and answer an approval. It requires CLI 1.6.0 or later. On older versions, run <code>agy</code> in two terminals. Use different working directories if both sessions will edit files.',
    ctaText: 'Review the Antigravity change next to a Codex or Claude Code session in CodeAgentSwarm. Check the project and commit before approving the next task.',
    ctaAgent: 'antigravity',
    highlightedWords: ['multiple Antigravity CLI sessions', 'parallel'],
    publishedAt: '2026-06-29',
    updatedAt: '2026-12-29',
    alternateSlug: 'ejecutar-multiples-sesiones-antigravity-cli',
    relatedSlug: 'antigravity-cli-conversation-history',
  },
  sections: [
    {
      id: 'short-answer',
      title: 'Check your version before opening Agent View',
      content: [
        {
          type: 'code',
          language: 'shell',
          code: `agy --version
agy --help`,
        },
        {
          type: 'paragraph',
          text: 'The Windows build we checked, 1.5.29, lists <code>--conversation</code> and <code>--continue</code> but has no <code>agentview</code> command. The <a href="https://antigravity.google/docs/cli/agent-view/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Google’s Agent View guide</a> specifies 1.6.0 as the minimum and recommends 1.6.1 or later for startup and offline access. If the shell cannot find <code>agy</code>, check the <a href="/en/guides/how-to-use-antigravity-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">installation and PATH guide</a>.',
        },
        {
          type: 'code',
          language: 'shell',
          code: 'agy agentview',
        },
        {
          type: 'table',
          headers: ['Task', 'Use', 'Scope'],
          rows: [
            ['Find a pending approval', '<code>agy agentview</code>', 'Sessions on the shared server'],
            ['Open an older conversation', '<code>/resume</code>', 'The saved thread you select'],
            ['Inspect background subagents', '<code>/agents</code>', 'The current conversation'],
          ],
        },
      ],
    },
    {
      id: 'read-only-session',
      title: 'Why is one session read-only?',
      content: [
        {
          type: 'paragraph',
          text: 'A standalone terminal can own the live conversation. Agent View may show it in Recent without letting you approve anything there. Return to the original terminal to finish that turn. For the next task, start the terminals on the same local server with <code>agy agentview</code> or <code>agy --server</code> on supported versions.',
        },
        {
          type: 'paragraph',
          text: 'Check Needs you and read the full command, target directory and requested access. For example, a review of the web client should rarely need to rewrite the server’s configuration. Return to the full conversation if details are missing.',
        },
      ],
    },
    {
      id: 'method-terminal-tabs',
      title: 'Run two agy sessions with separate files',
      content: [
        {
          type: 'paragraph',
          text: 'Start at a Git repository root with a commit and unused folder and branch names. One session will change an API response. The second will check how the client handles the existing response.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `git worktree add -b api-response ../api-response HEAD
git worktree add -b client-check ../client-check HEAD
git worktree list`,
        },
        {
          type: 'heading',
          level: 3,
          id: 'terminal-tabs-pros',
          text: 'Use a separate terminal for each folder',
        },
        {
          type: 'paragraph',
          text: 'In the first tab, run the following from the original directory. Ask for the API change and an example response.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `cd ../api-response
git branch --show-current
agy`,
        },
        {
          type: 'paragraph',
          text: 'In the second tab, also starting from the original directory, ask which client test would catch a missing field.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `cd ../client-check
git branch --show-current
agy`,
        },
        {
          type: 'heading',
          level: 3,
          id: 'terminal-tabs-cons',
          text: 'Check what the client can actually see',
        },
        {
          type: 'paragraph',
          text: 'The branches should be <code>api-response</code> and <code>client-check</code>. Both start at the same commit, so the client session cannot see the other session’s new files. Pass the example response or an exact commit to the reviewer. Run the integration test after combining the changes. See <a href="/en/guides/git-worktrees-for-ai-coding-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">what Git worktrees isolate</a>.',
        },
      ],
    },
    {
      id: 'method-tmux',
      title: 'Reconnect to a session or recover a conversation',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'tmux-pros',
          text: 'Keep live work available',
        },
        {
          type: 'paragraph',
          text: 'On supported versions, <code>/detach</code> leaves work running on the shared local server. On Linux, macOS or WSL with <a href="https://man.openbsd.org/tmux" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">tmux</a>, another option is to run <code>tmux new-session -s agy-api</code> in the API folder and then start <code>agy</code>. Reconnect to that running tmux session with the following command.',
        },
        {
          type: 'code',
          language: 'shell',
          code: 'tmux attach-session -t agy-api',
        },
        {
          type: 'heading',
          level: 3,
          id: 'tmux-cons',
          text: 'Reopen a saved thread after the process ends',
        },
        {
          type: 'paragraph',
          text: 'Use <code>/resume</code> inside agy or replace <code>ID</code> in <code>agy --conversation ID</code>. The shortcut <code>agy -c</code> chooses the latest conversation for the workspace. When there are two recent tasks, check the ID first. The <a href="https://antigravity.google/docs/cli/conversations/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">conversation reference</a> and the <a href="/en/guides/antigravity-cli-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">history guide</a> cover the picker.',
        },
      ],
    },
    {
      id: 'method-codeagentswarm',
      title: 'Review Antigravity and another provider together',
      content: [
        {
          type: 'paragraph',
          text: 'If every task uses agy, try Agent View first. For a review across tools, open the API worktree with Antigravity in CodeAgentSwarm and assign the client review to <a href="/en/guides/run-multiple-codex-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex</a> or <a href="/en/guides/run-multiple-claude-code-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a>.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm in List mode with agents, statuses, current activities and project shortcuts',
          src: '/images/guides/workspace-list.webp',
          caption: 'CodeAgentSwarm List view: each session shows its agent, status and current activity. Sample tasks shown.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'six-terminals',
          text: 'Follow a request from the API to the client',
        },
        {
          type: 'list',
          items: [
            '<span id="dynamic-titles" class="scroll-mt-24">Name the two tasks.</span> Use the API field and the client test so the list shows where each request belongs.',
            '<span id="desktop-notifications" class="scroll-mt-24">Choose your alerts.</span> The CLI’s <code>notifications</code> setting is off by default. It can notify you of a question, approval or completed turn. Compare the <a href="https://antigravity.google/docs/cli/reference/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity CLI settings</a> with <a href="/en/guides/codeagentswarm-notifications" class="text-neon-cyan hover:text-neon-purple transition-colors">CodeAgentSwarm alerts</a> if you get duplicates.',
            '<span id="conversation-history" class="scroll-mt-24">Find the sample response.</span> Search Antigravity titles in CodeAgentSwarm 2.6.0. If the field appears only in a message, try <a href="/en/guides/antigravity-cli-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">Agent View</a> with <code>agy agentview</code> on version 1.6.0 or later.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          id: 'task-board',
          text: 'Record a reproducible handoff',
        },
        {
          type: 'paragraph',
          text: 'Record the API commit and expected client behavior on the Kanban card. <span id="turbo-mode" class="scroll-mt-24">Keep the review read-only.</span> <span id="file-diffs" class="scroll-mt-24">Check both diffs</span> for changes to shared fixtures before running the integrated test.',
        },
      ],
    },
    {
      id: 'comparison',
      title: 'Choose a setup for the next task',
      content: [
        {
          type: 'table',
          headers: ['Constraint', 'Where to start'],
          rows: [
            ['<span id="compare-cost" class="scroll-mt-24">Shared quota</span>', 'Check <code>/usage</code> and the <a href="/en/guides/antigravity-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">plan limits</a> for the account.'],
            ['<span id="compare-setup" class="scroll-mt-24">Older release</span>', 'Open agy in two worktrees and use the original terminals for approvals.'],
            ['<span id="compare-notifications" class="scroll-mt-24">Pending approvals</span>', 'Check Needs you on the same shared server.'],
            ['<span id="compare-history" class="scroll-mt-24">Saved work</span>', 'Use <code>/resume</code> and check the workspace.'],
            ['<span id="compare-mixing" class="scroll-mt-24">Multiple providers</span>', 'Compare both sessions and their project diffs in CodeAgentSwarm.'],
            ['<span id="compare-learning" class="scroll-mt-24">Only Antigravity</span>', 'Use Agent View if your version supports it.'],
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Why is agy agentview missing?',
      answer: 'Check agy --version. Agent View needs Antigravity CLI 1.6.0 or later. Google recommends at least 1.6.1 for launch behavior. Older versions can still run separate sessions in different tabs.',
    },
    {
      question: 'Can I answer every approval from Agent View?',
      answer: 'Only sessions attached to the same shared server support live control there. A standalone conversation may be read-only. Go back to its original terminal.',
    },
    {
      question: 'Can Antigravity CLI send desktop notifications?',
      answer: 'Yes. Enable notifications in the CLI settings and check that your terminal and operating system allow them. The default is off.',
    },
    {
      question: 'Do two agy sessions share the same files?',
      answer: 'They do when both work in the same folder. Use separate Git worktrees for independent edits and check the changes together before merging.',
    },
  ],
}

export default guide
