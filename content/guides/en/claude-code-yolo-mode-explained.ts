import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'claude-code-yolo-mode-explained',
    locale: 'en',
    title: 'Claude Code YOLO mode, Auto mode and Turbo explained',
    metaTitle: 'Claude Code YOLO Mode vs Auto Mode and Turbo',
    metaDescription: 'What --dangerously-skip-permissions does, when Claude Code keeps deny rules, and how to inspect a Git preset in CodeAgentSwarm before applying it.',
    intro: 'Claude Code’s YOLO mode is the nickname for <code>--dangerously-skip-permissions</code>. It skips most permission prompts. Auto mode still evaluates actions before they run. In a CodeAgentSwarm terminal, Turbo starts Claude with the skip flag. If you need to confirm an operation yourself, check the mode and the matching rules first.',
    ctaText: 'Review the exact Claude Code rules in CodeAgentSwarm and check which projects a change will affect.',
    ctaAgent: 'claude-code',
    highlightedWords: ['Claude Code', 'YOLO mode'],
    publishedAt: '2026-04-15',
    updatedAt: '2026-12-29',
    alternateSlug: 'modo-yolo-claude-code-explicado',
    relatedSlug: 'claude-code-dashboard',
  },
  sections: [
    {
      id: 'what-is-yolo-mode',
      title: 'Compare Manual, Auto, YOLO and Turbo',
      content: [
        {
          type: 'table',
          headers: ['Choice', 'Who reviews an action?', 'What to check'],
          rows: [
            ['Manual', 'You review actions that require approval.', 'Some tools already have permission to run.'],
            ['Auto', 'A classifier assesses requests that need review.', 'A classifier can make mistakes.'],
            ['YOLO', 'Most requests proceed without user review.', 'Matching deny rules still apply.'],
            ['Turbo', 'For a Claude terminal, the app requests permission bypass.', 'Other providers have different behavior.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'The starting mode depends on your client, version, settings and administrator policy. The <a href="https://code.claude.com/docs/en/permission-modes" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Anthropic’s permission mode guide</a> describes which mode wins. Check the indicator in your actual session before sending work.',
        },
      ],
    },
    {
      id: 'what-flag-does',
      title: 'What does --dangerously-skip-permissions do?',
      content: [
        {
          type: 'paragraph',
          text: 'The flag selects <code>bypassPermissions</code>. File changes, shell commands and connected tools can run without the confirmation you might expect. Explicit deny rules still block matched calls. Anthropic also documents special actions that require separate handling. See the <a href="https://code.claude.com/docs/en/permissions" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code permission rules</a>.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'how-to-run-it',
          text: 'Check the local version and available modes',
        },
        {
          type: 'code',
          language: 'shell',
          code: `claude --version
claude --help`,
        },
        {
          type: 'paragraph',
          text: 'On Windows, Claude Code 2.1.354 lists the skip flag and <code>--permission-mode</code>. These two help commands do not start an agent. The <a href="https://code.claude.com/docs/en/cli-reference" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">CLI reference</a> lists the modes available to a session.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'auto-mode-alternative',
          text: 'When Auto mode is the starting mode',
        },
        {
          type: 'paragraph',
          text: 'Since version 2.1.283, interactive terminal and VS Code sessions start in Auto by default when available. Policies and explicit configuration can change that. Check unattended runs separately.',
        },
      ],
    },
    {
      id: 'real-risks',
      title: 'What could change outside the repository?',
      content: [
        {
          type: 'paragraph',
          text: 'A Git worktree separates checked-out files. A process can still reach a database, another directory or a connected service if it has access. A Git revert cannot restore a remote record or recall a sent message.',
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'Anthropic recommends limiting permission bypass to isolated environments such as disposable containers or virtual machines. Check mounted paths, credentials and network access. Keep production systems and secrets out of the environment.',
        },
      ],
    },
    {
      id: 'enable-safely',
      title: 'Choose the review you actually need',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'method-raw-flag',
          text: 'Manual approval for a sensitive change',
        },
        {
          type: 'paragraph',
          text: 'Use Manual mode when you need to inspect a command yourself. Check <code>/permissions</code> for existing rules that might already allow that action. Use a read-only account for work that requires no writes.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'method-auto-mode',
          text: 'Auto mode for routine work',
        },
        {
          type: 'paragraph',
          text: 'Use Auto when you want automated review of routine requests. For example, start with a small local change and inspect the resulting diff before expanding the task.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'method-turbo-mode',
          text: 'Turbo Mode in a Claude Code terminal',
        },
        {
          type: 'paragraph',
          text: 'The Turbo switch changes how the CLI starts. An Ask rule is not a guarantee of human review in this mode. If manual approval is required, leave Turbo off and check the active mode in the new session. For a different provider, see <a href="/en/guides/codex-yolo-mode" class="text-neon-cyan hover:text-neon-purple transition-colors">how Codex handles approvals and sandboxing</a>.',
        },
      ],
    },
    {
      id: 'turbo-mode-setup',
      title: 'Preview the Git preset in CodeAgentSwarm',
      content: [
        {
          type: 'paragraph',
          text: 'In CodeAgentSwarm 2.6.0 open Settings → Permissions. The tool rules here apply to your Claude Code projects on this computer. They do not configure Codex or the other providers.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'quick-security-presets',
          text: 'Inspect the preset without saving it',
        },
        {
          type: 'paragraph',
          text: 'In Quick presets, choose “Block selected Git commands”. The preview lists five patterns. You can cancel here without changing anything.',
        },
        {
          type: 'table',
          headers: ['Command family', 'What the preset includes'],
          rows: [
            ['<code>git branch</code>', 'Matches listing branches too, including a branch check by the agent.'],
            ['<code>git push</code>', 'One push pattern plus a separate force-push pattern.'],
            ['<code>git merge</code>, <code>git rebase</code>', 'One pattern for each operation.'],
          ],
        },
        {
          type: 'heading',
          level: 3,
          id: 'tool-permissions',
          text: 'Check the individual rules',
        },
        {
          type: 'paragraph',
          text: 'A preset applies to matching patterns. Adding rules to a draft does not save them. Read the changes in the review dialog before selecting “Apply changes”. For an enforced restriction on pushing code, also use read-only credentials or repository controls.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'mcp-permissions',
          text: 'Check connected tools separately',
        },
        {
          type: 'paragraph',
          text: 'Open Settings → MCP and check the account and tools available on each server. A Git command rule cannot cover a write made through a separate API. See the <a href="/en/guides/best-mcp-servers-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">MCP guide</a> for examples.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'recommended-setup',
          text: 'Try a read-only review first',
        },
        {
          type: 'code',
          language: 'text',
          code: 'Read the patch I provided. List which paths change and which tests are missing. Do not edit files, call connected tools or run commands.',
        },
        {
          type: 'paragraph',
          text: 'This prompt describes the assignment. Enforce access limits separately with the tools and account you provide.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'parallel-terminals-tip',
          text: 'Check each session before a parallel run',
        },
        {
          type: 'paragraph',
          text: 'Give one session responsibility for edits and a second session the patch to review. Check the active mode and working directory of each. The <a href="/en/guides/ai-cli-agent-swarm#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">two-agent exercise</a> includes a local example that needs no provider access.',
        },
      ],
    },
    {
      id: 'best-practices',
      title: 'What to verify before accepting a change',
      content: [
        {
          type: 'list',
          items: [
            'Compare the reported files with the <a href="/en/guides/view-claude-code-changes-real-time" class="text-neon-cyan hover:text-neon-purple transition-colors">project diff</a> and check for untracked files.',
            'Open any <a href="/en/guides/codeagentswarm-notifications" class="text-neon-cyan hover:text-neon-purple transition-colors">pending request</a> in the session that sent it and inspect the actual command.',
            'Verify the test results against the commit being reviewed. Check connected services separately if the session used them.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'What is Claude Code YOLO mode?',
      answer: 'It is an informal name for bypassPermissions, often selected with --dangerously-skip-permissions. Most actions proceed without confirmation. Matching deny rules and some special safeguards still apply.',
    },
    {
      question: 'Is Auto mode the same as skipping permissions?',
      answer: 'No. Auto uses a classifier to evaluate requests. Bypass mode skips most prompts. If a person must approve a change, check Manual mode and the active rules.',
    },
    {
      question: 'Does CodeAgentSwarm Turbo Mode check whether each command is safe?',
      answer: 'No. In a Claude terminal, Turbo asks the CLI to skip permission prompts. Use normal approvals when you need to review actions yourself.',
    },
    {
      question: 'Why is even a Git branch listing blocked?',
      answer: 'The Block selected Git commands preset includes a broad git branch pattern. Check the exact rules in Settings → Permissions and the active Claude session.',
    },
    {
      question: 'Does a Git worktree protect my databases and accounts?',
      answer: 'No. A worktree separates files. Credentials, network access, databases and mounted directories can still be shared.',
    },
  ],
}

export default guide
