import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'codex-gui',
    locale: 'en',
    title: 'Codex GUI: A Visual Desktop App for OpenAI Codex CLI',
    metaTitle: 'Codex GUI: Desktop App for Codex CLI on Mac, Windows & Linux',
    metaDescription: 'Download a visual Codex GUI for OpenAI Codex CLI on macOS, Windows and Linux. Chat or terminal views, task board, live diffs and searchable history.',
    intro: 'A Codex GUI gives you a visual way to review changes and follow conversations. CodeAgentSwarm is an independent app for Mac, Windows and Linux. It can show Codex in Chat or a terminal, with Claude Code in another session. Your own Codex account supplies model access.',
    ctaText: 'Open a Codex review beside the session that wrote the code. Check both against the same commit.',
    ctaAgent: 'codex',
    highlightedWords: [
      'Codex GUI',
      'desktop app',
    ],
    publishedAt: '2026-07-13',
    updatedAt: '2026-12-29',
    alternateSlug: 'interfaz-grafica-codex',
    relatedSlug: 'ai-cli-agent-swarm',
  },
  sections: [
    {
      id: 'what-is-a-codex-gui',
      title: 'When to use a Codex GUI',
      content: [
        {
          type: 'paragraph',
          text: 'OpenAI documents the <a href="https://learn.chatgpt.com/docs/cli" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex CLI</a> and <a href="https://learn.chatgpt.com/docs/developer-commands" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">commands in its desktop app</a>. In CodeAgentSwarm you can put a Codex review next to the Claude Code session that made the change.',
        },
        {
          type: 'table',
          headers: [
            'Your goal',
            'Where to start',
          ],
          rows: [
            [
              'Run a task in the terminal',
              '<a href="/en/guides/how-to-use-codex-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">Install Codex CLI and check the first login</a>',
            ],
            [
              'Supervise several sessions',
              '<a href="/en/guides/run-multiple-codex-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">Set up multiple Codex sessions</a>',
            ],
            [
              'Find and continue a conversation',
              '<a href="/en/guides/codex-cli-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">Read the history guide</a>',
            ],
            ['Get started on macOS', '<a href="/en/guides/codex-cli-on-mac" class="text-neon-cyan hover:text-neon-purple transition-colors">Set up Codex CLI on macOS</a>'],
            ['Get started on Windows', '<a href="/en/guides/codex-cli-on-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Set up Codex CLI on Windows</a>'],
            ['Get started on Linux', '<a href="/en/guides/codex-cli-on-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Set up Codex CLI on Linux</a>'],
          ],
        },
        {
          type: 'paragraph',
          text: 'To try the app, download CodeAgentSwarm using the button on this page, open your project and select Codex when creating a session. Choose Chat for an integrated conversation or the terminal if you prefer the CLI interface.',
        },
      ],
    },
    {
      id: 'review-a-commit',
      title: 'Review a specific commit with Codex',
      content: [
        {
          type: 'paragraph',
          text: 'Pick a trusted repository with at least one commit. In the folder you intend to review, record the current commit and check for local changes. These commands only read the repository.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `git status --short --branch
git rev-parse HEAD
git show --stat --oneline HEAD`,
        },
        {
          type: 'paragraph',
          text: 'Start Codex with read-only permissions. Replace COMMIT_ID with the hash you just copied. This keeps the question tied to the same change if another agent commits while Codex is reviewing.',
        },
        {
          type: 'code',
          language: 'text',
          code: 'Review only commit COMMIT_ID. Find a behavior change with a missing test. Cite the file and line in that commit, a specific input and the result you expect. If you find none, say so. Do not edit files.',
        },
        {
          type: 'paragraph',
          text: 'Compare each finding with <code>git show COMMIT_ID</code>. The live workspace diff may include unrelated edits or be empty after a commit. For a known example, try the <a href="/en/guides/ai-cli-agent-swarm#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">three shipping tests</a>.',
        },
      ],
    },
    {
      id: 'what-you-get-in-the-gui',
      title: 'What you can do in CodeAgentSwarm',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'visual-workspace',
          text: 'See independent sessions',
        },
        {
          type: 'paragraph',
          text: 'Each session can work on a task or project. Read titles and statuses in the grid or list, then open the conversation that needs your attention. Prepare separate worktrees if two tasks will modify the same files.',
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
          id: 'task-board',
          text: 'Organize tasks',
        },
        {
          type: 'paragraph',
          text: 'Use the board to organize work. With the CodeAgentSwarm MCP configured, you can ask an agent to read and update the relevant tasks. Check the result before considering a task finished.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'searchable-history',
          text: 'Search conversations',
        },
        {
          type: 'paragraph',
          text: 'Search text in saved conversations and filter by project or agent. Open a result to recover its context. Codex also provides its own resume commands; the app adds a shared view across agents.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'live-diffs',
          text: 'Review changes',
        },
        {
          type: 'paragraph',
          text: 'Review modified files and the project diff before committing. Sessions that share a folder also share its files: opening two chats does not automatically separate their changes.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'notifications',
          text: 'Act on notifications',
        },
        {
          type: 'paragraph',
          text: 'Use notifications and session statuses to return to a conversation when it needs a reply. Check operating-system notification permissions if alerts do not arrive.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'permission-controls',
          text: 'Choose permissions',
        },
        {
          type: 'paragraph',
          text: 'Check each session’s permission mode. Turbo Mode in the Codex terminal bypasses approvals and sandboxing; it does not add an automatic dangerous-command block. The <a href="/en/guides/codex-yolo-mode" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex YOLO and sandbox guide</a> explains the options.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'shortcuts-marketplace',
          text: 'Set up projects and tools',
        },
        {
          type: 'paragraph',
          text: 'Save the projects you use and add the skills or MCP connections you need. External tools may require their own setup and account.',
        },
      ],
    },
    {
      id: 'codex-cli-vs-codex-gui',
      title: 'Codex CLI or a graphical interface',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'cli-strengths',
          text: 'One task from the terminal',
        },
        {
          type: 'paragraph',
          text: 'The CLI provides conversation, command execution and session resumption. If that workflow already works for you, keep using it. You do not need another app to enable Codex options.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'cli-pain',
          text: 'Several projects and agents',
        },
        {
          type: 'paragraph',
          text: 'When you switch between tasks, a shared view helps you find the right conversation and check what is pending. That is a reason to try CodeAgentSwarm with real work.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'gui-adds',
          text: 'Try it with a familiar task',
        },
        {
          type: 'paragraph',
          text: 'Try a second session with the same commit and question. Compare the files and lines each reviewer cites. Investigate disagreements before asking either session to edit the code.',
        },
        {
          type: 'paragraph',
          text: 'Want to follow Codex from your phone too? <a href="/en/guides/codex-mobile-app" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex mobile app</a> compares the ChatGPT app option with the CodeAgentSwarm phone app for Codex CLI.',
        },
      ],
    },
    {
      id: 'codex-gui-download',
      title: 'Download and set up CodeAgentSwarm for Codex',
      content: [
        {
          type: 'list',
          items: [
            'Download the CodeAgentSwarm installer for your system using the button on this page. On a phone, you can email yourself the link.',
            'Install the app and open or add your project folder.',
            'Create a session, select Codex, and choose Chat or terminal.',
            'Complete Codex setup and sign-in if needed. Use your own provider account.',
            'Check permissions, send a small task and review the changes before continuing.',
          ],
        },
        {
          type: 'paragraph',
          text: 'The public app is available for macOS, Windows and Linux. Model access and limits depend on your Codex account. CodeAgentSwarm does not include an OpenAI subscription.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'What is a Codex GUI?',
      answer: 'A visual interface for working with Codex. CodeAgentSwarm provides Chat, terminals, history and project change review in an independent app for macOS, Windows and Linux.',
    },
    {
      question: 'Is CodeAgentSwarm the official OpenAI app?',
      answer: 'No. It is an independent application that integrates Codex alongside other agents. It uses your provider account and does not include additional model access.',
    },
    {
      question: 'Can I use CodeAgentSwarm with Codex on Windows?',
      answer: 'Yes. Download the Windows installer, open your project, select Codex and complete its setup and sign-in.',
    },
    {
      question: 'Is there a Linux version of CodeAgentSwarm?',
      answer: 'Yes. CodeAgentSwarm runs on Linux as well as macOS and Windows. Download the .deb or AppImage from codeagentswarm.com, open your project, select Codex and complete its setup and sign-in.',
    },
    {
      question: 'Do I need Turbo Mode?',
      answer: 'No. You can work with normal permissions. Codex terminal Turbo Mode bypasses approvals and sandboxing, and is not required to open several sessions.',
    },
    {
      question: 'Can I use my Codex account?',
      answer: 'Yes. Use your Codex account with its applicable limits. CodeAgentSwarm does not replace provider access or billing.',
    },
  ],
}

export default guide
