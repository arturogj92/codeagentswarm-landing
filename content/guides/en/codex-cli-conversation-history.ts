import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'codex-cli-conversation-history',
    locale: 'en',
    title: 'How to find, resume and unarchive Codex CLI sessions',
    metaTitle: 'Codex CLI history | Resume missing and archived sessions',
    metaDescription: 'Find a missing Codex chat with resume --all. Include codex exec runs, check CODEX_HOME, unarchive a saved session by ID and choose the right working folder.',
    intro: `Run <code>codex resume</code> in your project to choose a saved conversation. If the list looks empty, run <code>codex resume --all</code> to include other folders. For a saved <code>codex exec</code> run, add <code>--include-non-interactive</code>.

<a href="#unarchive" class="text-neon-cyan hover:text-neon-purple transition-colors">Restore an archived session</a> · <a href="/en/guides/claude-code-history#session-finder" class="text-neon-cyan hover:text-neon-purple transition-colors">Find a test by its error</a>`,
    ctaText: 'To trace a fix across Codex and Claude Code, search the error in Conversation History and compare the two projects before reopening either chat.',
    ctaAgent: 'codex',
    highlightedWords: ['history', 'Codex CLI', 'resume'],
    publishedAt: '2026-06-24',
    updatedAt: '2026-12-30',
    alternateSlug: 'historial-conversaciones-codex',
    relatedSlug: 'claude-code-history',
  },
  sections: [
    {
      id: 'what-is-codex-history',
      title: 'Which Codex resume command should I use?',
      content: [
        {
          type: 'code',
          language: 'bash',
          code: 'codex resume',
        },
        {
          type: 'table',
          headers: ['Situation', 'Command'],
          rows: [
            ['Choose a chat in this folder', '<code>codex resume</code>'],
            ['Continue the latest here', '<code>codex resume --last</code>'],
            ['Show other working directories', '<code>codex resume --all</code>'],
            ['Include saved non-interactive runs too', '<code>codex resume --all --include-non-interactive</code>'],
            ['Open a known ID', '<code>codex resume SESSION_ID</code>'],
            ['Start a separate thread from that chat', '<code>codex fork SESSION_ID</code>'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Replace <code>SESSION_ID</code> with the saved ID. Avoid combining <code>--all</code> and <code>--last</code> if you have several repositories open. That can select the newest conversation from another folder without showing the picker.',
        },
        {
          type: 'paragraph',
          text: 'We checked the flags in Codex CLI 0.177.4 on Windows against the <a href="https://learn.chatgpt.com/docs/cli/reference#codex-resume" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex CLI reference</a>. If your version rejects a flag, compare <code>codex --version</code> and <code>codex resume --help</code> in the shell where you started the work.',
        },
      ],
    },
    {
      id: 'unarchive',
      title: 'How to unarchive a Codex session',
      content: [
        {
          type: 'paragraph',
          text: 'An archived thread can remain on disk even when the picker omits it. Check the original account and profile. Run <code>codex unarchive --help</code> to confirm your version supports the <a href="https://github.com/openai/codex/blob/main/codex-rs/cli/src/main.rs" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">unarchive command</a>.',
        },
        {
          type: 'paragraph',
          text: 'To move a specific archived session back to the active list, replace <code>SESSION_ID</code> below. A unique ID avoids confusion when two chats have the same title.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'codex unarchive SESSION_ID',
        },
        {
          type: 'paragraph',
          text: 'Wait for confirmation, then open it with <code>codex resume SESSION_ID</code>. If your CLI lacks this command, use the archive controls in the original app. Moving files by hand can leave the file and the session index out of sync.',
        },
      ],
    },
    {
      id: 'native-codex-history',
      title: 'Where Codex stores conversation history',
      content: [
        {
          type: 'paragraph',
          text: 'The <a href="https://learn.chatgpt.com/docs/reference/troubleshooting" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex storage documentation</a> lists two locations under <code>CODEX_HOME</code>. With the default profile they are <code>~/.codex/sessions</code> and <code>~/.codex/archived_sessions</code>. A prompt history file alone cannot restore the complete exchange.',
        },
        {
          type: 'paragraph',
          text: 'Check the profile path in each shell. This only prints the directory. On <a href="/en/guides/codex-cli-on-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Linux</a>, macOS or WSL, use the following command.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'printf \'%s\\n\' "${CODEX_HOME:-$HOME/.codex}"',
        },
        {
          type: 'paragraph',
          text: 'In <a href="/en/guides/codex-cli-on-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Windows PowerShell</a>, use this equivalent. An unset variable means the default in that environment.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: 'if ($env:CODEX_HOME) { $env:CODEX_HOME } else { Join-Path $HOME \'.codex\' }',
        },
        {
          type: 'heading',
          level: 3,
          id: 'the-problem',
          text: 'Why a saved session can still be missing',
        },
        {
          type: 'list',
          items: [
            'A shell in WSL and a native Windows shell may use different home directories. Run the picker in the one that created the session.',
            'A run on a remote host lives in that environment. Check where the original process ran.',
            'A run with <code>codex exec --ephemeral</code> intentionally skips session persistence. Adding a picker flag cannot bring back a session that was never saved.',
          ],
        },
      ],
    },
    {
      id: 'searchable-history-codeagentswarm',
      title: 'What CodeAgentSwarm can find in local Codex history',
      content: [
        {
          type: 'paragraph',
          text: 'We tested the Codex search reader from CodeAgentSwarm 2.6.0 with three synthetic JSONL transcripts on Windows. Each mentioned <code>shipping.cjs</code>. We set <code>CODEX_HOME</code> to a second profile and searched the message text.',
        },
        {
          type: 'table',
          headers: ['Test transcript', 'Found by the 2.6.0 reader'],
          rows: [
            ['<code>~/.codex/sessions/2026/12/30/</code>', 'Yes, by filename and fee'],
            ['<code>~/.codex/archived_sessions/</code>', 'No match'],
            ['Second profile’s <code>sessions/</code>', 'No match'],
          ],
        },
        {
          type: 'paragraph',
          text: 'This is a test of the local reader in that version. A missing result there does not establish that Codex deleted your chat. Check the original profile with the CLI first.',
        },
      ],
    },
    {
      id: 'how-to-open-history',
      title: 'How to find a test when you forgot the session title',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'full-text-search',
          text: 'Search for the value that failed',
        },
        {
          type: 'paragraph',
          text: 'In the <a href="/en/guides/claude-code-history#session-finder" class="text-neon-cyan hover:text-neon-purple transition-colors">sample conversation search</a>, type <code>490</code>. The matching Codex message shows a shipping fee on an order that should ship for free.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'filter-by-project',
          text: 'Read the project and working folder',
        },
        {
          type: 'paragraph',
          text: 'Open Conversation History in the top toolbar. Filter by Codex and project. Confirm that the folder contains the failing test before asking for a fix.',
        },
        {
          type: 'image',
          alt: 'Conversation History control in the workspace toolbar',
          src: '/images/guides/history-button-current.webp',
          caption: 'Start with the desktop toolbar to search available local sessions.',
          size: 'full',
        },
        {
          type: 'heading',
          level: 3,
          id: 'across-agents',
          text: 'Compare the conversation that fixed it',
        },
        {
          type: 'paragraph',
          text: 'Clear the agent filter and look for the file. The <a href="/en/guides/ai-cli-agent-swarm#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">three-test example</a> shows how Codex can report a real failure while Claude Code has already fixed it in another worktree.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'resume-any-terminal',
          text: 'Choose a session to resume',
        },
        {
          type: 'paragraph',
          text: 'Review the matching messages, then select an available opening mode in the <a href="/en/guides/codex-gui" class="text-neon-cyan hover:text-neon-purple transition-colors">desktop workspace</a>. To continue from a shell instead, use the ID with <code>codex resume</code>.',
        },
      ],
    },
    {
      id: 'resume-a-codex-conversation',
      title: 'Which folder will Codex reopen?',
      content: [
        {
          type: 'paragraph',
          text: 'If the saved and current directories differ, Codex can ask which one to use. Check your <code>tui.resume_cwd</code> preference or an explicit <code>--cd</code> if the prompt never appears. Confirm the directory and branch before requesting changes.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `git rev-parse --show-toplevel
git status --short --branch`,
        },
        {
          type: 'heading',
          level: 3,
          id: 'why-history-matters',
          text: 'When to fork the conversation',
        },
        {
          type: 'paragraph',
          text: 'Use <code>codex fork SESSION_ID</code> to try another explanation while keeping the first thread intact. For independent file edits, prepare separate working directories as in the <a href="/en/guides/run-multiple-codex-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">parallel Codex sessions guide</a>.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'native-vs-codeagentswarm',
          text: 'When the CLI is enough',
        },
        {
          type: 'paragraph',
          text: 'If you know the ID, go straight to the CLI. A shared history helps when testing and implementation happened in different chats or when <a href="/en/guides/codex-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">several agents</a> worked on the same error.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does codex resume --all include archived sessions?',
      answer: 'The flag removes the working-directory filter. Use the archive controls or codex unarchive on a supported version to restore a saved archived thread.',
    },
    {
      question: 'Why is my codex exec run missing from resume?',
      answer: 'Try codex resume --all --include-non-interactive in the original environment. An ephemeral run has no saved session to select.',
    },
    {
      question: 'Can I resume two chats without mixing edits?',
      answer: 'The conversations keep separate context. If they edit the same working directory, they can still change the same files. Use separate worktrees to isolate the edits.',
    },
  ],
}

export default guide
