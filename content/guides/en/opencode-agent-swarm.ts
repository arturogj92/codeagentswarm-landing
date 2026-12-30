import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'opencode-agent-swarm',
    locale: 'en',
    title: 'How to run an OpenCode agent swarm with a reviewer',
    metaTitle: 'OpenCode agent swarm | Subagents and parallel sessions',
    metaDescription: 'Set up an OpenCode 2 reviewer with a Markdown file, verify its permissions and decide when two tasks need independent sessions and Git worktrees.',
    intro: `For a second opinion on a change, give the main OpenCode agent a <a href="#add-reviewer" class="text-neon-cyan hover:text-neon-purple transition-colors">reviewer subagent</a>. It can check the calculation while the main agent reads the tests. For two agents that both need to edit code, use <a href="/en/guides/run-multiple-opencode-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">separate sessions and worktrees</a>.

Here is how to divide a checkout bug between a developer and a reviewer, then check whether the review caught anything.`,
    ctaText: 'Use CodeAgentSwarm when you want to follow separate OpenCode, Codex or Claude Code sessions yourself. Check the diff and the task board before deciding which change to keep.',
    ctaAgent: 'opencode',
    highlightedWords: ['OpenCode', 'agent swarm'],
    publishedAt: '2026-07-05',
    updatedAt: '2026-12-30',
    alternateSlug: 'enjambre-de-agentes-opencode',
    relatedSlug: 'run-multiple-opencode-sessions',
  },
  sections: [
    {
      id: 'short-answer',
      title: 'What does “OpenCode swarm” mean here?',
      content: [
        {
          type: 'paragraph',
          text: 'An <a href="/en/guides/ai-cli-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">agent swarm</a> is a way of organizing work. In this example you can use the <a href="https://opencode.ai/docs/agents/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">agent roles built into OpenCode 2</a> without installing a swarm plugin. Choose who should receive the results first.',
        },
        {
          type: 'table',
          headers: ['Who reviews the result?', 'How to split the work'],
          rows: [
            [
              'The primary OpenCode agent',
              'Delegate a specific question to a subagent. It runs in a child session and reports back to the parent.',
            ],
            ['You, in two OpenCode sessions', 'Give each session a task and a folder. You compare the changes and decide what to merge.'],
            ['You, across several coding tools', 'Use a shared workspace to follow the tasks. Give each editor a separate checkout.'],
          ],
        },
      ],
    },
    {
      id: 'add-reviewer',
      title: 'Add a reviewer to OpenCode 2',
      content: [
        {
          type: 'paragraph',
          text: 'Suppose a customer sees a different discount in their cart and on the receipt. Ask a reviewer to trace when the total gets rounded. Keep code changes with the main agent until you know which calculation is wrong.',
        },
        {
          type: 'paragraph',
          text: 'Create <code>.opencode/agents/discount-review.md</code> at the repository root. The file name gives this agent its name. The two permission rules deny editing files and running shell commands through the corresponding OpenCode tools.',
        },
        {
          type: 'code',
          language: 'markdown',
          code: `---
description: Check the order of discounts and rounding in a checkout
mode: subagent
permissions:
  - { action: edit, resource: "*", effect: deny }
  - { action: shell, resource: "*", effect: deny }
---

Trace the total from the cart to the receipt. Report each rounding
step with the file, the function and one input that exposes the issue.`,
        },
        { type: 'heading', level: 3, id: 'check-reviewer', text: 'Verify the role before using it' },
        {
          type: 'code',
          language: 'bash',
          code: `opencode --version
opencode debug agents`,
        },
        {
          type: 'paragraph',
          text: 'Look for <code>discount-review</code> with mode <code>subagent</code>. Check that the rules for <code>edit</code> and <code>shell</code> both say <code>deny</code>. Also check the parent’s permission to start this subagent. If you have enabled other tools or integrations, review their permissions separately.',
        },
        {
          type: 'paragraph',
          text: 'We loaded this file with <code>opencode --standalone debug agents</code> in an isolated Windows project using OpenCode 2.7.0. The output listed <code>discount-review</code> as a subagent. Its last matching rules for editing and running commands both denied access, even with a project rule allowing a specific Git status check. This verifies the loaded configuration. Review <a href="/en/guides/opencode-yolo-mode" class="text-neon-cyan hover:text-neon-purple transition-colors">how rule order works</a> if you see different results.',
        },
      ],
    },
    {
      id: 'delegate',
      title: 'Give the reviewer a question it can answer',
      content: [
        {
          type: 'paragraph',
          text: 'Subagents start with fresh context. Include the observed discrepancy, the part of the project to inspect and the evidence you expect. Try this in the main OpenCode session.',
        },
        {
          type: 'code',
          language: 'text',
          code: `Ask discount-review to trace rounding from the cart to the receipt.
While it works, find the tests for discounts in the checkout.
Wait for the report. Compare its example with the expected total.
Show me the smallest failing test before changing the calculation.`,
        },
        {
          type: 'paragraph',
          text: 'A useful report names the functions, gives an input and shows two different totals. For example, with three items at $0.05 each and a 10% discount, rounding each half-cent up gives a $0.03 discount. Rounding the combined $0.015 once gives $0.02. Ask which rule the store actually promises customers before choosing a fix.',
        },
      ],
    },
    {
      id: 'method-terminal-windows',
      title: 'When two agents need to edit files',
      content: [
        {
          type: 'paragraph',
          text: 'Give one session the calculation and another the regression test. Start them from the same commit using <a href="/en/guides/run-multiple-opencode-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">two Git worktrees</a>. Each task has a separate working directory and branch. A prompt asking an agent to stay in its folder is a useful instruction, but you still need to review the resulting diff.',
        },
      ],
    },
    {
      id: 'method-tmux',
      title: 'Who coordinates two terminal windows?',
      content: [
        {
          type: 'paragraph',
          text: 'Two tabs or tmux windows let you keep both sessions open. You pass the failing input from the test writer to the developer. If one session needs a decision, leave a short note with the file, the expected result and the person responsible for the next step.',
        },
      ],
    },
    {
      id: 'method-codeagentswarm',
      title: 'Track the work across OpenCode and other agents',
      content: [
        {
          type: 'paragraph',
          text: 'In <a href="/en" class="text-neon-cyan hover:text-neon-purple transition-colors">CodeAgentSwarm</a>, open one project per worktree. Use OpenCode in both, or let another CLI review one change. The <a href="/en/guides/pi-vs-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">Pi and OpenCode comparison</a> covers how those two agents handle models and permissions.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm in List mode with agents, statuses, current activities and project shortcuts',
          src: '/images/guides/workspace-list.webp',
          caption: 'The List view shows each session’s project, agent and status. These tasks are examples.',
        },
        { type: 'heading', level: 3, id: 'task-board', text: 'Record the decision on the task board' },
        {
          type: 'paragraph',
          text: 'For the checkout example, record the rounding rule and the test input on the task. Before you approve an edit, check which project requested it. If you want one agent to distribute work across sessions, see <a href="/en/guides/ai-coding-agent-coordinator" class="text-neon-cyan hover:text-neon-purple transition-colors">how a coordinator works</a>.',
        },
        { type: 'heading', level: 3, id: 'conversation-history', text: 'Keep the evidence with the result' },
        {
          type: 'paragraph',
          text: 'Keep the failing command, the passing result and the parent session ID. In our 2.7.0 test the child session was absent from the native list even when we raised the result limit. Open the parent to find its report. <a href="/en/guides/opencode-conversation-history#archived-or-child" class="text-neon-cyan hover:text-neon-purple transition-colors">See what the list returned</a>.',
        },
      ],
    },
    {
      id: 'comparison',
      title: 'Is another agent worth the cost?',
      content: [
        {
          type: 'paragraph',
          text: 'For one small change with a clear test, a single session is often enough. Add a reviewer when you can name a question it can answer independently. If both agents need the same design decision before writing any code, make that decision first.',
        },
        { type: 'heading', level: 3, id: 'compare-cost', text: 'Check the cost of the review' },
        {
          type: 'paragraph',
          text: 'Check which model the reviewer uses. A hosted model can draw from your subscription or charge for the tokens in the review. A local model uses your own hardware. For the discount example, give the reviewer the failing case and the calculation instead of the full conversation. See <a href="/en/guides/opencode-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">how OpenCode usage is billed</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does OpenCode support multiple agents without a plugin?',
      answer: 'Yes. OpenCode 2 supports primary agents and subagents. A parent can delegate to an allowed subagent and receive its report. Independent sessions are also available.',
    },
    {
      question: 'Do OpenCode subagents share their parent’s conversation?',
      answer: 'A subagent starts in a child session with its own context. Include the background, constraints and expected result in the delegated task.',
    },
    {
      question: 'Does each agent get its own copy of the code?',
      answer: 'A separate conversation alone does not give you a separate checkout. For independent edits, create a working directory per task and verify the resulting changes before merging.',
    },
  ],
}

export default guide
