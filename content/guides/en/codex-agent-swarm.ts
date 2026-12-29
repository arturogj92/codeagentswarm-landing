import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'codex-agent-swarm',
    locale: 'en',
    title: 'Codex agent swarm with subagents or separate sessions',
    metaTitle: 'Codex Agent Swarm With Subagents or Parallel Sessions',
    metaDescription: 'Try a two-agent Codex review. Give each subagent a different question, isolate parallel edits in Git and verify the combined change with three tests.',
    intro: 'Use Codex subagents for a review that needs one final answer. For two independent changes, give each session a separate worktree and decide who will integrate the commits. Try both approaches on the same shipping bug with the <a href="/en/guides/ai-cli-agent-swarm#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">runnable Git and Node example</a>.',
    ctaText: 'Put the test writer and the implementation side by side in CodeAgentSwarm. Check the worktree and the diff before approving the next step.',
    ctaAgent: 'codex',
    highlightedWords: ['Codex agent swarm', 'subagents'],
    publishedAt: '2026-06-07',
    updatedAt: '2026-12-29',
    relatedSlug: 'codex-gui',
    alternateSlug: 'enjambre-de-agentes-codex',
  },
  sections: [
    {
      id: 'short-answer',
      title: 'Who should collect the results?',
      content: [
        {
          type: 'table',
          headers: ['Goal', 'How to split the work', 'Verification'],
          rows: [
            ['One review', 'A Codex thread with two subagents', 'One report with evidence for each finding'],
            ['Two commits', 'Two independent sessions and worktrees', 'Test each branch and then the merged result'],
            ['A cross-provider review', 'A Codex implementer and a Claude Code reviewer', 'Compare the same commit in both sessions'],
          ],
        },
        {
          type: 'paragraph',
          text: 'In a Codex CLI session, request subagents explicitly. Follow the threads with <code>/subagents</code>. The parent collects their findings. <a href="https://learn.chatgpt.com/docs/agent-configuration/subagents" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenAI’s guide to subagents</a> explains which surfaces support this. If each agent needs a separate conversation you can resume later, <a href="/en/guides/run-multiple-codex-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">open separate Codex sessions</a>.',
        },
      ],
    },
    {
      id: 'review-prompt',
      title: 'A two-agent review prompt you can verify',
      content: [
        {
          type: 'paragraph',
          text: 'Start at the baseline commit in <code>shipping-lab</code>, before either fix or tests have landed. Keep the review read-only. The rule is free shipping on orders of 5,000 cents or more.',
        },
        {
          type: 'code',
          language: 'text',
          code: `Use two subagents in parallel. Do not edit files or run commands.
A. Inspect shipping.cjs. Report the fee at 4999, 5000 and 5001 cents.
B. Derive the expected fees from this rule alone.
   Below 5000 cents, shipping costs 490. At or above 5000 it is free.
Wait for both reports. Return only mismatches and the smallest test
that would reproduce each one. Distinguish predictions from test runs.`,
        },
        {
          type: 'paragraph',
          text: 'There is exactly one mismatch. At <code>5000</code> the original implementation still charges <code>490</code>. The rule calls for <code>0</code>. An answer about every order above the threshold is too broad. Ask for the exact comparison in the code.',
        },
      ],
    },
    {
      id: 'method-terminal-windows',
      title: 'Give each writer a separate worktree',
      content: [
        {
          type: 'paragraph',
          text: 'Follow the <a href="/en/guides/ai-cli-agent-swarm#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">runnable Git and Node example</a> through the two worktree commands. Then run one of these commands per terminal from the original <code>shipping-lab</code> directory. The folders already exist.',
        },
        {
          type: 'code',
          language: 'shell',
          code: 'codex -C ../shipping-fix',
        },
        {
          type: 'code',
          language: 'shell',
          code: 'codex -C ../shipping-tests',
        },
        {
          type: 'heading',
          level: 3,
          id: 'terminal-windows-pros',
          text: 'Separate the evidence from the fix',
        },
        {
          type: 'list',
          items: [
            'Keep the first session in <code>shipping.cjs</code>. Ask for a one-line change that preserves the fee below the boundary.',
            'Give the other session only <code>shipping.test.cjs</code>. Ask it to run the three boundary cases against the original code and show the failing assertion.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          id: 'terminal-windows-cons',
          text: 'Check what each agent actually changed',
        },
        {
          type: 'code',
          language: 'shell',
          code: `git -C ../shipping-fix status --short
git -C ../shipping-tests status --short`,
        },
        {
          type: 'paragraph',
          text: 'Before committing, you should see the implementation in one directory and a new test in the other. If both sessions changed the implementation, stop and inspect both diffs. Separate worktrees protect files during editing. You can still have a merge conflict.',
        },
      ],
    },
    {
      id: 'method-tmux',
      title: 'Check two terminal sessions before merging',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'tmux-pros',
          text: 'Confirm the working folders in tmux',
        },
        {
          type: 'paragraph',
          text: 'If you already use tmux, run this from a shell in the same tmux window. Check that the panes reference different folders.',
        },
        {
          type: 'code',
          language: 'shell',
          code: 'tmux list-panes -F \'#{pane_index} #{pane_current_path}\'',
        },
        {
          type: 'heading',
          level: 3,
          id: 'tmux-cons',
          text: 'Verify the combined result',
        },
        {
          type: 'paragraph',
          text: 'A test run in the fix branch alone cannot include the new test file. Follow the <a href="/en/guides/ai-cli-agent-swarm#verify-both-branches" class="text-neon-cyan hover:text-neon-purple transition-colors">integration steps</a> to commit and merge the tests first. Run the command below after each merge in <code>shipping-lab</code>.',
        },
        {
          type: 'code',
          language: 'shell',
          code: 'node --test shipping.test.cjs',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'After merging only the tests, two pass and the 5000 case fails. After merging the implementation, all three pass. If you see three green tests before the fix, check which commit was tested.',
        },
      ],
    },
    {
      id: 'method-codeagentswarm',
      title: 'Review the handoff in CodeAgentSwarm',
      content: [
        {
          type: 'paragraph',
          text: 'Open each worktree as its own project. Use Codex for both or give the review to Claude Code. The <a href="/en/guides/codex-gui" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex GUI walkthrough</a> shows how to compare a named commit.',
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
          text: 'Track the work by responsibility',
        },
        {
          type: 'list',
          items: [
            '<span id="dynamic-titles" class="scroll-mt-24">Title each session by its task.</span> “Shipping rule” and “Boundary tests” are easier to distinguish than two identical project names.',
            '<span id="desktop-notifications" class="scroll-mt-24">Open the session that needs input.</span> An approval request from the test writer to edit the implementation deserves a closer look.',
            '<span id="conversation-history" class="scroll-mt-24">Find the original requirement.</span> Search saved conversations for “5000” and check whether the boundary was inclusive.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          id: 'task-board',
          text: 'Make integration a separate task',
        },
        {
          type: 'paragraph',
          text: 'Give one person or one <a href="/en/guides/ai-coding-agent-coordinator" class="text-neon-cyan hover:text-neon-purple transition-colors">coordinator</a> responsibility for checking both commits. Keep a review task waiting for the two results.',
        },
        {
          type: 'paragraph',
          text: '<span id="turbo-mode" class="scroll-mt-24">Check permissions before starting.</span> Keep approval prompts for writes outside the assigned scope. <a href="/en/guides/codex-yolo-mode#auto-review" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex auto review</a> has different behavior from bypassing the sandbox.',
        },
        {
          type: 'paragraph',
          text: '<span id="file-diffs" class="scroll-mt-24">Review the final diff.</span> Check that no one added a second fee rule or removed a failing assertion to get green tests.',
        },
      ],
    },
    {
      id: 'comparison',
      title: 'When is a second agent worth it?',
      content: [
        {
          type: 'table',
          headers: ['Decision', 'What to check'],
          rows: [
            ['<span id="compare-cost" class="scroll-mt-24">Usage</span>', 'Two agents on one plan can draw from the same allowance. Check the <a href="/en/guides/codex-plans-and-pricing#quota-calculator" class="text-neon-cyan hover:text-neon-purple transition-colors">weekly budget</a> before a long run.'],
            ['<span id="compare-setup" class="scroll-mt-24">Setup</span>', 'Use one thread for a narrow edit. Split off a review with an independent question.'],
            ['<span id="compare-notifications" class="scroll-mt-24">Alerts</span>', 'Codex has <a href="https://learn.chatgpt.com/docs/config-file/config-advanced" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">terminal notifications</a>. Check which session each alert refers to.'],
            ['<span id="compare-history" class="scroll-mt-24">History</span>', 'Use <code>codex resume</code> for a saved thread. Keep the commit ID with the report.'],
            ['<span id="compare-supervision" class="scroll-mt-24">Review</span>', 'If both agents need to edit the same function, give it one owner.'],
            ['<span id="compare-learning" class="scroll-mt-24">Time</span>', 'Compare time to a verified result, including setup and integration.'],
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does Codex CLI support subagents?',
      answer: 'Yes. Ask an interactive session to delegate independent questions. Inspect them with /subagents. The parent thread collects the results.',
    },
    {
      question: 'Does each Codex subagent get an isolated copy of the repository?',
      answer: 'Do not infer file isolation from a new thread. Check the working directory. When changes must remain independent, use separate Git worktrees and review the combined diff.',
    },
    {
      question: 'Can a swarm use Codex and Claude Code together?',
      answer: 'Yes. Run them in independent sessions with their own accounts. Assign the implementation to one and give the other the exact commit ID to review.',
    },
    {
      question: 'How do I know if two agents helped?',
      answer: 'Compare one task with the same acceptance tests. Include the time to review both outputs and resolve conflicts, plus the total quota used.',
    },
  ],
}

export default guide
