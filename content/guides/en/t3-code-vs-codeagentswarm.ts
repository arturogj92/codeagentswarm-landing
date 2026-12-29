import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 't3-code-vs-codeagentswarm',
    locale: 'en',
    title: 'T3 Code vs CodeAgentSwarm for parallel coding agents',
    metaTitle: 'T3 Code vs CodeAgentSwarm for parallel coding agents',
    metaDescription: 'Compare T3 Code and CodeAgentSwarm on worktrees, approvals, history and pull requests. See where OpenCode fits and try one task in both apps.',
    intro: `Choose T3 Code if you want an open-source interface that takes a thread from a Git diff to a pull request. Choose CodeAgentSwarm if you want to follow several agents by project, check their activity and keep a task board up to date from those sessions.

We build CodeAgentSwarm. Both apps support OpenCode. If you only need one agent, <a href="#t3-code-vs-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode on its own</a> may cover the whole job.`,
    ctaText: 'Try the comparison with two tasks you already have. Open one session per task in CodeAgentSwarm and check which needs your input from the project list. The beta includes Pro.',
    ctaAgent: 'comparison',
    highlightedWords: ['T3 Code', 'CodeAgentSwarm'],
    publishedAt: '2026-07-26',
    updatedAt: '2026-12-29',
    alternateSlug: 't3-code-vs-codeagentswarm',
    relatedSlug: 'run-multiple-opencode-sessions',
  },
  sections: [
    {
      id: 'bluf',
      title: 'Try the same two tasks in both apps',
      content: [
        {
          type: 'paragraph',
          text: 'Pick a small bug with a known failure. Ask one agent for the smallest code change and another for a regression test. Start them from the same commit, in separate worktrees. Use the same model for both trials so that you can compare the interfaces.',
        },
        {
          type: 'list',
          items: [
            'When one task needs approval, can you tell which project and file it concerns?',
            'After closing the window, can you find the original failure by searching for the error message?',
            'When both agents finish, can you see what changed and get the result into your review process?',
          ],
        },
      ],
    },
    {
      id: 't3-code-vs-opencode',
      title: 'T3 Code vs OpenCode for an existing project',
      content: [
        {
          type: 'paragraph',
          text: '<a href="https://opencode.ai/product" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">OpenCode</a> is a coding agent with its own terminal and desktop interfaces. <a href="https://t3.codes/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">T3 Code</a> is an interface for running OpenCode alongside other agents. If you already like OpenCode and want to compare its answer with Codex in another worktree, you can use both tools together.',
        },
        {
          type: 'paragraph',
          text: 'To use OpenCode in T3 Code, install it and sign in on the machine that runs the agents. Enable OpenCode under Settings → Providers. The <a href="https://github.com/pingdotgg/t3code/blob/main/docs/user/providers-opencode.md" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">T3 Code provider guide</a> lists support for OpenCode 2 from 2.0.18 and limited support for 1.x from 1.14.19. Its update button keeps the installed major version.',
        },
        {
          type: 'paragraph',
          text: 'To use OpenCode in CodeAgentSwarm, first confirm <code>opencode --version</code> works in your project. Pick OpenCode when starting a session. The setup guides cover <a href="/en/guides/opencode-on-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Windows and WSL</a>, <a href="/en/guides/opencode-on-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Linux</a> and <a href="/en/guides/run-multiple-opencode-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">two OpenCode sessions in parallel</a>.',
        },
      ],
    },
    {
      id: 'what-is-t3-code',
      title: 'How T3 Code handles the review',
      content: [
        {
          type: 'paragraph',
          text: 'Choose New worktree when you start a thread that needs an independent branch. Review the diff in the thread, then use the Git actions to commit, push and open a pull request. For mobile alerts, <a href="https://github.com/pingdotgg/t3code/blob/main/docs/user/mobile-notifications.md" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">T3 Code documents the T3 Connect settings</a> required on the host and phone.',
        },
      ],
    },
    {
      id: 'what-is-codeagentswarm',
      title: 'How CodeAgentSwarm handles the review',
      content: [
        {
          type: 'paragraph',
          text: 'Open List view to find the project and session that need input. Check the file changes in that session. You can connect the work to a Kanban card and let agents update it through MCP. If you return later, <a href="/en/guides/opencode-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">search the conversation history</a> for the original error.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm in List mode with agents, statuses, current activities and project shortcuts',
          src: '/images/guides/workspace-list.webp',
          caption: 'The List view shows each session’s project, agent and status. These tasks are examples.',
        },
      ],
    },
    {
      id: 'table',
      title: 'T3 Code and CodeAgentSwarm side by side',
      content: [
        {
          type: 'table',
          headers: ['Feature', 'T3 Code', 'CodeAgentSwarm'],
          rows: [
            ['Desktop', 'macOS, Windows and Linux', 'macOS, Windows and Linux'],
            [
              'Phone access',
              'Use T3 Connect for mobile push notifications and approvals.',
              'With Mobile Connect, follow Chat sessions and reply on a paired device while the computer stays online. You can get CodeAgentSwarm for iPhone, iPad and Apple Watch on the <a href="https://apps.apple.com/us/app/codeagentswarm/id6801180696" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">App Store</a>.',
            ],
            [
              'Supported agents',
              'Claude Code, Codex, OpenCode, Grok Build, Antigravity, Kiro, Pi, Muse Code, fx, ACP',
              'Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI, Cline',
            ],
            ['Parallel changes', 'Choose a new Git worktree for a thread.', 'Choose a Git worktree for a session.'],
            [
              'Find past work',
              'Search threads across connected environments.',
              'Search indexed local conversations by project, agent or text.',
            ],
            [
              'Review',
              'Diffs and built-in Git actions for pull requests.',
              'Session diffs, desktop alerts and a task board agents can update over MCP.',
            ],
            [
              'Licensing',
              'MIT. <a href="https://github.com/pingdotgg/t3code" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">Public source code</a>.',
              'Proprietary desktop application.',
            ],
            ['Provider costs', 'Use your existing agent accounts.', 'Pro is free during beta. Provider usage is billed separately.'],
            [
              'Public repository on December 29, 2026',
              'About 116,000 stars. The latest commit on the default branch was December 29. <a href="https://github.com/pingdotgg/t3code/releases/tag/v0.1.17" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">v0.1.17</a> shipped December 19.',
              'The application repository is private.',
            ],
          ],
        },
        {
          type: 'paragraph',
          text: 'Checked on December 29, 2026 against the <a href="https://github.com/pingdotgg/t3code#readme" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">T3 Code README</a>, <a href="https://github.com/pingdotgg/t3code/blob/main/docs/user/thread-sidebar.md" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">thread documentation</a> and GitHub releases. T3 Code also supports agents through ACP. The table names the providers listed in its documentation.',
        },
      ],
    },
    {
      id: 'when-t3-code',
      title: 'When T3 Code fits better',
      content: [
        {
          type: 'paragraph',
          text: 'Start with T3 Code if your team needs to inspect or modify the application source. It also fits a review routine where each task ends in a pull request created from the thread. Check the <a href="https://t3.codes/download" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">desktop downloads</a> for your platform.',
        },
      ],
    },
    {
      id: 'when-codeagentswarm',
      title: 'When CodeAgentSwarm fits better',
      content: [
        {
          type: 'paragraph',
          text: 'Try <a href="/en" class="text-neon-cyan hover:text-neon-purple transition-colors">CodeAgentSwarm</a> if you divide your day across projects and often ask “Which agent is waiting for me?” You can keep sessions grouped by project, follow a task across agents and revisit the discussion that led to a change. Check <a href="/en/guides/run-multiple-claude-code-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">how to run several Claude Code sessions</a> if you use the same agent for every task.',
        },
      ],
    },
    {
      id: 'use-both',
      title: 'Can you use both on one repository?',
      content: [
        {
          type: 'paragraph',
          text: 'Yes. Give each editor a <a href="/en/guides/git-worktrees-for-ai-coding-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">separate worktree</a> and verify the branch before accepting changes. For a wider comparison, see <a href="/en/guides/superset-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Paradev and CodeAgentSwarm</a> or the <a href="/en/guides/best-tools-to-run-multiple-ai-coding-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">parallel agent tools guide</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does T3 Code replace OpenCode?',
      answer: 'You can run OpenCode directly or use T3 Code to manage it alongside other agents. Install and authenticate OpenCode on the machine that will run it.',
    },
    {
      question: 'Is CodeAgentSwarm an open-source T3 Code alternative?',
      answer: 'CodeAgentSwarm is proprietary and includes Pro during beta. T3 Code publishes its application source under the MIT license.',
    },
    {
      question: 'Can I use my existing subscriptions?',
      answer: 'Both products work with supported agents you have configured. Your provider determines which models, quotas and charges apply to your account.',
    },
  ],
}

export default guide
