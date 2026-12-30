import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'claude-code-history-complete-guide',
    locale: 'en',
    title: 'How to list, find and resume Claude Code sessions',
    metaTitle: 'Claude Code history | List, resume and unarchive sessions',
    metaDescription: 'Find archived Claude Code sessions in the terminal, Desktop or web. Check worktrees, search local JSONL files and understand the 30-day cleanup.',
    intro: `Run <code>claude --resume</code> or type <code>/resume</code> inside Claude Code. If a conversation is missing, widen the project filter with Ctrl+A. If the picker shows the archive shortcuts, press Ctrl+S to reveal archived sessions and Ctrl+E on the archived row to bring it back.

<a href="#archived-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">Find archived sessions</a> · <a href="#the-problem" class="text-neon-cyan hover:text-neon-purple transition-colors">Search by filename</a> · <a href="#history-deleted-after-30-days" class="text-neon-cyan hover:text-neon-purple transition-colors">Check retention</a>`,
    ctaText: 'If you remember an error but have several agents open, use Conversation History in CodeAgentSwarm to compare the matching messages.',
    ctaAgent: 'claude-code',
    highlightedWords: ['history', 'Claude Code', 'conversations'],
    publishedAt: '2026-04-15',
    updatedAt: '2026-12-30',
    alternateSlug: 'guia-completa-historial-claude-code',
    relatedSlug: 'claude-code-history',
  },
  sections: [
    {
      id: 'list-all-sessions',
      title: 'How to list Claude Code sessions across projects',
      content: [
        {
          type: 'paragraph',
          text: 'Open the <a href="https://code.claude.com/docs/en/sessions#use-the-session-picker" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">session picker</a> in the directory where you first asked the question. Type a title or a few words to filter the list. An empty list here can mean you opened a second copy of the repository.',
        },
        {
          type: 'table',
          headers: ['What you need', 'In the terminal'],
          rows: [
            ['Saved sessions in this folder', '<code>claude --resume</code>'],
            ['Other worktrees in this repository', 'Ctrl+W when shown'],
            ['All projects on this machine', 'Ctrl+A'],
            ['Toggle the current branch filter', 'Ctrl+B'],
            ['Read before resuming', 'Space on a result'],
            ['Running background sessions', '<code>claude agents</code>'],
          ],
        },
        {
          type: 'paragraph',
          text: 'To skip the picker, use <code>claude -c</code> for the most recent eligible conversation here or <code>claude --resume SESSION_ID</code> for a known ID. A saved run from <code>claude -p</code>, the Agent SDK or an initial <code>/loop</code> can be absent from the picker and still open by ID.',
        },
        {
          type: 'paragraph',
          text: 'Unsure whether Claude Code or Codex wrote the message? <a href="/en/guides/claude-code-history#session-finder" class="text-neon-cyan hover:text-neon-purple transition-colors">Try a filename across five sample conversations</a> before searching every project by hand.',
        },
      ],
    },
    {
      id: 'archived-sessions',
      title: 'Where are archived Claude Code sessions?',
      content: [
        {
          type: 'paragraph',
          text: 'Start where you archived the session. Each interface has its own way to show hidden conversations.',
        },
        {
          type: 'list',
          items: [
            '<strong>Terminal.</strong> In <code>claude --resume</code>, look for the <a href="https://code.claude.com/docs/en/sessions#archive-a-session" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">archive controls</a>. If shown, use Ctrl+S, highlight the archived row and press Ctrl+E. Check the row first. The same key archives an active conversation.',
            '<strong>Claude Desktop.</strong> In the <a href="https://code.claude.com/docs/en/desktop" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Code tab</a>, use <strong>Group and sort</strong>, <strong>View all</strong>, then <strong>Archived</strong>. Open the session and choose <strong>Unarchive</strong>. Other layouts offer <strong>Archived</strong> under <strong>Active</strong> or the status filter.',
            '<strong>Web.</strong> Sign in to the original workspace, open <a href="https://claude.ai/code/sessions?surface=archived" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">archived Code sessions</a> and choose <strong>Unarchive</strong> from the conversation menu.',
          ],
        },
        {
          type: 'paragraph',
          text: 'If the terminal does not show either shortcut, skip those keys. Check the original profile and the saved transcript below. Archiving hides a conversation, but the normal terminal retention rules still apply.',
        },
      ],
    },
    {
      id: 'where-history-is-stored',
      title: 'Where Claude Code stores local history',
      content: [
        {
          type: 'paragraph',
          text: 'The default transcript path is <code>~/.claude/projects/&lt;project&gt;/&lt;session-id&gt;.jsonl</code>. Claude derives the project folder from the working path. On <a href="/en/guides/claude-code-on-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Windows</a>, check <code>$HOME\\.claude\\projects</code> in PowerShell. A WSL home directory can contain a separate history.',
        },
        {
          type: 'paragraph',
          text: 'If you use <a href="/en/guides/multiple-claude-code-accounts" class="text-neon-cyan hover:text-neon-purple transition-colors">separate profiles</a>, check <code>CLAUDE_CONFIG_DIR</code> in the original shell. Its <code>projects</code> subfolder replaces the default. The separate <code>history.jsonl</code> at the profile root helps recall prompts with Ctrl+R. It cannot reconstruct the replies.',
        },
      ],
    },
    {
      id: 'the-problem',
      title: 'Find a session by filename without printing messages',
      content: [
        {
          type: 'paragraph',
          text: 'Suppose you remember <code>shipping.cjs</code> but the picker has no useful title. These read-only searches print matching file paths. Use a distinctive literal from your conversation. The first example uses ripgrep on macOS, Linux or WSL.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `root="\${CLAUDE_CONFIG_DIR:-$HOME/.claude}/projects"
rg --files-with-matches --fixed-strings --max-depth 2 \\
  --glob '*.jsonl' --glob '!*.orphaned-*.jsonl' -- 'shipping.cjs' "$root"`,
        },
        {
          type: 'paragraph',
          text: 'In Windows PowerShell, use the built-in text search.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `$root = if ($env:CLAUDE_CONFIG_DIR) { $env:CLAUDE_CONFIG_DIR } else { Join-Path $HOME '.claude' }
Get-ChildItem -Path (Join-Path $root 'projects\\*\\*.jsonl') -File |
  Where-Object { $_.Name -notlike '*.orphaned-*.jsonl' } |
  Select-String -List -SimpleMatch -CaseSensitive -Pattern 'shipping.cjs' |
  Select-Object -ExpandProperty Path`,
        },
        {
          type: 'paragraph',
          text: 'These examples look at the main transcript level. They skip nested agent logs. A match can come from tool output or a pasted diff. Inspect the result privately. Project names and paths can also be sensitive.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'why-history-matters',
          text: 'What if the ID returns “No conversation found”?',
        },
        {
          type: 'paragraph',
          text: 'Run <code>claude --resume SESSION_ID</code> in the original folder, replacing the placeholder with the filename without <code>.jsonl</code>. A duplicate ID under two other projects can make the lookup ambiguous. For a known transcript, pass its quoted absolute path to <code>claude --resume</code> as described in <a href="https://code.claude.com/docs/en/sessions" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Anthropic’s session guide</a>.',
        },
      ],
    },
    {
      id: 'history-deleted-after-30-days',
      title: 'Is history deleted after 30 days?',
      content: [
        {
          type: 'paragraph',
          text: 'The default terminal cleanup makes old transcripts eligible for removal after 30 days, including archived ones. Claude Desktop normally keeps sessions started or last continued in its Code tab without an age limit. Desktop settings and managed policies can change that. Check the <a href="https://code.claude.com/docs/en/claude-directory#application-data" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">retention rules</a> for your setup.',
        },
        {
          type: 'paragraph',
          text: 'If your policy allows 90 days, merge this setting into the existing <code>settings.json</code> in your profile. Keep the other settings. Zero is invalid. Extending the window only affects future cleanups.',
        },
        {
          type: 'code',
          language: 'json',
          code: `{
  "cleanupPeriodDays": 90
}`,
        },
      ],
    },
    {
      id: 'backup-and-restore',
      title: 'Back up a session before changing machines',
      content: [
        {
          type: 'list',
          items: [
            'For a readable copy, use <code>/export</code> inside the session. Keep it private. An exported conversation is for reading. Resuming requires the saved session data.',
            'Close the relevant sessions. Back up the profile’s <code>projects</code> folder with its subdirectories to a protected location. Tool output and source code may be present.',
            'Preserve the current files before restoring any missing ones to their original paths. Avoid overwriting a newer session. Check the project and run <code>claude --resume</code>. Without a transcript or backup, changing the retention setting cannot recover a deleted chat.',
          ],
        },
      ],
    },
    {
      id: 'better-way-codeagentswarm',
      title: 'If you remember the bug but not the agent',
      content: [
        {
          type: 'paragraph',
          text: 'Try the <a href="/en/guides/claude-code-history#session-finder" class="text-neon-cyan hover:text-neon-purple transition-colors">interactive history example</a>. Three conversations mention the same file. Only one records the failing test.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'search-any-conversation',
          text: 'Start with a distinctive error',
        },
        {
          type: 'paragraph',
          text: 'Open Conversation History in CodeAgentSwarm and search for the filename or error across the available local messages.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'visual-history-by-project',
          text: 'Check the project',
        },
        {
          type: 'image',
          alt: 'History filtered to one project in a list of sample sessions',
          src: '/images/guides/history-filter-current.webp',
          caption: 'Select a project to exclude unrelated matches.',
          size: 'full',
        },
        {
          type: 'heading',
          level: 3,
          id: 'cross-project-search',
          text: 'Look in another project or agent',
        },
        {
          type: 'paragraph',
          text: 'If there is no match, clear the project filter. You might have put the reproduction in a different repository. Check the native history for <a href="/en/guides/codex-cli-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex</a>, <a href="/en/guides/opencode-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode</a> or <a href="/en/guides/cursor-cli-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor</a> if a session is missing.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'resume-one-click',
          text: 'Read the last message before you reopen',
        },
        {
          type: 'paragraph',
          text: 'Check whether the agent actually ran the test. Choose an available CLI or Chat option only if you need to continue the work.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'resume-mode-on-open',
          text: 'Check the active directory',
        },
        {
          type: 'paragraph',
          text: 'If the original worktree is gone, Claude Code can resume in the current folder. Run <code>git status --short --branch</code> before requesting edits, especially with <a href="/en/guides/run-multiple-claude-code-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">parallel sessions</a>.',
        },
      ],
    },
    {
      id: 'tips-for-better-history',
      title: 'Give the next session a searchable name',
      content: [
        {
          type: 'paragraph',
          text: 'Inside Claude Code, use <code>/rename shipping-threshold</code>. Later run <code>claude --resume shipping-threshold</code> in that repository. To explore a second approach with a separate session ID, add <code>--fork-session</code>. The files still share the same working directory.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'What is the difference between /resume and claude -c?',
      answer: 'Use /resume inside Claude Code to choose a saved session. Use claude -c from the terminal to continue the latest eligible conversation in the current directory.',
    },
    {
      question: 'Why do I see prompts in history.jsonl but no session?',
      answer: 'Prompt recall and session transcripts are separate. Check the projects folder of the profile you used. If transcript saving was disabled, the prompt alone cannot restore the replies.',
    },
    {
      question: 'Can I resume a Claude Code session by ID from another folder?',
      answer: 'Yes, if Claude Code can locate a unique saved transcript. It checks the current project and worktrees first. If more than one other project contains the ID, return to the original project or use the transcript’s absolute path.',
    },
    {
      question: 'Does archiving keep a terminal session forever?',
      answer: 'No. The archive hides a session from the normal list. Terminal cleanup can still remove it. Keep a protected backup of any transcript you need to retain.',
    },
  ],
}

export default guide
