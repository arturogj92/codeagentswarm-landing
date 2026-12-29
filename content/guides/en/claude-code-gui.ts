import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'claude-code-gui',
    locale: 'en',
    title: 'Claude Code GUI: A Visual Desktop App for Your AI Coding CLIs',
    metaTitle: 'Claude Code GUI: Desktop App for Mac, Windows & Linux (2026)',
    metaDescription: 'Visual Claude Code GUI for macOS, Windows and Linux. Run parallel sessions, inspect live diffs, search history, and track tasks on a Kanban board.',
    intro: 'Anthropic offers a graphical interface for Claude Code. CodeAgentSwarm is an independent desktop app for macOS, Windows and Linux that also lets you review Claude’s changes alongside Codex and other coding agents. Try one small change to decide which interface works for you.',
    ctaText: 'Open one project, ask Claude Code for a single-file fix and review the diff before you commit.',
    ctaAgent: 'claude-code',
    highlightedWords: ['Claude Code GUI', 'desktop app'],
    publishedAt: '2026-06-07',
    updatedAt: '2026-12-29',
    alternateSlug: 'interfaz-grafica-claude-code',
    relatedSlug: 'claude-code-dashboard',
  },
  sections: [
    {
      id: 'what-is-a-claude-code-gui',
      title: 'What is a Claude Code GUI?',
      content: [
        {
          type: 'image',
          alt: 'CodeAgentSwarm in List mode with agents, statuses, current activities and project shortcuts',
          src: '/images/guides/workspace-list.webp',
          caption: 'CodeAgentSwarm List view: each session shows its agent, status and current activity. Sample tasks shown.',
        },
        {
          type: 'paragraph',
          text: '<a href="https://code.claude.com/docs/en/desktop" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code Desktop</a> includes parallel sessions and a visual diff. If you only use Claude and its desktop app fits your setup, start there.',
        },
        {
          type: 'paragraph',
          text: 'Choose an independent workspace like CodeAgentSwarm when you also need a <a href="/en/guides/codex-gui" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex GUI</a> or a <a href="/en/guides/claude-code-dashboard" class="text-neon-cyan hover:text-neon-purple transition-colors">dashboard for several projects</a>. In List view, find a session by its task and status before opening the changes.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'Your provider account still sets the model access and usage limits. CodeAgentSwarm includes Pro during the desktop beta.',
        },
        {
          type: 'paragraph',
          text: 'For two Claude tasks, see <a href="/en/guides/run-multiple-claude-code-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">how to run separate sessions</a>. To put a Codex review next to a Claude fix, try the <a href="/en/guides/ai-cli-agent-swarm#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">shipping fee exercise</a>.',
        },
      ],
    },
    {
      id: 'review-one-change',
      title: 'Try a one-file review in the GUI',
      content: [
        {
          type: 'paragraph',
          text: 'In a clean checkout, open your project in CodeAgentSwarm and start Claude Code. Check the folder and permission mode. Choose a Markdown file with a broken link, or make a disposable copy for this exercise.',
        },
        {
          type: 'code',
          language: 'text',
          code: 'Check the relative links in README.md. Report one broken link and the file it should point to. Wait for my approval. If I approve, change only that link. Do not commit.',
        },
        {
          type: 'list',
          items: [
            '<strong>Before approving,</strong> check that the destination exists. If all links work, a clean diff is the right result.',
            '<strong>After the edit,</strong> open the file changes and check both the old and new paths. Look for unrelated formatting changes.',
            '<strong>Before committing,</strong> follow the corrected link from the rendered README. A valid path can still lead to the wrong page.',
          ],
        },
      ],
    },
    {
      id: 'what-you-get-in-the-gui',
      title: 'What you get in the GUI',
      content: [
        {
          type: 'paragraph',
          text: 'Take one change from the first request to the final review. Check these parts of the interface along the way.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'A visual workspace with multiple terminals',
          id: 'visual-workspace',
        },
        {
          type: 'paragraph',
          text: 'Instead of one terminal in one window, you get a grid of multiple terminals in a single app. Each one runs its own Claude Code session, on the same project or different projects. You can lay them out, focus one, and glance at the rest, which is the core of any usable Claude Code dashboard. To set this up step by step, see <a href="/en/guides/run-multiple-claude-code-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">running multiple Claude Code sessions</a>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Connect a task to the session doing the work',
          id: 'task-board',
        },
        {
          type: 'paragraph',
          text: 'With the CodeAgentSwarm MCP connection configured, ask Claude Code to update a task as it works. Keep acceptance criteria on the card so the next reviewer knows what to test. See <a href="/en/guides/claude-code-task-management" class="text-neon-cyan hover:text-neon-purple transition-colors">task management with Claude Code</a>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Searchable history across every session',
          id: 'searchable-history',
        },
        {
          type: 'paragraph',
          text: 'Claude Code already stores conversations and can resume previous sessions. CodeAgentSwarm brings supported agent histories into one searchable interface across projects. The <a href="/en/guides/claude-code-history" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code history guide</a> explains native resume and the shared workspace search.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Live diffs of what the agent changed',
          id: 'live-diffs',
        },
        {
          type: 'paragraph',
          text: 'Open the <a href="/en/guides/view-claude-code-changes-real-time" class="text-neon-cyan hover:text-neon-purple transition-colors">live file diff</a> and compare it with the requested scope. If two sessions can write to the same folder, the diff alone cannot tell you who wrote each line.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Desktop notifications',
          id: 'notifications',
        },
        {
          type: 'paragraph',
          text: 'When a session finishes its task or stops to ask you something, you get a native desktop notification. You can work on one terminal and let the rest tell you when they need you, instead of babysitting a prompt that may take minutes to respond.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Permission controls you can click',
          id: 'permission-controls',
        },
        {
          type: 'paragraph',
          text: 'Granular permission controls let you decide what the agent can do unattended and what stays gated behind your approval. You configure it in the interface rather than juggling command-line flags, which matters more once several sessions are acting at once.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Project shortcuts and a skills + MCP marketplace',
          id: 'shortcuts-marketplace',
        },
        {
          type: 'paragraph',
          text: 'Project shortcuts let you jump straight into the repos you work on without retyping paths. A built-in skills marketplace and MCP marketplace let you add capabilities and connect external tools from the GUI, so the workspace grows with you instead of staying a plain terminal.',
        },
      ],
    },
    {
      id: 'how-it-compares-to-the-raw-terminal',
      title: 'How it compares to the raw terminal',
      content: [
        {
          type: 'paragraph',
          text: 'Try the same review in both interfaces. Count how often you need to switch windows to find the task, inspect its changes and return to the conversation.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'What the raw terminal already does well',
          id: 'terminal-strengths',
        },
        {
          type: 'list',
          items: [
            'There is no extra workspace to install if you already use Claude Code',
            'For a single session, focused on one task, it is all you need',
            'Full agent power, nothing is hidden or removed by a wrapper',
            'It scripts and pipes like any other command-line tool',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Where the terminal gets painful',
          id: 'terminal-pain',
        },
        {
          type: 'list',
          items: [
            'Several sessions at once turn into a stack of identical-looking tabs',
            'Notifications depend on the terminal and hooks you configure',
            'Saved conversations from different coding agents are kept in separate histories',
            'Reviewing changes across several sessions means keeping track of their repositories and branches',
            'Permissions need to be checked for each session, whichever interface you use',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'What the GUI adds on top',
          id: 'gui-adds',
        },
        {
          type: 'paragraph',
          text: 'A shared workspace is useful when your next action depends on another session. For instance, keep the task card open while reviewing a diff, then find the earlier conversation that explains the expected behavior.',
        },
        {
          type: 'image',
          alt: 'Current Kanban board with Pending, Auto, In Progress, In Testing and Completed columns',
          src: '/images/guides/task-board-current.webp',
          caption: 'Sample tasks from three projects, with separate project colors and the Auto queue visible.',
          size: 'full',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Keep scripts in your usual terminal. Choose the visual workspace for jobs that benefit from a task board or review across providers.',
        },
        {
          type: 'paragraph',
          text: 'To follow a session away from your desk, see <a href="/en/guides/claude-code-mobile-app" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code on a phone</a>. For CLI setup, follow the guide for <a href="/en/guides/claude-code-on-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Windows</a>, <a href="/en/guides/claude-code-on-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Linux</a> or <a href="/en/guides/claude-code-on-mac" class="text-neon-cyan hover:text-neon-purple transition-colors">Mac</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Is there a GUI for Claude Code?',
      answer: 'Yes. Anthropic provides a desktop interface for Claude Code. CodeAgentSwarm is an independent option for macOS, Windows and Linux that brings Claude Code together with other agents, project tasks, searchable history, live diffs and notifications.',
    },
    {
      question: 'Does a Claude Code GUI replace the CLI?',
      answer: 'CodeAgentSwarm uses the Claude Code CLI. You can still run commands in your terminal, and Anthropic controls access to the models.',
    },
    {
      question: 'What is the difference between the Claude Code terminal and a Claude Code dashboard?',
      answer: 'A terminal gives you a shell for commands and conversations. A dashboard groups session states, tasks, history and file changes across projects.',
    },
    {
      question: 'Does CodeAgentSwarm work with Claude Code on Windows and macOS?',
      answer: 'Yes. CodeAgentSwarm is a desktop app for macOS, Windows and Linux. It installs locally, runs the Claude Code CLI on your machine, and uses your own Claude subscription. There is no separate model or plan involved.',
    },
    {
      question: 'Can the same GUI run Codex and Antigravity too?',
      answer: 'Yes. CodeAgentSwarm is not tied to a single vendor. Each terminal has an agent picker, so you can set one to Claude Code, another to Codex CLI and another to Antigravity CLI, all in the same visual workspace. The cross-vendor setup is covered in the AI CLI agent swarm guide.',
    },
    {
      question: 'Do I need a Claude Code GUI if I only run one session?',
      answer: 'Not necessarily. For a single session focused on one task, the raw terminal is enough. A GUI earns its place once you run several sessions, want notifications when the agent finishes, need searchable history, or want to see diffs and manage permissions visually instead of in scrollback and flags.',
    },
  ],
}

export default guide
