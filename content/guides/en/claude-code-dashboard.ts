import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'claude-code-dashboard',
    locale: 'en',
    title: 'Claude Code Dashboard: Manage Every Session From One Window',
    metaTitle: 'Claude Code Dashboard: Monitor & Manage All Sessions (2026)',
    metaDescription: 'Monitor every Claude Code session from one desktop dashboard: live agent status, Auto Kanban board, desktop notifications, diffs and searchable history.',
    intro: 'Use a Claude Code dashboard to decide which session to open next. In CodeAgentSwarm, start with the jobs waiting for a decision, then review completed changes. The same list can include Claude Code, Codex and other agents on macOS, Windows or Linux.',
    ctaText: 'Open two sessions in List view. Check which one needs your input and review the other session’s changes without switching projects.',
    ctaAgent: 'claude-code',
    highlightedWords: ['Claude Code Dashboard', 'Every Session'],
    publishedAt: '2026-07-13',
    updatedAt: '2026-12-29',
    alternateSlug: 'panel-de-control-claude-code',
    relatedSlug: 'ai-coding-agent-coordinator',
  },
  sections: [
    {
      id: 'the-status-problem',
      title: 'Which session should I open first?',
      content: [
        {
          type: 'table',
          headers: ['What you see', 'What to check before you act'],
          rows: [
            ['Waiting for input', 'Open the question. Verify the project and the proposed command or file before approving anything.'],
            ['Finished', 'Read the result, inspect the diff and check which tests actually ran. A finished turn can still contain a failing test.'],
            ['Working', 'Check the activity and the files in scope. Let it continue if another session is not editing the same files.'],
            ['No recent activity', 'Open the last message and check the running command or provider limit before starting a duplicate job.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'If you are choosing between <a href="https://code.claude.com/docs/en/desktop" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Anthropic’s desktop interface</a> and an independent workspace, see the <a href="/en/guides/claude-code-gui" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code GUI guide</a>.',
        },
      ],
    },
    {
      id: 'what-the-dashboard-shows',
      title: 'What the dashboard shows you',
      content: [
        {
          type: 'paragraph',
          text: 'The session view tells you where to look. Use the task card, conversation and file changes to decide what to do next.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Every terminal in one window, each with its own status',
          id: 'terminals-with-status',
        },
        {
          type: 'paragraph',
          text: 'Open List view when you have <a href="/en/guides/run-multiple-claude-code-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">several Claude Code sessions</a>. Compare the project, title, activity and status. If two rows have similar titles, confirm the working folder before sending instructions.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm in List mode with agents, statuses, current activities and project shortcuts',
          src: '/images/guides/workspace-list.webp',
          caption: 'CodeAgentSwarm List view: each session shows its agent, status and current activity. Sample tasks shown.',
          size: 'medium',
        },
        {
          type: 'heading',
          level: 3,
          text: 'A task board wired to your terminals',
          id: 'task-board',
        },
        {
          type: 'paragraph',
          text: 'Use a task card to record the owner, the files in scope and a check the reviewer can repeat. With the CodeAgentSwarm MCP connection, agents can update cards. Read about <a href="/en/guides/claude-code-task-management" class="text-neon-cyan hover:text-neon-purple transition-colors">assigning a task</a> and <a href="/en/guides/auto-kanban-ai-coding-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">queuing work with Auto Kanban</a>.',
        },
        {
          type: 'image',
          alt: 'Current Kanban board with Pending, Auto, In Progress, In Testing and Completed columns',
          src: '/images/guides/task-board-current.webp',
          caption: 'Sample tasks from three projects, with separate project colors and the Auto queue visible.',
          size: 'full',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Notifications when an agent finishes or gets stuck',
          id: 'notifications',
        },
        {
          type: 'paragraph',
          text: 'Configure <a href="/en/guides/codeagentswarm-notifications" class="text-neon-cyan hover:text-neon-purple transition-colors">notifications for completed tasks and requests for input</a>. Test them with one short task before relying on alerts during a longer run.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Searchable history of every conversation',
          id: 'searchable-history',
        },
        {
          type: 'paragraph',
          text: 'Search <a href="/en/guides/claude-code-history" class="text-neon-cyan hover:text-neon-purple transition-colors">saved conversations</a> for a filename or error message. Check the date, agent and project before continuing the conversation. Resume support depends on the provider and session.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'File changes at a glance',
          id: 'file-changes',
        },
        {
          type: 'paragraph',
          text: 'Compare the diff with the list of expected files. If two agents work in the same folder, the project changes can overlap. Check the branches before attributing an edit to one session.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'One-click project switching',
          id: 'project-switching',
        },
        {
          type: 'paragraph',
          text: 'Project shortcuts in the navbar open a new terminal already inside a given project, with the agent and launch settings you saved for it. Managing sessions across several repos stops meaning "navigate to the folder and retype the command" and becomes a single click per project.',
        },
      ],
    },
    {
      id: 'managing-a-real-session',
      title: 'Managing a real working session from the dashboard',
      content: [
        {
          type: 'paragraph',
          text: 'Suppose checkout sometimes charges shipping on an order that qualifies for free delivery. Here is how to follow the fix across three sessions.',
        },
        {
          type: 'list',
          items: [
            'Put the threshold in the task card. Delivery is free for orders of 5,000 cents or more.',
            'Give the first session the pricing function and the second the tests. Start both in separate worktrees from the same commit.',
            'Keep the third session read-only. Ask it to check the acceptance criteria and wait for both commit IDs.',
            'If the test session finishes first, inspect its result. A failure at exactly 5,000 on the old code proves the test caught the bug.',
            'If the fix session asks to edit the tests too, keep ownership with the test session.',
            'Review both changes, combine them on a review branch and run the tests there. Give the reviewer the combined commit ID.',
            'Close the task only after checking all three totals against the requirement.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Try the <a href="/en/guides/ai-cli-agent-swarm#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">three boundary tests locally</a> or use the <a href="/en/guides/ai-coding-agent-coordinator#review-handoff" class="text-neon-cyan hover:text-neon-purple transition-colors">coordinator review instructions</a> to reproduce the handoff.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'The dashboard is not Claude-only. Each terminal has an agent picker, so the same board and the same statuses work when some of your sessions run Codex, Antigravity CLI or opencode alongside Claude Code.',
        },
      ],
    },
    {
      id: 'dashboard-vs-plain-terminals',
      title: 'Dashboard vs juggling plain terminals',
      content: [
        {
          type: 'paragraph',
          text: 'Terminal titles, tmux and custom hooks can cover much of this workflow. Compare the time it takes to answer a concrete question. Which task is waiting for you, and what has it changed?',
        },
        {
          type: 'heading',
          level: 3,
          text: 'What tabs and tmux leave on you',
          id: 'tabs-tmux-gaps',
        },
        {
          type: 'list',
          items: [
            'What updates the title or status for each task?',
            'Which notification tells you a background task needs a reply?',
            'Where do you record the owner and acceptance criteria?',
            'How do you search earlier discussions across providers?',
            'Which branch and diff belong to the job you are reviewing?',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'What the dashboard takes over',
          id: 'dashboard-takes-over',
        },
        {
          type: 'list',
          items: [
            'Per-terminal status and dynamic titles answer "what is each one doing" at a glance.',
            'Notifications surface finished and blocked sessions the moment it happens.',
            'Link a card to a session and ask the agent to record a plan and result through MCP.',
            'Search saved history by project or agent and reopen supported conversations.',
            'File changes are visible per terminal and per project, as diffs.',
          ],
        },
        {
          type: 'paragraph',
          text: 'For one occasional session, your existing terminal or provider app may be enough. Consider CodeAgentSwarm when you want shared project tasks, history and session status across providers. Parallel agents can still edit the same files: use separate <a href="/en/guides/git-worktrees-for-ai-coding-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">Git worktrees when you need isolated working copies</a>, and review the results before merging.',
        },
      ],
    },
    {
      id: 'getting-started',
      title: 'Getting started with the dashboard',
      content: [
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm is free during the open beta, with every Pro feature included. It installs locally on macOS, Windows and Linux and runs the official Claude Code CLI in standard terminals using your existing Anthropic account. CodeAgentSwarm adds a dashboard and supervision layer; Anthropic still provides the model and sets your plan and usage limits.',
        },
        {
          type: 'paragraph',
          text: 'Enable notifications, open one project and test a small task that needs your answer. If you also want to reply away from your desk, <a href="/en/guides/claude-code-mobile-app" class="text-neon-cyan hover:text-neon-purple transition-colors">pair a phone with Mobile Connect</a>. Keep the computer running the Chat online.',
        },
        {
          type: 'paragraph',
          text: 'Add another session only when you can identify the project and check the result of the first one.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Is there an official Anthropic Claude Code dashboard?',
      answer: 'Yes. Anthropic provides Claude Code in its desktop app, including parallel sessions and visual diff review. CodeAgentSwarm is an independent workspace for supervising Claude Code alongside other coding agents, with shared project tasks, history and notifications.',
    },
    {
      question: 'Can I manage multiple Claude Code sessions from one dashboard?',
      answer: 'Yes, that is exactly what CodeAgentSwarm is for. All your sessions run as terminals in a single workspace, each with a dynamic title and a visible status. You assign tasks to terminals on the kanban board, get notified when a session finishes or needs input, and search the history of every conversation from one place.',
    },
    {
      question: 'Does the dashboard show Claude Code usage or token costs?',
      answer: 'CodeAgentSwarm can display provider quota and usage-window information where the selected account and integration expose it. That indicator is separate from a billing report: check the provider account for authoritative charges and plan limits.',
    },
    {
      question: 'Does the dashboard change how Claude Code works?',
      answer: 'No. Underneath, it is the same Claude Code CLI running in a real terminal, with the same model and your own Claude subscription. The dashboard adds visibility and control around it: statuses, tasks, notifications, history and diffs. You can go back to a bare terminal at any time, nothing gets locked in.',
    },
    {
      question: 'Can the same dashboard manage agents other than Claude Code?',
      answer: 'Yes. Each terminal in CodeAgentSwarm has an agent picker, so the same workspace can run Claude Code, Codex, Antigravity CLI and opencode side by side. The task board, statuses, notifications and history work the same regardless of which agent a terminal runs.',
    },
    {
      question: 'How does the dashboard tell me a session needs my input?',
      answer: 'Two ways. The terminal itself shows a waiting status, so a glance at the workspace reveals which session is blocked. And a native desktop notification fires when a session stops to ask you something or finishes its task, so you find out even when you are focused on another terminal or another app.',
    },
  ],
}

export default guide
