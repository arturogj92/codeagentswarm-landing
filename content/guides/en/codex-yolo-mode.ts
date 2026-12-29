import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'codex-yolo-mode',
    locale: 'en',
    title: 'Codex CLI Auto Mode and YOLO: Commands, Approvals and Sandbox',
    metaTitle: 'Codex Auto Mode & YOLO: Approvals and Sandbox (2026)',
    metaDescription: 'Run Codex CLI in Auto Mode with workspace permissions. Compare auto-approve, --yolo and the older --full-auto flag, with commands and sandbox limits.',
    intro: 'Codex Auto Mode lets the CLI read files, edit code and run commands within the configured workspace permissions. Start it with --sandbox workspace-write --ask-for-approval on-request to keep the sandbox and allow requests for additional permissions. Since version 0.180.0, released on December 23, 2026, Codex can send those requests to a separate reviewer agent by default, instead of asking you.\n\nYOLO mode uses --yolo, an alias for --dangerously-bypass-approvals-and-sandbox, which disables both protections. This guide explains the difference, how to run without approval prompts while keeping the sandbox, how auto review works and how to turn it off, and what happened to the older --full-auto flag. A desktop interface does not make a dangerous command safe.',
    ctaText: 'Supervise your Codex sessions in CodeAgentSwarm: see what needs a reply, search conversations and review project changes. Download the app for macOS, Windows or Linux and use your own Codex account.',
    ctaAgent: 'codex',
    highlightedWords: [
      'Codex CLI',
      'YOLO mode',
    ],
    publishedAt: '2026-06-07',
    updatedAt: '2026-12-29',
    alternateSlug: 'modo-yolo-codex',
    relatedSlug: 'run-multiple-codex-sessions',
  },
  sections: [
    {
      id: 'what-is-codex-yolo',
      title: 'How to run Codex CLI in Auto Mode',
      content: [
        {
          type: 'paragraph',
          text: 'The <a href="https://learn.chatgpt.com/docs/agent-approvals-security" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenAI approvals documentation</a> calls this combination the Auto preset: <code>workspace-write</code> with <code>on-request</code> approvals. Codex can do routine work within its permissions and request approval when it needs to go beyond them. To enable this Auto Mode configuration explicitly, run:',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'codex --sandbox workspace-write --ask-for-approval on-request "Review the project and run its tests"',
        },
        {
          type: 'paragraph',
          text: 'For a run without approval prompts, keep the sandbox and use <code>--ask-for-approval never</code>. Blocked operations fail instead of prompting for permission.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'codex --sandbox workspace-write --ask-for-approval never "Run the existing tests"',
        },
        {
          type: 'heading',
          level: 3,
          id: 'auto-review',
          text: 'Auto review (--approve-for-me): the default since 0.180.0',
        },
        {
          type: 'paragraph',
          text: 'With auto review, a separate reviewer agent answers the approval requests instead of you. The <a href="https://learn.chatgpt.com/docs/sandboxing/auto-review" class="text-neon-cyan hover:text-neon-purple transition-colors">auto review documentation</a> says that it checks what the action would do, whether it matches your request and whether your workspace policy allows it. The sandbox stays the same. The reviewer can approve one action outside it, as you could, and it can also make mistakes.',
        },
        {
          type: 'paragraph',
          text: 'The <a href="https://github.com/openai/codex/releases/tag/rust-v0.180.0" class="text-neon-cyan hover:text-neon-purple transition-colors">0.180.0 release notes</a>, from December 23, 2026, make it the default for eligible <code>workspace-write</code> sessions. A session is eligible when it uses the OpenAI service, keeps <code>on-request</code> approvals and has no other reviewer set in your config or by your company. When we checked on December 29, 2026, the documentation page still described the earlier behavior, in which the CLI asks you.',
        },
        {
          type: 'paragraph',
          text: 'In older versions, or to ask for it explicitly, start Codex with <code>--approve-for-me</code>. In config, the same setting is <code>approvals_reviewer = "auto_review"</code>, and the desktop app calls it Approve for me.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'codex --approve-for-me "Run the tests and fix the failures"',
        },
        {
          type: 'heading',
          level: 3,
          id: 'turn-off-auto-review',
          text: 'Turn off auto review, or allow something it denied',
        },
        {
          type: 'paragraph',
          text: 'To answer the requests yourself, add this line at the top of <code>~/.codex/config.toml</code>, before any <code>[section]</code>:',
        },
        {
          type: 'code',
          language: 'toml',
          code: 'approvals_reviewer = "user"',
        },
        {
          type: 'paragraph',
          text: 'To change it only in the open session, type <code>/permissions :workspace --approval-policy=on-request --reviewer=user</code>. If the reviewer denies something that you do want, run <code>/approve</code> and choose it among the last 10 denials. That allows one retry, and the reviewer can still refuse it if your policy requires that.',
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'The command <code>codex --yolo</code> also bypasses the sandbox. Reserve it for an externally isolated environment without production credentials or data. A Git branch does not provide that isolation.',
        },
        {
          type: 'paragraph',
          text: 'If you need to see what Codex is doing, the <a href="/en/guides/codex-gui" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex GUI</a> puts several conversations in one window. To divide work between agents, follow the guide to <a href="/en/guides/run-multiple-codex-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">multiple Codex sessions</a>.',
        },
      ],
    },
    {
      id: 'what-modes-do',
      title: 'What approvals, sandboxing and --full-auto do',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'approval-spectrum',
          text: 'When Codex asks',
        },
        {
          type: 'table',
          headers: [
            'Configuration',
            'Behavior',
          ],
          rows: [
            [
              '--sandbox workspace-write -a on-request',
              'Works within configured boundaries and can request permission to go beyond them. Since 0.180.0, a reviewer agent answers by default in eligible sessions.',
            ],
            [
              '--sandbox workspace-write -a never',
              'Keeps the boundaries and does not request escalation; blocked operations fail.',
            ],
            [
              '--approve-for-me',
              'Asks for auto review explicitly: on-request approvals in the workspace-write sandbox, answered by a reviewer agent instead of you.',
            ],
            [
              '--yolo',
              'Alias for --dangerously-bypass-approvals-and-sandbox. Bypasses both protections.',
            ],
            [
              '--full-auto',
              'Removed. Current Codex CLI rejects it in codex and codex exec.',
            ],
          ],
        },
        {
          type: 'paragraph',
          text: 'In Codex CLI 0.177.4, checked on December 29, 2026, both <code>codex --full-auto</code> and <code>codex exec --full-auto</code> fail with "unexpected argument", while <code>--yolo</code> and <code>--approve-for-me</code> are accepted. The official command reference no longer lists <code>--full-auto</code>. Use explicit options and check the help for the command you intend to run.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'codex --version\ncodex --help\ncodex exec --help',
        },
        {
          type: 'heading',
          level: 3,
          id: 'sandbox-dial',
          text: 'What the sandbox restricts',
        },
        {
          type: 'paragraph',
          text: 'The sandbox limits resources the process can access. Approval policy controls requests to act beyond those boundaries. Disabling prompts alone does not grant full access. <code>workspace-write</code> permits changes within the workspace, which can include deleting files there. Keep a backup of important work.',
        },
        {
          type: 'paragraph',
          text: 'Sources checked December 29, 2026: <a href="https://learn.chatgpt.com/docs/developer-commands?surface=cli" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenAI command reference</a>; <a href="https://learn.chatgpt.com/docs/sandboxing" class="text-neon-cyan hover:text-neon-purple transition-colors">sandbox documentation</a>; <a href="https://learn.chatgpt.com/docs/sandboxing/auto-review" class="text-neon-cyan hover:text-neon-purple transition-colors">auto review</a>; <a href="https://github.com/openai/codex/releases/tag/rust-v0.180.0" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex 0.180.0 release notes</a>.',
        },
      ],
    },
    {
      id: 'real-risks',
      title: 'Risks that remain',
      content: [
        {
          type: 'list',
          items: [
            'Writable files can be overwritten or deleted even inside a sandbox.',
            'Accessible credentials, services and paths determine what a command can reach.',
            'A branch separates Git history; it does not isolate processes, secrets or external services.',
            'AGENTS.md guides the agent; it does not replace access restrictions.',
          ],
        },
      ],
    },
    {
      id: 'run-safely',
      title: 'How to supervise Codex in CodeAgentSwarm',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'method-raw-flag',
          text: '1. Start with bounded permissions',
        },
        {
          type: 'paragraph',
          text: 'Open the project and select Codex. You can use Chat or the terminal. Check that session’s permission mode before sending the task. In the terminal, use the Codex options explained at the start of this guide.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'method-sandbox',
          text: '2. Review each session’s work',
        },
        {
          type: 'paragraph',
          text: 'Open another session for an independent task, review project changes and consult saved conversations. If both tasks will edit the same files, use <a href="/en/guides/git-worktrees-for-ai-coding-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">worktrees</a> to separate working copies.',
        },
        {
          type: 'image',
          src: '/images/guides/workspace-list.webp',
          alt: 'CodeAgentSwarm in List mode with ten agents and project shortcuts',
          caption: 'CodeAgentSwarm List view with Codex and other agents. Sample tasks shown.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'method-turbo-mode',
          text: '3. Check what Turbo Mode enables',
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'Turbo Mode in the Codex terminal uses <code>--dangerously-bypass-approvals-and-sandbox</code>. Do not enable it expecting CodeAgentSwarm to automatically block a push or deletion. Visual supervision does not restore a disabled sandbox.',
        },
        {
          type: 'paragraph',
          text: 'The <a href="/en/guides/codex-gui" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex GUI</a> guide explains how to open the app, sign in and review work. CodeAgentSwarm is a separate download from Codex and uses your provider account.',
        },
      ],
    },
    {
      id: 'best-practices',
      title: 'Before leaving a task running',
      content: [
        {
          type: 'list',
          items: [
            'Save unfinished work and check git status before starting.',
            'Choose a specific project and task. Keep production credentials out of the working environment.',
            'Keep the sandbox enabled and check the session’s effective permissions.',
            'Review the diff and run tests before merging or publishing changes.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'What is Codex Auto Mode, and how do I enable it?',
      answer: 'Codex Auto Mode combines the workspace-write sandbox with on-request approvals. Run codex --sandbox workspace-write --ask-for-approval on-request. Codex can work within the configured permissions and request additional access when needed. Since version 0.180.0, a reviewer agent answers those requests by default in eligible sessions. In older versions, ask for it with --approve-for-me. Auto-approve does not have to mean YOLO: --yolo bypasses both approvals and the sandbox.',
    },
    {
      question: 'Is there a codex --yolo flag?',
      answer: 'Yes. --yolo is an alias for --dangerously-bypass-approvals-and-sandbox. It bypasses approvals and the sandbox. It is intended for externally isolated environments.',
    },
    {
      question: 'What does --full-auto do in Codex?',
      answer: 'Nothing anymore. Codex CLI 0.177.4 rejects --full-auto in both codex and codex exec, and the current command reference does not list it. Use --sandbox workspace-write with an explicit approval policy, or --approve-for-me for auto review.',
    },
    {
      question: 'What does codex --approve-for-me do?',
      answer: 'It turns on auto review. Codex runs in the workspace-write sandbox with on-request approvals, and a separate reviewer agent answers the approval requests instead of you. The sandbox stays the same. Since version 0.180.0 this is already the default in eligible sessions. In the desktop app the same option is called Approve for me.',
    },
    {
      question: 'How do I turn off auto review in Codex?',
      answer: 'Add approvals_reviewer = "user" at the top of ~/.codex/config.toml. Codex then asks you again when it needs to go beyond its permissions. The sandbox does not change.',
    },
    {
      question: 'How do I run Codex without prompts while keeping the sandbox?',
      answer: 'Use codex --sandbox workspace-write --ask-for-approval never. Codex will not request escalation; blocked operations fail. Files that are writable remain exposed to changes and deletion.',
    },
    {
      question: 'What is the difference between the sandbox and approvals?',
      answer: 'The sandbox limits accessible resources. Approval policy controls when Codex asks to extend that access. You can keep the sandbox even when you do not want prompts.',
    },
    {
      question: 'Does CodeAgentSwarm Turbo Mode block dangerous Codex commands?',
      answer: 'Do not assume that it does. Turbo Mode in the Codex terminal uses the flag that bypasses approvals and sandboxing. Keep normal permissions when you need those restrictions.',
    },
    {
      question: 'How do I supervise multiple Codex sessions?',
      answer: 'CodeAgentSwarm provides independent sessions, conversation history and project change review in an app for macOS, Windows and Linux. Configure permissions for each session and use worktrees when you need separate working files.',
    },
  ],
}

export default guide
