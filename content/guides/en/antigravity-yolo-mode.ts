import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'antigravity-yolo-mode',
    locale: 'en',
    title: 'Antigravity YOLO mode and the permissions agy still checks',
    metaTitle: 'Antigravity YOLO mode | agy permissions and safer options',
    metaDescription: 'Check what agy --dangerously-skip-permissions does, when Auto or accept-edits fits better and why a command can still be blocked. Includes Windows CLI checks.',
    intro: `The Antigravity CLI option people call YOLO mode is <code>agy --dangerously-skip-permissions</code>. It requests broad automatic approval for tools. Google calls the setting <code>always-proceed</code>. Explicit rules still matter. If your goal is to approve fewer edits or run two sessions, start with the narrower options below.

<a href="#why-it-matters" class="text-neon-cyan hover:text-neon-purple transition-colors">Compare modes</a> · <a href="#containment" class="text-neon-cyan hover:text-neon-purple transition-colors">Check a blocked command</a>`,
    ctaText: 'Use CodeAgentSwarm to follow pending questions in parallel Antigravity sessions. Check the approval setting for each terminal before you assign work.',
    ctaAgent: 'antigravity',
    highlightedWords: ['Antigravity', 'YOLO mode'],
    publishedAt: '2026-08-05',
    updatedAt: '2026-12-30',
    alternateSlug: 'modo-yolo-antigravity',
    relatedSlug: 'antigravity-agent-swarm',
  },
  sections: [
    {
      id: 'the-flag',
      title: 'Check what your version of agy supports',
      content: [
        {
          type: 'code',
          language: 'bash',
          code: `agy --version
agy --help`,
        },
        {
          type: 'paragraph',
          text: 'On Windows, the help for agy 1.5.29 listed <code>--mode</code>, <code>--sandbox</code> and <code>--dangerously-skip-permissions</code>. We checked the options without enabling automatic approval. The <a href="https://antigravity.google/docs/cli/reference/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">current CLI reference</a> describes additional behavior that depends on the account and host.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'agy-skip-permissions',
          text: 'What does --dangerously-skip-permissions skip?',
        },
        {
          type: 'paragraph',
          text: 'A tool may execute a command, make a web request or use a connected MCP service without waiting for your confirmation. An explicit ask rule can still prompt and a deny rule can still block the operation. Read the active rules with <code>/permissions</code>.',
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'A repository diff cannot undo a message sent to another service or a change to a shared database. Keep automatic approval off for tasks with access to production credentials, private data or unfamiliar scripts.',
        },
      ],
    },
    {
      id: 'why-it-matters',
      title: 'Plan, accept-edits, Auto or Turbo?',
      content: [
        {
          type: 'table',
          headers: ['What you want', 'Option to check', 'Important limit'],
          rows: [
            ['Investigate a bug first', '<code>agy --mode=plan</code>', 'Asks the agent to analyze and plan. Keep access controls in place.'],
            ['Review proposed file changes', 'Request review in <code>/config</code>', 'Inspect permission rules and the active preset too.'],
            ['Reduce prompts for local edits', '<code>agy --mode=accept-edits</code>', 'Approves workspace edits. Shell commands still use tool rules.'],
            ['Use the terminal sandbox with automatic checks', '<code>agy --mode=auto</code>', 'Requires supported isolation and an eligible account. Can fall back to default.'],
            ['Understand an existing Turbo session', '<code>always-proceed</code>', 'Broad approval. Inspect the ask and deny rules.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Google’s <a href="https://antigravity.google/docs/cli/modes/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">execution modes</a> distinguish the task mode from the permission preset. Starting <code>agy</code> without additional flags can still use Auto where supported. Check the mode indicator and <code>/config</code> in that session.',
        },
      ],
    },
    {
      id: 'when-to-use-it',
      title: 'A smaller change for a common interruption',
      content: [
        {
          type: 'paragraph',
          text: 'Suppose you want the agent to update a label, but you want to review the test command. Check <code>/permissions</code> for existing command rules first. In a trusted scratch project, try the editing mode below.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'agy --mode=accept-edits',
        },
        {
          type: 'paragraph',
          text: 'Ask for the label change only. Inspect the diff, then ask for the suggested test command as text. Check the project’s test script before allowing it to run. File editing and running a test are separate decisions.',
        },
      ],
    },
    {
      id: 'containment',
      title: 'Why does agy still ask or refuse a command?',
      content: [
        {
          type: 'list',
          items: [
            'Look at the matching rule. In the <a href="https://antigravity.google/docs/permissions/?tab=cli" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity permission reference</a>, deny takes priority over ask, and ask over allow.',
            'Check the effective mode. Auto depends on sandbox support and account type. A managed account may use a different policy.',
            'Separate a permission decision from an execution error. A missing executable, an operating system restriction or an unavailable service can still stop the command.',
          ],
        },
        {
          type: 'paragraph',
          text: 'The <code>--sandbox</code> flag needs an available terminal sandbox. A <a href="/en/guides/git-worktrees-for-ai-coding-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">Git worktree</a> separates files but still shares the host, accessible credentials and network. Check what the process can reach.',
        },
      ],
    },
    {
      id: 'session-flags',
      title: 'How to return to a session without the flag',
      content: [
        {
          type: 'paragraph',
          text: 'Review the working folder and current permissions. Choose the correct conversation with <code>/resume</code> or replace <code>ID</code> with its identifier.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'agy --conversation ID',
        },
        {
          type: 'paragraph',
          text: 'Check the resulting mode and rules again. Removing a startup option cannot reverse earlier actions. The <a href="/en/guides/antigravity-cli-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity history guide</a> explains how to find a missing ID.',
        },
      ],
    },
    {
      id: 'running-several',
      title: 'Do parallel sessions require automatic approval?',
      content: [
        {
          type: 'paragraph',
          text: 'No. For a coordinated task, inspect pending requests on the <a href="/en/guides/antigravity-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">/swarm board</a>. For independent sessions, use <a href="/en/guides/run-multiple-antigravity-cli-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">Agent View on compatible versions</a> or the original terminals.',
        },
        {
          type: 'paragraph',
          text: 'In CodeAgentSwarm 2.6.0, turning on Turbo for a new Antigravity terminal adds <code>--dangerously-skip-permissions</code>. Leave it off when you want ordinary review. Use <a href="/en/guides/codeagentswarm-notifications" class="text-neon-cyan hover:text-neon-purple transition-colors">notifications</a> to return to the session that needs an answer.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'What is the Antigravity YOLO flag?',
      answer: 'The CLI flag is --dangerously-skip-permissions. It requests broad tool approval. Review explicit ask and deny rules before relying on any particular behavior.',
    },
    {
      question: 'Is Auto the same as Turbo?',
      answer: 'No. Auto uses the terminal sandbox on supported accounts and machines. Turbo refers to broader automatic approval through always-proceed.',
    },
    {
      question: 'Can I reduce edit prompts and still review commands?',
      answer: 'Check agy --mode=accept-edits. It approves edits inside the workspace. Command rules and tool permissions still apply, so inspect the active configuration.',
    },
    {
      question: 'Does a Git worktree contain an unattended agent?',
      answer: 'A worktree separates working copies. It does not isolate your system, credentials or live services. Keep sensitive resources out of the agent’s reach.',
    },
  ],
}

export default guide
