import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'antigravity-agent-swarm',
    locale: 'en',
    title: 'How to use an Antigravity agent swarm with /swarm',
    metaTitle: 'Antigravity agent swarm | /swarm, board and shared files',
    metaDescription: 'Give Antigravity workers separate tasks, inspect /swarm board, check pending approvals and verify the combined change. Compare Agent View and mixed CLI sessions.',
    intro: 'In an Antigravity CLI conversation, select <code>/swarm</code> and describe a task that can be divided. Your conversation coordinates the workers. Use <code>/swarm board</code> to see their assignments and <code>/agents</code> to open a worker. Workers share the project by default, so check who owns each file before edits begin.',
    ctaText: 'When one part belongs to Codex or Claude Code, use CodeAgentSwarm to compare project paths, replies and changes across the separate sessions.',
    ctaAgent: 'antigravity',
    highlightedWords: ['Antigravity', 'agent swarm', '/swarm'],
    publishedAt: '2026-08-05',
    updatedAt: '2026-12-30',
    alternateSlug: 'enjambre-de-agentes-antigravity',
    relatedSlug: 'run-multiple-antigravity-cli-sessions',
  },
  sections: [
    {
      id: 'why-parallel',
      title: 'When to use /swarm, Agent View or separate sessions',
      content: [
        {
          type: 'table',
          headers: ['Goal', 'Start here', 'What to verify'],
          rows: [
            ['Delegate parts of one task', '<code>/swarm</code>', 'Assignments, file ownership and the verifier’s result'],
            ['Monitor independent agy chats', '<code>agy agentview</code>', '<a href="/en/guides/run-multiple-antigravity-cli-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">CLI version and server attachment</a>'],
            ['Run Antigravity with another CLI', 'Separate terminals or a <a href="/en/guides/ai-coding-agent-coordinator" class="text-neon-cyan hover:text-neon-purple transition-colors">CodeAgentSwarm coordinator</a>', 'Agent, repository and worktree for each task'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Check the slash menu inside the conversation. These steps follow <a href="https://antigravity.google/docs/swarm/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Google’s Swarm documentation</a>. If the command is missing, check your CLI version and use independent sessions until it is available. The list from <code>agy --help</code> describes shell options, while <code>/swarm</code> belongs in the conversation.',
        },
      ],
    },
    {
      id: 'isolation',
      title: 'An example with two files and a verifier',
      content: [
        {
          type: 'paragraph',
          text: 'Start in a disposable copy with the initial <code>shipping.cjs</code> from the <a href="/en/guides/ai-cli-agent-swarm#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">shipping exercise</a>. The original code charges a fee when the order reaches exactly 5,000 cents. Give the coordinator this request inside Antigravity.',
        },
        {
          type: 'code',
          language: 'text',
          code: '/swarm Shipping costs 490 cents below 5000 cents and is free from 5000 inclusive. Assign shipping.test.cjs to one worker and shipping.cjs to another. First show the failing case on the original code. Then apply the fix. Have a verifier run the tests on both changes together and report the changed files. Do not commit or publish.',
        },
        {
          type: 'paragraph',
          text: 'The order matters. If both workers edit the same checkout at once, the fix can arrive before the test captures the failure. Ask the coordinator to wait for the test result or request separate working copies. Check the actual paths using the <a href="/en/guides/git-worktrees-for-ai-coding-agents#local-isolation-check" class="text-neon-cyan hover:text-neon-purple transition-colors">Git isolation check</a>.',
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'If a worker has a separate working copy, preserve its reviewed changes before removing it. Google documents that removing a worker deletes that copy.',
        },
      ],
    },
    {
      id: 'autonomy',
      title: 'How to read /swarm board and handle approvals',
      content: [
        {
          type: 'paragraph',
          text: 'Enter this command in the coordinating conversation.',
        },
        {
          type: 'code',
          language: 'text',
          code: '/swarm board',
        },
        {
          type: 'list',
          items: [
            'Read the assignment for each worker. Confirm that only the test author can edit the assertions.',
            'Check the last board message. A waiting worker may need a mention from a teammate. Check the footer for pending tool requests before assuming the worker is stuck.',
            'Return to the prompt and use <code>/agents</code> to check a worker’s conversation. Read the command and working folder before approving. See the <a href="/en/guides/antigravity-yolo-mode" class="text-neon-cyan hover:text-neon-purple transition-colors">permission modes</a>.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Keep keys, customer records and private logs out of the board. The participating workers can read its posts.',
        },
      ],
    },
    {
      id: 'quota',
      title: 'What to do when a worker hits its usage limit',
      content: [
        {
          type: 'paragraph',
          text: 'Check <code>/usage</code> before starting. According to Google, a member paused by a quota limit needs a new message or another trigger to resume after a reset. Ask the coordinator which task stopped and check its last change before repeating it.',
        },
        {
          type: 'paragraph',
          text: 'Each active worker has its own workload. Two file searches and a full test investigation can have very different costs. Check <a href="/en/guides/antigravity-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">the limits for your account</a> and split work only when there are clearly independent pieces.',
        },
      ],
    },
    {
      id: 'visibility',
      title: 'Verify both changes in one checkout',
      content: [
        {
          type: 'paragraph',
          text: 'Review the proposed files, including untracked tests, in the trusted example. Run the following in the directory containing both files.',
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
          headers: ['Input in cents', 'Before', 'Expected after the fix'],
          rows: [
            ['4999', '490', '490'],
            ['5000', '490', '0'],
            ['5001', '0', '0'],
          ],
        },
        {
          type: 'paragraph',
          text: 'These values are the acceptance test for the example. If your team uses different CLIs, keep one result per agent and verify the final checkout yourself. In CodeAgentSwarm 2.6.0 you can find an <a href="/en/guides/antigravity-cli-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity conversation by title</a> and check the corresponding Codex message.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does Antigravity have a native swarm command?',
      answer: 'Yes. In supported conversations, /swarm starts a coordinated task. Use /swarm board to follow the work and /agents to open a worker.',
    },
    {
      question: 'Does each worker get a separate folder?',
      answer: 'Workers share the workspace by default. Ask for separate working copies when edits can conflict, then verify the paths before work begins.',
    },
    {
      question: 'Do I need to skip permissions to run a swarm?',
      answer: 'No. Keep the appropriate review settings and inspect pending requests from the conversation. A waiting member can also be waiting for another worker’s result.',
    },
    {
      question: 'Is Agent View the same as /swarm?',
      answer: 'Agent View helps you monitor conversations. A swarm coordinates a task across workers through a shared board. Use separate CLI sessions if you need different external coding tools.',
    },
  ],
}

export default guide
