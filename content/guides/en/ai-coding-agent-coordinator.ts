import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'ai-coding-agent-coordinator',
    locale: 'en',
    title: 'How to coordinate Claude Code, Codex and other coding agents',
    metaTitle: 'AI coding agent coordinator for Claude Code and Codex',
    metaDescription: 'Give Claude Code a fix and Codex a review in one Chat. Choose a project or global coordinator, check worker results and set optional automatic reviews.',
    intro: `Ask a project coordinator to give Claude Code a bug and Codex a review of the exact commit that fixes it. You can read both sessions separately and get the results in one Chat.

Use a global coordinator when a change spans several projects, such as a checkout page and the API that calculates its shipping fee.`,
    highlightedWords: ['Claude Code', 'Codex'],
    publishedAt: '2026-09-27',
    updatedAt: '2026-12-29',
    ctaText: 'Choose New agent, select your project and turn on Coordinator. Start with one change and ask a second provider to review the resulting commit.',
    ctaAgent: 'multi',
    alternateSlug: 'coordinador-agentes-ia',
    relatedSlug: 'ai-cli-agent-swarm',
  },
  sections: [
    {
      id: 'what-a-coordinator-is',
      title: 'What an AI coding agent coordinator is',
      content: [
        {
          type: 'paragraph',
          text: 'A coordinator is a Chat in CodeAgentSwarm. You can ask it to open sessions, give each worker its own assignment and collect their results. Specify a provider when you want a particular agent to handle one part of the task.',
        },
        {
          type: 'demo',
          demo: 'coordinators',
          caption: 'A coordinator plans the work, opens worker sessions in the background and reports back in the same Chat.',
        },
        {
          type: 'paragraph',
          text: 'It is not a black box. Every worker is a real session you can open, read and talk to. Messages the coordinator sends to a worker are marked in that worker\'s Chat with a Coordinator strip and the kind of message, such as Assignment, Follow-up or Correction. You always know which instructions came from you and which came from the coordinator.',
        },
        {
          type: 'paragraph',
          text: `If you have never run agents in parallel, start with the <a href="/en/guides/claude-code-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code agent swarm guide</a>. A coordinator is the next step: the same swarm, with one agent in charge of the handoffs.`,
        },
      ],
    },
    {
      id: 'project-vs-global-coordinator',
      title: 'Project coordinator vs global coordinator',
      content: [
        {
          type: 'paragraph',
          text: 'There are two kinds, and you can run both at the same time.',
        },
        {
          type: 'table',
          headers: ['', 'Project coordinator', 'Global coordinator'],
          rows: [
            ['Scope', 'One project, including its worktrees', 'All your local projects, from one Chat'],
            ['Sees', 'The open Chats of that project', 'Every configured project, new ones included automatically'],
            ['Delegates to', 'Worker sessions', 'Project coordinators or worker sessions directly'],
            ['How many', 'One per project', 'One'],
            ['Good for', 'A feature, a batch of bugs, a refactor in one repo', 'Work that spans several repos: web, API and mobile'],
          ],
        },
        {
          type: 'paragraph',
          text: 'If a coordinator for that scope already exists, the app offers "Open coordinator" and takes you back to the same conversation instead of creating a second one. Coordinators are pinned ahead of the other sessions in Grid, Tabs and List. In Tabs and List they get a coloured border, and List has its own Coordinators group.',
        },
      ],
    },
    {
      id: 'start-a-coordinator',
      title: 'How to start a coordinator',
      content: [
        {
          type: 'list',
          items: [
            'Turn on Session communication in Settings › Privacy. Coordinators need it, and it applies to new sessions only.',
            'Click New agent.',
            'For a global coordinator, choose "Global coordinator" above the project search. For a project coordinator, choose the project and enable "Coordinator" in the launch options.',
            'Pick the agent the coordinator runs on and click "Start coordinator".',
            'Choose the model inside the Chat, like any other Chat session.',
            'Describe the outcome, the files each agent can change and the point where they should stop for review.',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'You can also start a coordinator from the mobile app: New session › Coordinator, then Project or Global and the agent. It runs on your desktop.',
        },
      ],
    },
    {
      id: 'what-the-coordinator-does',
      title: 'What the coordinator does with your goal',
      content: [
        {
          type: 'heading',
          level: 3,
          text: 'It identifies dependencies',
          id: 'splits-the-work',
        },
        {
          type: 'paragraph',
          text: 'An API change and a translation can often proceed independently. A review of the new API must wait until the reviewer can see the change. Ask the coordinator to name the branch or commit it will pass on.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'It opens workers in the background, with the right agent and model',
          id: 'opens-workers',
        },
        {
          type: 'paragraph',
          text: 'For each piece, the coordinator opens a worker session with the agent and model that fit the job. It can be a different LLM from the coordinator itself. Workers open in the background: your current conversation, tab and keyboard focus stay where they are. Click a worker whenever you want to watch it or step in.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Sessions talk to each other',
          id: 'sessions-talk',
        },
        {
          type: 'paragraph',
          text: 'Sessions with Session communication can ask another session a focused question and get the answer back, shown as a request card in the Chat. The frontend worker can ask the API worker what an endpoint returns, instead of guessing or waiting for you.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'It reports back in the same Chat',
          id: 'reports-back',
        },
        {
          type: 'paragraph',
          text: 'When a worker the coordinator opened finishes a turn or needs your answer, the coordinator can get a notice in Chat. Open <strong>Coordinator settings</strong> beside the title to check the assignment, the worker and its evidence. A finished turn can still contain a question or a failing test.',
        },
        {
          type: 'paragraph',
          text: 'You can ask for an update at any time. To check several sessions yourself, use the <a href="/en/guides/claude-code-dashboard" class="text-neon-cyan hover:text-neon-purple transition-colors">dashboard</a>.',
        },
      ],
    },
    {
      id: 'review-handoff',
      title: 'Have Codex review a specific Claude Code change',
      content: [
        {
          type: 'paragraph',
          text: 'You can <a href="/en/guides/ai-cli-agent-swarm#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">reproduce the failure in the shipping example</a>. Stop after the baseline commit. Give the coordinator this instruction in the project that contains <code>shipping.cjs</code>.',
        },
        {
          type: 'code',
          language: 'text',
          code: `Ask Claude Code to fix shipping.cjs on a new branch. Shipping costs 490 cents below 5000 and zero from 5000 upward. Commit only this file locally.

Once you have the commit ID, give Codex that ID for a read-only review. Ask it to check 4999, 5000 and 5001 cents against that version. If it cannot see the commit, stop and tell me.

Return the commit ID, the three results and any unresolved issues. Leave the merge and push to me.`,
        },
        {
          type: 'paragraph',
          text: 'The expected fees are 490, 0 and 0 cents. If the second fee is 490, compare the commit in the review with the one Claude Code reported. A clean working folder on another branch can still contain the original bug.',
        },
      ],
    },
    {
      id: 'automatic-reviews',
      title: 'When does Auto-supervise help?',
      content: [
        {
          type: 'paragraph',
          text: 'A completion notice is usually enough for a short patch. For a test run that may stall, open <strong>Auto-supervise</strong> above the desktop coordinator composer. Choose a review interval and a duration. For example, check every 10 minutes for one hour. You can also choose whether finished workers trigger an earlier check.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'Periodic checks start turned off. They can use provider quota. The mobile app follows the desktop setting. Check the reported results before you merge.',
        },
      ],
    },
    {
      id: 'example-prompts',
      title: 'Example prompts that show what it can do',
      content: [
        {
          type: 'paragraph',
          text: 'Give the coordinator a stopping point you can verify. Here are four examples for different projects.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Ship a pricing page across web, API and mobile',
          id: 'prompt-pricing-page',
        },
        {
          type: 'code',
          language: 'text',
          code: 'We are launching a yearly plan. Add it to the pricing page in the web project, add the price and the checkout option in the API, and show it on the mobile upgrade screen. Use Claude for the API, Codex for the web page, and a cheaper model for the mobile copy. Tell me when all three are ready to review.',
        },
        {
          type: 'paragraph',
          text: 'This is a job for the global coordinator, because it touches three projects.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'When two workers edit the same repository, check their working folders before they begin. Use <a href="/en/guides/git-worktrees-for-ai-coding-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">separate Git worktrees</a> for independent changes.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Fix a batch of bugs',
          id: 'prompt-bug-batch',
        },
        {
          type: 'code',
          language: 'text',
          code: 'Here are six bug reports from this week. Group the ones that share a cause, fix each group in its own session with a regression test, and give me one summary with what changed and what you could not reproduce.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Prepare a release',
          id: 'prompt-release',
        },
        {
          type: 'code',
          language: 'text',
          code: 'Prepare version 3.2. One worker runs the test suite and fixes what fails, another updates the changelog from the commits since 3.1, another checks the docs for screens that changed. Do not push anything. I will review and publish.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Compare two approaches before choosing one',
          id: 'prompt-compare',
        },
        {
          type: 'code',
          language: 'text',
          code: 'We need to replace our date library. Have one worker try the migration with library A and another with library B, and give me a comparison: size of the diff, failing tests and anything that looked risky.',
        },
      ],
    },
    {
      id: 'coordinator-vs-auto-kanban-vs-sessions',
      title: 'Coordinator, Auto Kanban or plain parallel sessions?',
      content: [
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm gives you three ways to run work in parallel. They solve different problems.',
        },
        {
          type: 'table',
          headers: ['Use', 'When'],
          rows: [
            ['Coordinator', 'One goal that has to be split, with parts that depend on each other, different agents per part, and a single place to ask how it is going.'],
            ['Auto Kanban', 'A list of independent tasks you already know. You queue them with the settings for each and they start on their own.'],
            ['Parallel sessions', 'A few jobs you want to drive yourself, prompt by prompt.'],
          ],
        },
        {
          type: 'paragraph',
          text: `The <a href="/en/guides/auto-kanban-ai-coding-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">Auto Kanban guide</a> covers the queue in detail, and <a href="/en/guides/run-multiple-claude-code-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">running multiple Claude Code sessions</a> covers the manual way. They mix well: a coordinator for the feature, the Auto lane for the backlog of small fixes.`,
        },
      ],
    },
    {
      id: 'limits-and-safety',
      title: 'Limits and safety: what needs your confirmation',
      content: [
        {
          type: 'paragraph',
          text: 'A coordinator can do a lot, so it helps to know where the lines are:',
        },
        {
          type: 'list',
          items: [
            'Closing a worker that is still working, has queued messages or is waiting for an approval needs your confirmation in the desktop app. A coordinator can only close workers it opened.',
            'The coordinator\'s own Chat keeps its normal file, command and approval permissions. Being a coordinator does not grant extra ones.',
            'You can turn on periodic reviews with Auto-supervise in the desktop Chat. They can consume model quota.',
            'If you redirect a worker mid-task, check the worker Chat to see when the correction arrives. Some agents apply it on the next turn.',
            'Closing the coordinator Chat ends its role. Running workers are not interrupted, and the conversation stays in History.',
            'For a worker on another computer, first check which project and computer the coordinator selected.',
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          content: `Every worker uses the quota of its own provider. A plan with five workers can spend a lot in one afternoon. A <a href="/en/guides/claude-code-weekly-limit-daily-budget" class="text-neon-cyan hover:text-neon-purple transition-colors">daily budget per provider</a> keeps that under control.`,
        },
      ],
    },
  ],
  faq: [
    {
      question: 'What is an AI coding agent coordinator?',
      answer: 'It is an agent whose job is to plan and delegate. In CodeAgentSwarm, a coordinator is a Chat that takes your goal, splits it, opens worker sessions with the agent and model that fit each part, and reports back in the same conversation.',
    },
    {
      question: 'What is the difference between a project and a global coordinator?',
      answer: 'A project coordinator works inside one project and its worktrees. A global coordinator covers all your local projects from one Chat and can direct project coordinators or workers directly. You can have one global coordinator and one per project.',
    },
    {
      question: 'Can the workers use different agents and models?',
      answer: 'Yes. The coordinator picks the agent and model for each worker, so a Claude coordinator can open Codex, Kimi or Grok workers, each with its own model.',
    },
    {
      question: 'Does the coordinator check on workers automatically?',
      answer: 'A coordinator can receive a notice when a worker it opened finishes a turn or needs your input. Periodic reviews are optional. Open Auto-supervise in the desktop coordinator Chat to set their frequency and duration.',
    },
    {
      question: 'Can a coordinator close my sessions?',
      answer: 'Only the workers it opened. If one of them is still working, has queued messages or is waiting for an approval, the desktop app asks you to confirm first.',
    },
    {
      question: 'What do I need to turn on first?',
      answer: 'Session communication, in Settings › Privacy. It applies to new sessions, so turn it on before you start the coordinator.',
    },
  ],
}

export default guide
