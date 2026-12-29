import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'claude-code-history-complete-guide',
    locale: 'en',
    title: 'Claude Code History: Where It Is Stored and How to List, Find & Resume Sessions',
    metaTitle: 'Claude Code History: List, Resume & Find Archived Sessions',
    metaDescription: 'List every Claude Code session, find archived chats, resume old conversations, and back up your history before the 30-day cleanup deletes it.',
    intro: `To list your Claude Code sessions, run "claude --resume" and press Ctrl+A to include every project. To continue the latest conversation in the current folder, run "claude -c". Claude Code saves the transcripts in ~/.claude/projects/ and deletes them after 30 days by default.

This guide covers listing, finding, archiving and backing up conversations. If you work across several agents or projects, it also shows how CodeAgentSwarm brings their history into one desktop workspace.`,
    ctaText: 'Try managing your Claude Code history with CodeAgentSwarm. Search any conversation, filter by project, and resume in one click.',
    ctaAgent: 'claude-code',
    highlightedWords: ['history', 'Claude Code', 'conversations'],
    publishedAt: '2026-04-15',
    updatedAt: '2026-12-29',
    alternateSlug: 'guia-completa-historial-claude-code',
  },
  sections: [
    {
      id: 'where-history-is-stored',
      title: 'Where does Claude Code store your conversations?',
      content: [
        {
          type: 'paragraph',
          text: 'Claude Code stores all conversation history locally on your machine in <code>~/.claude/projects/</code>. Each project gets its own subdirectory (based on the absolute path), and each conversation is saved as a JSONL file with a unique session ID. On Windows the same folder lives under your user profile (<code>C:\\Users\\you\\.claude\\projects\\</code>). If you work there, the <a href="/en/guides/claude-code-on-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code on Windows guide</a> covers the platform-specific setup.',
        },
        {
          type: 'paragraph',
          text: 'The native tools to access this history are straightforward:',
        },
        {
          type: 'list',
          items: [
            '<code>/resume</code>: list your sessions from inside an active Claude Code session',
            '<code>claude -c</code>: resume the most recent conversation of the current project',
            '<code>claude -r SESSION_ID</code>: resume a specific conversation by its ID',
            '<code>claude --resume NAME</code>: resume a session you named with <code>/rename</code> or <code>claude -n</code>',
          ],
        },
        {
          type: 'paragraph',
          text: 'You can find full details on these commands in the <a href="https://code.claude.com/docs/en/cli-reference" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">official Claude Code documentation</a>. Commands and picker behavior were checked against the official documentation on December 29, 2026.',
        },
        {
          type: 'paragraph',
          text: 'If you need to check history while supervising active tasks, the <a href="/en/guides/claude-code-dashboard" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code dashboard guide</a> shows how to organize sessions. To divide work, see <a href="/en/guides/run-multiple-claude-code-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">how to run multiple Claude Code sessions</a>.',
        },
      ],
    },
    {
      id: 'list-all-sessions',
      title: 'How to list all your Claude Code sessions',
      content: [
        {
          type: 'paragraph',
          text: 'Run <code>claude --resume</code> in your terminal with nothing after it, or type <code>/resume</code> inside a session. Claude Code opens a list of your saved sessions. It starts with the ones from the current folder. Press Ctrl+A to see the sessions of every project on your computer.',
        },
        {
          type: 'table',
          headers: ['To see', 'Do this'],
          rows: [
            ['The sessions of this project', 'Run <code>claude --resume</code>'],
            ['The sessions of every project', 'Press Ctrl+A in the list'],
            ['Other worktrees of the same repository', 'Press Ctrl+W in the list'],
            ['Only the current Git branch', 'Press Ctrl+B in the list'],
            ['What a session contains before you open it', 'Press Space in the list'],
            ['Background sessions', 'Run <code>claude agents</code>'],
          ],
          caption: 'Ways to list Claude Code sessions, checked against Anthropic\'s documentation on December 29, 2026.',
        },
        {
          type: 'paragraph',
          text: 'Claude Code has no <code>claude list</code> or <code>claude sessions</code> command. If you want a plain list in the terminal, list the session files. The newest comes first, and each file name without <code>.jsonl</code> is the session ID:',
        },
        {
          type: 'code',
          language: 'bash',
          code: `# macOS, Linux and WSL
ls -lt ~/.claude/projects/*/*.jsonl | head -20`,
        },
        {
          type: 'code',
          language: 'powershell',
          code: `# Windows PowerShell
Get-ChildItem "$env:USERPROFILE\\.claude\\projects\\*\\*.jsonl" |
  Sort-Object LastWriteTime -Descending |
  Select-Object -First 20 |
  Format-Table LastWriteTime, BaseName, @{n="Project"; e={$_.Directory.Name}} -AutoSize -Wrap`,
        },
        {
          type: 'paragraph',
          text: 'Copy an ID, which on Windows is in the <code>BaseName</code> column, and open that session from any folder with <code>claude --resume SESSION_ID</code>. This also opens the sessions that the list leaves out: the ones created with <code>claude -p</code> or the Agent SDK, and the ones that began with <code>/loop</code>.',
        },
      ],
    },
    {
      id: 'archived-sessions',
      title: 'Where to find archived Claude Code sessions',
      content: [
        {
          type: 'paragraph',
          text: 'An archived session is hidden from the normal list, and you can bring it back. Where to look depends on where you use Claude Code:',
        },
        {
          type: 'table',
          headers: ['Where', 'See archived sessions', 'Bring one back'],
          rows: [
            ['Terminal', 'Run <code>claude --resume</code> and press Ctrl+S', 'Select the session and press Ctrl+E'],
            ['Claude desktop app', 'Move the pointer over a heading in the session list and click <strong>Group and sort</strong>. Then select <strong>View all</strong> and open the <strong>Archived</strong> tab', 'Open the session and select <strong>Unarchive</strong>'],
            ['claude.ai/code', 'Open the <a href="https://claude.ai/code/sessions?surface=archived" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">archived sessions page</a>', 'Open the menu of the session (⋯) and select <strong>Unarchive</strong>'],
          ],
          caption: 'Archived sessions in each version of Claude Code, checked against Anthropic\'s documentation on December 29, 2026.',
        },
        {
          type: 'paragraph',
          text: 'In the terminal, the two keys work only if the list shows <code>ctrl+e</code> and <code>ctrl+s</code> among its key hints. In the desktop app, if there is no <strong>Archived</strong> tab, open the <strong>Active</strong> menu and select <strong>Archived</strong>. The earlier layout has a <strong>Filter</strong> icon: click it and select <strong>Status</strong>, then <strong>Archived</strong>.',
        },
        {
          type: 'paragraph',
          text: 'Archiving does not protect a session from the cleanup. Claude Code deletes terminal sessions after 30 days by default, archived or not. To delete an archived session yourself on claude.ai/code, open its menu and select <strong>Delete</strong>. You cannot undo that.',
        },
      ],
    },
    {
      id: 'history-deleted-after-30-days',
      title: 'Why does Claude Code history disappear after 30 days?',
      content: [
        {
          type: 'paragraph',
          text: 'Claude Code deletes conversation transcripts older than 30 days by default. Before assuming deletion, check the project and <code>CLAUDE_CONFIG_DIR</code> used for the session. See the <a href="https://code.claude.com/docs/en/claude-directory#application-data" class="text-neon-cyan hover:text-neon-purple transition-colors">retention rules and exceptions</a>.',
        },
        {
          type: 'paragraph',
          text: 'You can change the retention period with the <code>cleanupPeriodDays</code> setting in <code>~/.claude/settings.json</code>. Merge this value into your existing settings; keep the other keys. A longer retention window does not replace backups:',
        },
        {
          type: 'code',
          language: 'json',
          code: '{\n  "cleanupPeriodDays": 3650\n}',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Change this setting before you need it. It controls future cleanup runs, but it cannot bring back transcripts that were already deleted. To recover those, you need a backup of ~/.claude/projects/ or a tool that saved a copy while they still existed.',
        },
      ],
    },
    {
      id: 'the-problem',
      title: 'How to search and preview native Claude Code history',
      content: [
        {
          type: 'paragraph',
          text: 'In the <a href="https://code.claude.com/docs/en/sessions#use-the-session-picker" class="text-neon-cyan hover:text-neon-purple transition-colors">session picker</a>, type to filter the list, press Space to preview a session and Ctrl+R to rename it. The Claude desktop app keeps its own session list and can resume a CLI session, as the <a href="https://code.claude.com/docs/en/sessions" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">sessions documentation</a> explains. For previous prompts inside a session, use Ctrl+R in the input to search <a href="https://code.claude.com/docs/en/interactive-mode#command-history" class="text-neon-cyan hover:text-neon-purple transition-colors">command history</a>.',
        },
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm adds a shared desktop view across your agents, with content search, project filters and conversations you can reopen beside your running terminals.',
        },
      ],
    },
    {
      id: 'backup-and-restore',
      title: 'How to back up and restore Claude Code history',
      content: [
        {
          type: 'paragraph',
          text: 'Close the sessions you want to back up, then copy the projects folder to a separate backup location, preserving its subdirectories. If you set CLAUDE_CONFIG_DIR, use its projects folder. Keep the backup private: transcripts can contain source code and tool output. To restore, first back up the current folder, then copy only the missing session files into their original project subdirectory without overwriting newer files. Keep the same project path when possible and check the restored session with claude --resume. Raising retention cannot recover a deleted file.',
        },
      ],
    },
    {
      id: 'better-way-codeagentswarm',
      title: 'Full conversation history with CodeAgentSwarm',
      content: [
        {
          type: 'paragraph',
          text: '<a href="/en#download" class="text-neon-cyan hover:text-neon-purple transition-colors">Download CodeAgentSwarm</a> to search conversation content, filter by project and agent, and resume a session beside your other terminals. Follow the workflow below using your existing conversations.',
        },
        {
          type: 'image',
          alt: 'Conversation history filtered to the memois project',
          src: '/images/guides/history-filter-current.webp',
          caption: 'Filter sample conversations by project while keeping the agent filters available.',
          size: 'full',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Search any conversation instantly',
          id: 'search-any-conversation',
        },
        {
          type: 'paragraph',
          text: 'Type what you remember, such as a module name, a bug or a technology, and CodeAgentSwarm searches all your conversations from all projects. Results show the conversation title, project, date and the matching messages so you know immediately if it is the right one.',
        },
        {
          type: 'paragraph',
          text: 'You do not have to search the JSONL files by hand or remember which project a conversation belongs to.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Visual history organized by project',
          id: 'visual-history-by-project',
        },
        {
          type: 'paragraph',
          text: 'Instead of a flat list of session IDs, you see all your conversations organized by project and date. Each project has its own color, so scanning through history is fast even when you have dozens of conversations.',
        },
        {
          type: 'list',
          items: [
            'Conversations grouped by project with color coding',
            'Most recent conversations first, with dates visible',
            'Conversation chains grouped together (continuations of the same thread)',
            'One-click access from any terminal',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Resume with one click',
          id: 'resume-one-click',
        },
        {
          type: 'paragraph',
          text: 'Found the conversation you need? Click on it and CodeAgentSwarm opens a new terminal with all the previous context loaded. The saved conversation provides context; long sessions may have been compacted. No <code>cd</code> to the right directory, no <code>claude -r</code> with a session ID. Just click and keep working.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Cross-project search',
          id: 'cross-project-search',
        },
        {
          type: 'paragraph',
          text: 'This is the feature that makes the biggest difference for developers working on multiple projects. Search for "database migration" and see results from your backend project, your microservice, and that side project where you set up Knex. All in one view, no directory switching.',
        },
        {
          type: 'image',
          alt: 'History search results for skills marketplace in a sample project',
          src: '/images/guides/history-search-current.webp',
          caption: 'Search a module name to find its previous conversation. This example searches for skills marketplace.',
          size: 'full',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Resume mode when opening a project',
          id: 'resume-mode-on-open',
        },
        {
          type: 'paragraph',
          text: 'When you open a project in CodeAgentSwarm, you can choose resume mode. Instead of starting a blank conversation, you see all your recent conversations from that project and pick which one to continue. Search within them to find the exact conversation thread you need.',
        },
        {
          type: 'image',
          alt: 'Conversation preview with sample user and assistant messages',
          src: '/images/guides/history-detail-current.webp',
          caption: 'Read the conversation preview before reopening it. Messages shown are sample content.',
          size: 'full',
        },
        {
          type: 'paragraph',
          text: 'For a detailed walkthrough, see <a href="/en/guides/claude-code-history" class="text-neon-cyan hover:text-neon-purple transition-colors">conversation history in CodeAgentSwarm</a>. If you work across several CLIs, the companion guides cover <a href="/en/guides/codex-cli-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex conversation history</a> and <a href="/en/guides/opencode-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode conversation history</a>. Cursor users should follow the separate <a href="/en/guides/cursor-cli-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor CLI history guide</a> because ACP resume depends on the installed version.',
        },
      ],
    },
    {
      id: 'why-history-matters',
      title: 'Why conversation history changes how you work with Claude Code',
      content: [
        {
          type: 'paragraph',
          text: 'When you can find and reopen any conversation, everyday work changes in these ways:',
        },
        {
          type: 'list',
          items: [
            '<strong>Stop re-explaining modules.</strong> You spent 15 minutes explaining your auth system to Claude last Tuesday. With history, you resume that conversation instead of explaining it again from scratch.',
            '<strong>Keep decisions consistent.</strong> Architecture decisions accumulate across conversations. Without history, you risk contradicting a decision you made three days ago because you forgot.',
            '<strong>Reuse context.</strong> Resuming saves re-explanation, but long histories still consume context and tokens.',
            '<strong>Work across multiple projects confidently.</strong> When you can search and resume any conversation from any project, switching between projects stops being a context-switching nightmare.',
            '<strong>Never lose a solution.</strong> That clever fix you came up with at 11pm? It is in your history. Search for it, find it, reuse it.',
          ],
        },
      ],
    },
    {
      id: 'tips-for-better-history',
      title: 'Tips for getting more value from your history',
      content: [
        {
          type: 'paragraph',
          text: 'Regardless of which tools you use, these habits make your conversation history much more useful:',
        },
        {
          type: 'list',
          items: [
            '<strong>Start conversations with specific context.</strong> "Fix the JWT token expiration bug in the auth middleware" is much easier to find later than "Fix the login bug".',
            '<strong>One topic per conversation.</strong> Mixing unrelated tasks makes it harder to find and resume specific work later.',
            '<strong>Resume instead of re-explain.</strong> If you spent time explaining a module to Claude, resume that conversation next time. The context is already there.',
            '<strong>Use CLAUDE.md for permanent context.</strong> Put architecture decisions and conventions in CLAUDE.md as "permanent memory". Use conversation history as "working memory" for specific tasks.',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'If you work with multiple Claude Code terminals in parallel, conversation history becomes even more valuable. Check our guides on <a href="/en/guides/how-to-use-multiple-claude-code-terminals" class="text-neon-cyan hover:text-neon-purple transition-colors">running multiple Claude Code terminals in parallel</a>, the <a href="/en/guides/claude-code-gui" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code GUI</a> and the <a href="/en/guides/claude-code-dashboard" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code dashboard</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Where does Claude Code store conversation history?',
      answer: 'Claude Code stores all conversations locally in ~/.claude/projects/ on your machine. Each project gets its own subdirectory, and conversations are saved as JSONL files with unique session IDs.',
    },
    {
      question: 'Does Claude Code save conversation history automatically?',
      answer: 'Yes. Every conversation is automatically saved. You do not need to enable anything because history is on by default.',
    },
    {
      question: 'How do I list all Claude Code sessions?',
      answer: 'Run "claude --resume" with nothing after it and press Ctrl+A to include every project on your computer. Background sessions have their own list: run "claude agents". There is no "claude list" command.',
    },
    {
      question: 'Where do archived Claude Code sessions go?',
      answer: 'They stay saved, but the normal list hides them. In the terminal, run "claude --resume" and press Ctrl+S. In the Claude desktop app, select View all and open the Archived tab. claude.ai/code has an archived sessions page. You can bring a session back from any of the three.',
    },
    {
      question: 'How do I find old Claude Code conversations?',
      answer: 'Open claude --resume from your shell or /resume inside a session. You can also browse the local JSONL files. CodeAgentSwarm brings conversation search into the same workspace as your terminals.',
    },
    {
      question: 'How do I resume a previous Claude Code conversation?',
      answer: 'Use "claude -c" to continue your most recent conversation, or "claude -r SESSION_ID" for a specific session. In CodeAgentSwarm, just click on any conversation in the history view to resume it.',
    },
    {
      question: 'Can I search through all my Claude Code conversations?',
      answer: 'Yes. The native picker supports filtering and previews. CodeAgentSwarm offers content search in its history view alongside your other agents.',
    },
    {
      question: 'Does Claude Code history work across different projects?',
      answer: 'Yes. The native picker can include other projects. CodeAgentSwarm provides project and agent filters in one desktop view.',
    },
    {
      question: 'How do I back up my Claude Code conversation history?',
      answer: 'Copy the ~/.claude/projects/ directory to your backup location. All conversations are local files, so standard backup methods work.',
    },
    {
      question: 'Can I transfer Claude Code history to a new computer?',
      answer: 'Back up the destination first, then transfer the projects folder privately, preserving project paths where possible. Sign in separately on the new computer. Avoid copying credentials or overwriting newer transcripts.',
    },
    {
      question: 'Does Claude Code history use a lot of disk space?',
      answer: 'Size depends on session length and tool output. Check the size of your projects folder before choosing backup storage; there is no useful universal size limit.',
    },
    {
      question: 'What is the difference between /resume and claude -c?',
      answer: 'Use /resume to choose a session. The claude -c command continues the latest conversation in the current directory.',
    },
    {
      question: 'Why did my Claude Code history disappear?',
      answer: 'Claude Code deletes transcripts older than 30 days by default. Add "cleanupPeriodDays" with a higher value to ~/.claude/settings.json to keep sessions longer. Already-deleted transcripts can only be recovered from a backup of ~/.claude/projects/.',
    },
    {
      question: 'How do I stop Claude Code from deleting old conversations?',
      answer: 'Set "cleanupPeriodDays" in ~/.claude/settings.json to a large number, for example 3650. This raises the retention window for future cleanup runs so your transcripts stay on disk.',
    },
  ],
}

export default guide
