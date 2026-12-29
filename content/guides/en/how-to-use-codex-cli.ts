import type { Guide } from '../types'

const link = 'text-neon-cyan hover:text-neon-purple transition-colors'

export const guide: Guide = {
  meta: {
    slug: 'how-to-use-codex-cli',
    locale: 'en',
    title: 'How to Install and Use Codex CLI on Windows, Mac and Linux',
    metaTitle: 'Install OpenAI Codex CLI on Windows, Mac and Linux (2026)',
    metaDescription: 'Install Codex CLI with the right command for Windows, Mac or Linux, sign in with ChatGPT and run your first task. Daily commands, updates and common errors.',
    intro: `Codex CLI is OpenAI's coding agent for the terminal. It reads your project, edits files and runs commands on your own computer. On macOS and Linux you install it with "curl -fsSL https://chatgpt.com/codex/install.sh | sh". Windows has its own PowerShell command. Then you type "codex" inside a project folder and sign in with ChatGPT.

This guide has the install command for each system, the first session step by step and a way to write requests that Codex can finish. It also covers permissions, the commands you will use every day, updates and the problems that appear after installing.

Windows, Mac and Linux have their own guides too, with the details of each system. The links are next to the commands.`,
    ctaText: 'CodeAgentSwarm runs your Codex CLI on Windows, macOS and Linux. Download it free and see all your Codex sessions in one window, with their status, notifications and searchable history.',
    ctaAgent: 'codex',
    highlightedWords: ['Codex CLI'],
    publishedAt: '2026-12-29',
    updatedAt: '2026-12-29',
    alternateSlug: 'como-usar-codex-cli',
    relatedSlug: 'codex-gui',
  },
  sections: [
    {
      id: 'install',
      title: 'Quick answer: install Codex CLI',
      content: [
        {
          type: 'callout',
          variant: 'tip',
          content: 'Quick answer: run the command for your system, open a new terminal window and type <code>codex</code> inside a project folder. You do not need Node.js.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `# macOS, Linux and WSL
curl -fsSL https://chatgpt.com/codex/install.sh | sh`,
        },
        {
          type: 'code',
          language: 'powershell',
          code: `# Windows, from a new PowerShell window
powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"`,
        },
        {
          type: 'paragraph',
          text: 'You can also use a package manager. All of them install the same program, so choose one method and stay with it.',
        },
        {
          type: 'table',
          headers: ['System', 'Package manager', 'Guide for that system'],
          rows: [
            ['Windows', '<code>winget install OpenAI.Codex</code>', '<a href="/en/guides/codex-cli-on-windows" class="' + link + '">Codex CLI on Windows and WSL</a>'],
            ['macOS', '<code>brew install --cask codex</code>', '<a href="/en/guides/codex-cli-on-mac" class="' + link + '">Codex CLI on Mac</a>'],
            ['Linux', '<code>npm install -g @openai/codex</code>', '<a href="/en/guides/codex-cli-on-linux" class="' + link + '">Codex CLI on Linux</a>'],
          ],
          caption: 'The npm command works on the three systems if you already have Node.js.',
        },
        {
          type: 'paragraph',
          text: 'The two scripts, npm and Homebrew come from <a href="https://learn.chatgpt.com/docs/codex/cli" target="_blank" rel="noopener noreferrer" class="' + link + '">OpenAI\'s Codex CLI page</a>, checked on December 29, 2026. That page does not mention winget, but the <code>OpenAI.Codex</code> package comes from OpenAI\'s own release process and had the latest version that day (0.180.0).',
        },
      ],
    },
    {
      id: 'sign-in',
      title: 'Sign in with ChatGPT or an API key',
      content: [
        {
          type: 'paragraph',
          text: 'The first time you run <code>codex</code>, choose <strong>Sign in with ChatGPT</strong> and finish in the browser. What you use counts towards your ChatGPT plan. The <a href="/en/guides/codex-plans-and-pricing" class="' + link + '">Codex pricing guide</a> compares the plans and their limits.',
        },
        {
          type: 'table',
          headers: ['Command', 'What it does'],
          rows: [
            ['<code>codex login</code>', 'Opens the browser to sign in'],
            ['<code>codex login --device-auth</code>', 'Gives you a link and a code, for servers and SSH. It is in beta, and you have to enable it first in your ChatGPT security settings'],
            ['<code>codex login status</code>', 'Tells you whether you are signed in'],
            ['<code>codex logout</code>', 'Signs you out'],
          ],
          caption: 'Sign-in commands in Codex CLI.',
        },
        {
          type: 'paragraph',
          text: 'With an OpenAI API key, you pay for what you use. Save the key in the <code>OPENAI_API_KEY</code> variable and give it to Codex this way on macOS or Linux. The key itself does not appear in the command:',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'printenv OPENAI_API_KEY | codex login --with-api-key',
        },
        {
          type: 'paragraph',
          text: 'OpenAI\'s <a href="https://learn.chatgpt.com/docs/auth" target="_blank" rel="noopener noreferrer" class="' + link + '">authentication page</a> covers company workspaces and access tokens.',
        },
      ],
    },
    {
      id: 'first-session',
      title: 'Your first session, step by step',
      content: [
        {
          type: 'paragraph',
          text: 'Open Codex in a project that uses Git. In a folder with Git, Codex suggests permissions to edit files there. In a folder without it, it suggests reading only. Commit your work before you start, so you can see and undo every change.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `cd my-project
git status
codex`,
        },
        {
          type: 'list',
          items: [
            'Start with a question that changes nothing, such as <code>Tell me about this project</code>. You will see which files Codex opens and which commands it runs.',
            'Type <code>/init</code>. Codex writes a draft of <code>AGENTS.md</code>, the file with the instructions for this project: how to build it, how to test it and what to avoid. Correct the draft, because Codex reads that file in every session.',
            'Ask for one small change. Then type <code>/diff</code> to see exactly what it edited.',
            'Type <code>/exit</code> to leave. The chat is saved, and <code>codex resume</code> opens it again.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          id: 'write-a-request',
          text: 'Write a request that Codex can finish',
        },
        {
          type: 'paragraph',
          text: 'OpenAI <a href="https://learn.chatgpt.com/guides/best-practices" target="_blank" rel="noopener noreferrer" class="' + link + '">recommends four parts</a>: the goal, the context, the constraints and what must be true when the work is done. For example:',
        },
        {
          type: 'code',
          language: 'text',
          code: `Add a "Forgot password" link to the login page.
Context: the page is @src/pages/login.tsx and the emails are in @src/lib/mail.ts
Constraints: no new dependencies
Done when: npm test passes and there is a test for the new link`,
        },
        {
          type: 'paragraph',
          text: 'Type <code>@</code> to search for a file and add its path. If the task is large or hard to describe, begin with <code>/plan</code>. Codex studies the code, asks you questions and proposes the steps before it edits anything.',
        },
      ],
    },
    {
      id: 'permissions',
      title: 'What Codex can do without asking you',
      content: [
        {
          type: 'paragraph',
          text: 'With the usual permissions, Codex can read files, edit your project folder and run commands there. It needs approval to edit anything outside that folder or to use the internet.',
        },
        {
          type: 'paragraph',
          text: 'Who gives that approval changed on December 23, 2026. Since version 0.180.0, a separate AI reviewer answers those requests by default when you use these permissions with OpenAI\'s own service. To answer them yourself, add this line at the top of <code>~/.codex/config.toml</code>:',
        },
        {
          type: 'code',
          language: 'toml',
          code: 'approvals_reviewer = "user"',
        },
        {
          type: 'paragraph',
          text: 'Type <code>/permissions</code> to change what Codex can do during a session. Read Only is a good choice while you only want to ask questions. The <a href="/en/guides/codex-yolo-mode" class="' + link + '">Codex auto mode guide</a> explains every mode and the risks of <code>--yolo</code>.',
        },
      ],
    },
    {
      id: 'commands',
      title: 'Codex CLI commands worth knowing',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'terminal-commands',
          text: 'Commands for your terminal',
        },
        {
          type: 'table',
          headers: ['Command', 'What it does'],
          rows: [
            ['<code>codex "explain this error"</code>', 'Opens a session with a first message'],
            ['<code>codex resume</code>', 'Lists your saved chats. Add <code>--last</code> to continue the most recent one in this folder'],
            ['<code>codex fork</code>', 'Copies a saved chat into a new one, to try something different'],
            ['<code>codex exec "run the tests"</code>', 'Does one task without opening the interface, for scripts and CI'],
            ['<code>codex review --uncommitted</code>', 'Reviews the changes you have not committed yet'],
            ['<code>codex mcp</code>', 'Manages the external tools you connect through MCP'],
            ['<code>codex doctor</code>', 'Checks the install, the configuration, the sign-in and Git'],
          ],
          caption: 'Commands you run before or after a session.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'slash-commands',
          text: 'Commands inside a session',
        },
        {
          type: 'table',
          headers: ['Command', 'What it does'],
          rows: [
            ['<code>/model</code>', 'Changes the model and how much it reasons'],
            ['<code>/permissions</code>', 'Changes what Codex can do without approval'],
            ['<code>/plan</code>', 'Prepares a plan before editing'],
            ['<code>/diff</code>', 'Shows the changes in your files, including new files'],
            ['<code>/review</code>', 'Looks for problems in your changes'],
            ['<code>/status</code>', 'Shows the model, the permissions and the context you have left'],
            ['<code>/usage</code>', 'Shows how many tokens your ChatGPT account has used'],
            ['<code>/compact</code>', 'Summarizes a long chat to free up context'],
            ['<code>/new</code>', 'Starts a new chat without leaving Codex'],
          ],
          caption: 'Slash commands, from OpenAI\'s command reference. Checked December 29, 2026.',
        },
        {
          type: 'paragraph',
          text: 'You can also write while Codex works. Enter sends a correction to the current task, and Tab saves the message for the next one. With an empty box, press Esc twice to edit your previous message. A line that starts with <code>!</code> runs a command of your own. The <a href="https://learn.chatgpt.com/docs/developer-commands?surface=cli" target="_blank" rel="noopener noreferrer" class="' + link + '">full command reference</a> has the rest.',
        },
      ],
    },
    {
      id: 'update',
      title: 'Update Codex CLI',
      content: [
        {
          type: 'table',
          headers: ['How you installed it', 'How to update it'],
          rows: [
            ['Script on macOS, Linux or WSL', '<code>curl -fsSL https://chatgpt.com/codex/install.sh | sh</code>'],
            ['Script on Windows', '<code>powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"</code>'],
            ['winget', '<code>winget upgrade OpenAI.Codex</code>'],
            ['Homebrew', '<code>brew upgrade --cask codex</code>'],
            ['npm', '<code>npm install -g @openai/codex@latest</code>'],
          ],
          caption: 'Update Codex with the same method you used to install it.',
        },
        {
          type: 'paragraph',
          text: 'There is also <code>codex update</code>, which chooses the right method for you if you installed Codex with the script, npm or Homebrew. It does not cover winget. To see the version you have, run <code>codex --version</code>.',
        },
      ],
    },
    {
      id: 'troubleshooting',
      title: 'Common problems after installing',
      content: [
        {
          type: 'list',
          items: [
            '<strong>"command not found" or "codex is not recognized":</strong> open a new terminal window. If the message stays, the install folder is not on your PATH. The guides for <a href="/en/guides/codex-cli-on-windows" class="' + link + '">Windows</a>, <a href="/en/guides/codex-cli-on-mac" class="' + link + '">Mac</a> and <a href="/en/guides/codex-cli-on-linux" class="' + link + '">Linux</a> explain how to fix it.',
            '<strong>An old version keeps opening:</strong> you may have two copies, for example one from npm and one from the script. <code>which -a codex</code> lists them on macOS and Linux, and <code>where.exe codex</code> does it on Windows. Remove one.',
            '<strong>The browser does not return to the terminal:</strong> it happens over SSH and sometimes in WSL. Use <code>codex login --device-auth</code>.',
            '<strong>Codex does not open after an update:</strong> look for <code>approval_policy = "untrusted"</code> in <code>~/.codex/config.toml</code> and delete that line. OpenAI retired the setting, and it can stop Codex from starting.',
            '<strong>Anything else:</strong> run <code>codex doctor</code>. Its report tells you which part is failing.',
          ],
        },
      ],
    },
    {
      id: 'several-sessions',
      title: 'Run several Codex sessions at once',
      content: [
        {
          type: 'paragraph',
          text: 'Every terminal where you open <code>codex</code> is its own session, so one can fix a bug while another writes tests. If two of them work on the same project, start each one with <code>codex --worktree</code>. Codex then gives it a separate copy of the files.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm in List mode with agents, statuses, current activities and project shortcuts',
          src: '/images/guides/workspace-list.webp',
          caption: 'CodeAgentSwarm List view: each session shows its agent, status and current activity. Sample tasks shown.',
        },
        {
          type: 'paragraph',
          text: '<a href="/en" class="' + link + '">CodeAgentSwarm</a> is a desktop app for Windows, macOS and Linux that opens your Codex CLI in as many sessions as you need, all in one window. You see which one is working, which one has finished and which one needs an answer. Claude Code and other agents can work next to Codex in the same window.',
        },
        {
          type: 'paragraph',
          text: 'Next steps: <a href="/en/guides/run-multiple-codex-sessions" class="' + link + '">run multiple Codex sessions</a>, <a href="/en/guides/codex-cli-conversation-history" class="' + link + '">find and resume old chats</a>, or <a href="/en/guides/schedule-codex" class="' + link + '">run Codex on a schedule</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'How do I install Codex CLI?',
      answer: 'On macOS and Linux, run "curl -fsSL https://chatgpt.com/codex/install.sh | sh". On Windows, open PowerShell and run "winget install OpenAI.Codex" or OpenAI\'s PowerShell script. Then open a new terminal, type "codex" in your project folder and sign in with ChatGPT.',
    },
    {
      question: 'How do I run Codex in the terminal?',
      answer: 'Go to your project folder with cd and type "codex". You can add the first message in the same line, as in codex "explain this project". To do one task without opening the interface, use "codex exec".',
    },
    {
      question: 'Do I need Node.js to install Codex CLI?',
      answer: 'No. Node.js is only for the npm install. OpenAI\'s scripts, winget and Homebrew install a program that works without it.',
    },
    {
      question: 'Can I install Codex with winget, apt or snap?',
      answer: 'With winget, yes: run "winget install OpenAI.Codex". OpenAI does not list an apt or snap package. The codex snap that Ubuntu may suggest has a different publisher, and its stable version was from March 2026 when we checked. On Linux, use OpenAI\'s script.',
    },
    {
      question: 'Can I use Codex CLI with an API key?',
      answer: 'Yes. Save the key in the OPENAI_API_KEY variable and run "printenv OPENAI_API_KEY | codex login --with-api-key" on macOS or Linux. You then pay OpenAI for what you use, separately from a ChatGPT plan.',
    },
    {
      question: 'How do I update Codex CLI?',
      answer: 'Run "codex update" if you installed it with OpenAI\'s script, npm or Homebrew. With winget, run "winget upgrade OpenAI.Codex". "codex --version" shows the version you have.',
    },
    {
      question: 'How do I continue a previous Codex session?',
      answer: 'Run "codex resume" and choose a chat, or "codex resume --last" for the most recent one in that folder. Add --all to look for chats in every folder.',
    },
    {
      question: 'Can I run several Codex sessions at the same time?',
      answer: 'Yes. Each terminal with Codex is a separate session. CodeAgentSwarm shows them in one window on Windows, macOS and Linux, with the status of each session, notifications and searchable history.',
    },
  ],
}

export default guide
