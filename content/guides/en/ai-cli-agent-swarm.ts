import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'ai-cli-agent-swarm',
    locale: 'en',
    title: 'Run Claude Code and Codex together in one repository',
    metaTitle: 'Run Claude Code and Codex together with Git worktrees',
    metaDescription: 'Give Claude Code the fix and Codex the tests. Run a small Git example, see why one test fails in isolation and review both changes before merging.',
    intro: `If Claude Code edits a file and Codex reviews the result, let Codex read the finished change. If both agents need to write at once, give them separate Git worktrees from the same commit.

<a href="#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">Try the three shipping tests</a> to see the difference. One agent fixes a fee, the other proves the exact order value that used to break it. Git and Node.js are enough to reproduce the result by hand.`,
    ctaText: 'Open Claude Code and Codex in separate sessions in CodeAgentSwarm. Check each working folder and review both diffs from the same window.',
    ctaAgent: 'multi',
    highlightedWords: ['Claude Code', 'Codex'],
    publishedAt: '2026-06-07',
    updatedAt: '2026-12-29',
    relatedSlug: 'git-worktrees-for-ai-coding-agents',
    alternateSlug: 'enjambre-de-agentes-cli-ia',
  },
  sections: [
    {
      id: 'claude-and-codex-together',
      title: 'Should the two agents share a folder?',
      content: [
        {
          type: 'table',
          headers: ['Task', 'How to split it'],
          rows: [
            ['One writes, one reviews', 'Let the first finish. Give the reviewer the commit ID and ask for findings only. An uncommitted edit in another worktree is invisible to the reviewer.'],
            ['Both write independently', 'Agree on a small contract, then <a href="/en/guides/git-worktrees-for-ai-coding-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">create a Git worktree for each writer</a>. Give each agent a different file and a test it can run.'],
            ['Both need to change the same function', 'Choose one writer. Ask the other for edge cases or a competing patch on a separate branch. Review the alternatives before picking one.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'In CodeAgentSwarm, open the project, create a Claude Code session and a Codex session, then check the selected folder in each. The app runs on macOS, Windows and Linux. You still need access to each provider. For the individual controls, see <a href="/en/guides/codex-gui" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex in a desktop workspace</a> and how to tell <a href="/en/guides/claude-code-dashboard" class="text-neon-cyan hover:text-neon-purple transition-colors">which session needs an answer</a>.',
        },
        {
          type: 'paragraph',
          text: 'If you prefer to give one instruction, <a href="/en/guides/ai-coding-agent-coordinator#start-a-coordinator" class="text-neon-cyan hover:text-neon-purple transition-colors">start a project coordinator</a> and name both agents. Specify the files each may edit and ask it to bring back the two diffs for review. If you are still choosing a tool, <a href="/en/guides/best-tools-to-run-multiple-ai-coding-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">compare workspaces for coding agents</a>.',
        },
      ],
    },
    {
      id: 'shipping-lab',
      title: 'Try the two branches before merging',
      content: [
        {
          type: 'paragraph',
          text: 'Orders below 50 cost 4.90 to ship. Delivery is free for 50 or more. Claude Code changes the condition in one folder and Codex writes tests in another. Choose a snapshot to compare the fee in cents.',
        },
        {
          type: 'demo',
          demo: 'shipping',
          caption: 'Local simulation of the files below. It runs no terminal commands and needs no account.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'run-locally',
          text: 'Run the example with Git and Node.js',
        },
        {
          type: 'paragraph',
          text: 'Use Git 2.28 or later with a configured Git identity and Node.js 22. Start in an empty folder outside your projects. The commands work in PowerShell and Bash.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `git init -b main shipping-lab
cd shipping-lab`,
        },
        {
          type: 'paragraph',
          text: 'Save this line as <code>shipping.cjs</code> in <code>shipping-lab</code>.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: 'module.exports = cents => cents > 5000 ? 0 : 490',
        },
        {
          type: 'paragraph',
          text: 'Commit the bug and create two sibling folders. Each starts with the same version of the file.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `git add shipping.cjs
git commit -m baseline
git worktree add -b lab/fix ../shipping-fix HEAD
git worktree add -b lab/tests ../shipping-tests HEAD
git worktree list`,
        },
        {
          type: 'heading',
          level: 3,
          id: 'two-assignments',
          text: 'Give each agent one file',
        },
        {
          type: 'paragraph',
          text: 'Open the two folders as projects in CodeAgentSwarm or start the CLIs in separate terminals. Use those existing folders without creating extra worktrees. Run <code>git branch --show-current</code> in each one. The branch names should be <code>lab/fix</code> and <code>lab/tests</code>.',
        },
        {
          type: 'list',
          items: [
            'In <code>shipping-fix</code>, ask Claude Code to change only <code>shipping.cjs</code>. Shipping is free at 5,000 cents and above. Keep the existing fee below the threshold. Leave the change uncommitted.',
            'In <code>shipping-tests</code>, ask Codex to create only <code>shipping.test.cjs</code> with three Node tests. Check that 4,999, 5,000 and 5,001 cents cost 490, 0 and 0 respectively. Report any failure. Leave the function alone and do not commit.',
          ],
        },
        {
          type: 'paragraph',
          text: 'For an exact replay, put the following line in <code>shipping-fix/shipping.cjs</code> and the second block in <code>shipping-tests/shipping.test.cjs</code>. These are the reference files for the results below.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: 'module.exports = cents => cents >= 5000 ? 0 : 490',
        },
        {
          type: 'code',
          language: 'javascript',
          code: `const test = require('node:test')
const assert = require('node:assert/strict')
const fee = require('./shipping.cjs')

for (const [cents, expected] of [[4999, 490], [5000, 0], [5001, 0]]) {
  test(String(cents), () => assert.equal(fee(cents), expected))
}`,
        },
        {
          type: 'heading',
          level: 3,
          id: 'verify-both-branches',
          text: 'Check both changes from the original folder',
        },
        {
          type: 'paragraph',
          text: 'Stay in <code>shipping-lab</code> for the remaining commands. The tests file is new, so an ordinary <code>git diff</code> would miss it. Stage that one file and read the staged diff. Check the code before running it.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `git -C ../shipping-fix diff -- shipping.cjs
git -C ../shipping-tests add shipping.test.cjs
git -C ../shipping-tests diff --cached -- shipping.test.cjs`,
        },
        {
          type: 'paragraph',
          text: 'If both diffs match the assignments, commit each one in its own folder. Bring only the tests into the main branch first.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `git -C ../shipping-tests commit -m boundary-tests
git -C ../shipping-fix add shipping.cjs
git -C ../shipping-fix commit -m inclusive-threshold
git merge --ff-only lab/tests`,
        },
        {
          type: 'code',
          language: 'shell',
          code: 'node --test shipping.test.cjs',
        },
        {
          type: 'paragraph',
          text: 'Two tests pass. The 5,000 case fails with <code>490 !== 0</code>. That failure proves the test catches the original bug. If all three already pass, check whether the tests branch also changed the function.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `git merge --no-edit lab/fix
node --test shipping.test.cjs`,
        },
        {
          type: 'paragraph',
          text: 'Now all three pass. The tests folder still has the old version of the function. Rerunning there would give you the old failure. Check the combined result in <code>shipping-lab</code>, then close the two sessions and remove the clean worktrees.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `git worktree remove ../shipping-fix
git worktree remove ../shipping-tests`,
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'We checked this example on Windows with Git 2.51.2 and Node.js 22.14.0 using the reference files. Agent output can vary. In a real project, also check whether both tasks share a database, port or test account.',
        },
      ],
    },
    {
      id: 'what-is-it',
      title: 'What is an AI CLI agent swarm?',
      content: [
        {
          type: 'paragraph',
          text: 'An AI CLI agent swarm is a group of independent coding sessions working on the same goal. They can use different providers. Each has its own conversation and working directory. Two sessions may still point at the same files.',
        },
        {
          type: 'paragraph',
          text: 'The agents are command-line tools you probably already use: <a href="https://docs.anthropic.com/en/docs/claude-code" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a>, <a href="https://github.com/openai/codex" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex CLI</a>, <a href="/en/guides/cursor-agent-cli-acp-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor Agent CLI</a>, <a href="https://opencode.ai" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode</a>, <a href="https://www.kimi.com/code" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Kimi Code</a>, <a href="https://x.ai" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build</a> and Google\'s Antigravity CLI. Each one runs independently. The swarm is the layer around them that keeps the work visible.',
        },
        {
          type: 'paragraph',
          text: 'A status tells you where to look. A commit tells the next agent exactly what to review. If you say “review the fix” without identifying it, a reviewer can give you a perfectly accurate report on the wrong version.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'A swarm runs on top of the provider access you already have. Each terminal uses your own Claude, OpenAI, Google, Kimi, xAI or OpenCode-connected account or API key independently. There is no special swarm plan and no extra CodeAgentSwarm fee per parallel agent.',
        },
        {
          type: 'paragraph',
          text: 'If you only care about one vendor, the per-tool guides go deeper: <a href="/en/guides/claude-code-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a>, <a href="/en/guides/codex-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex</a>, <a href="/en/guides/cursor-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor Agent</a>, <a href="/en/guides/antigravity-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity</a>, <a href="/en/guides/opencode-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode</a>, <a href="/en/guides/kimi-code-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Kimi Code</a>, <a href="/en/guides/grok-build-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build</a>, <a href="/en/guides/github-copilot-cli-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">GitHub Copilot CLI</a> and <a href="/en/guides/cline-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Cline</a>. This page is the cross-vendor view.',
        },
        {
          type: 'paragraph',
          text: 'When several agents may edit the same files, learn how to isolate their changes with <a href="/en/guides/git-worktrees-for-ai-coding-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">Git worktrees</a>.',
        },
      ],
    },
    {
      id: 'agentic-development-environment',
      title: 'From an agent swarm to an Agentic Development Environment',
      content: [
        {
          type: 'paragraph',
          text: 'An <strong>Agentic Development Environment (ADE)</strong> is a workspace built around delegating software tasks to AI coding agents, supervising their progress and reviewing their results. The agent swarm is the group of independent processes working in parallel. The ADE is the environment that makes that work manageable.',
        },
        {
          type: 'paragraph',
          text: 'That is the practical difference from an IDE or terminal multiplexer. An IDE centers the editor and files. tmux arranges terminal processes. An ADE centers delegated tasks, agent status, permissions and review while each coding CLI continues to run as a normal terminal process.',
        },
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm fits this definition because it combines independent agents from several vendors with a shared task board, notifications when an agent finishes or needs input, searchable conversation history, live diffs and project organization. Each CLI still works as usual, with the ADE providing the supervision layer.',
        },
      ],
    },
    {
      id: 'which-agent-for-what',
      title: 'Which AI coding CLI should you use for what?',
      content: [
        {
          type: 'paragraph',
          text: 'Start with what the two tasks share. In the shipping example they share one rule and a filename. That is enough for the two agents to work independently. If the second needs to read a changing implementation, schedule a review after the first commit.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Give Claude Code the change',
          id: 'claude-for-refactors',
        },
        {
          type: 'paragraph',
          text: 'State the behavior to preserve. “Keep the fee of 490 below the threshold” prevents a tempting shortcut that makes every order free. Ask which file changed and how the agent checked it.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Give Codex the acceptance tests',
          id: 'codex-for-tasks',
        },
        {
          type: 'paragraph',
          text: 'Describe expected results independently of the proposed patch. A test copied from the comparison in the code would reproduce the same mistake. Ask for the observed fee as well as the expected fee.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Antigravity CLI, OpenCode, Kimi Code and Grok Build',
          id: 'other-agents',
        },
        {
          type: 'paragraph',
          text: 'Antigravity CLI (agy) is Google\'s current coding CLI and fits when you want a wide-context Google model in the swarm. OpenCode is provider agnostic, so parallel sessions can use different vendors. Kimi Code fits Moonshot models. Grok Build (xAI, binary <code>grok</code>) runs xAI models; its <a href="https://docs.x.ai/build/settings" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">documented config</a> recommends the <code>grok-build</code> model for coding sessions, and Grok 4.7 is the newest model on the xAI API as of October 31, 2026. It can be tried free before moving to paid limits or API billing. None replaces the others; the point of a swarm is to run them side by side.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Swap the two roles on your next change. Compare how often you need to correct the instructions, the review time and the usage charged to each account.',
        },
        {
          type: 'paragraph',
          text: 'If the second session spends most of its time waiting for the first, keep the work sequential.',
        },
      ],
    },
    {
      id: 'worktrees-and-teams',
      title: 'Two questions people ask first',
      content: [
        {
          type: 'heading',
          level: 3,
          text: 'Do I need git worktrees to run agents in parallel?',
          id: 'do-i-need-worktrees',
        },
        {
          type: 'paragraph',
          text: 'One working copy is enough for a sequential review. When two sessions need to edit independently, <a href="https://git-scm.com/docs/git-worktree" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">git worktree</a> gives each a folder while sharing Git history. See the tradeoffs in <a href="/en/guides/git-worktree-vs-branch-parallel-ai-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">branch, clone or worktree</a>.',
        },
        {
          type: 'paragraph',
          text: 'A second terminal in the same folder sees the same uncommitted changes. Saving over them does not trigger a Git merge. Even separate worktrees can conflict when you combine the commits.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Is this the same as Claude Code agent teams?',
          id: 'is-this-agent-teams',
        },
        {
          type: 'paragraph',
          text: 'Agent Teams coordinates multiple Claude Code sessions with separate context, shared tasks and messages. A CLI agent swarm can include other providers. CodeAgentSwarm lets you supervise those sessions directly or delegate to a coordinator; the distinction is the providers and workspace, not whether only one option has independent sessions. See the <a href="/en/guides/claude-code-agent-teams-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Agent Teams comparison</a>.',
        },
      ],
    },
    {
      id: 'method-terminal-windows',
      title: 'Method 1: Multiple terminal windows (free, basic)',
      content: [
        {
          type: 'paragraph',
          text: 'To repeat the lab with the native CLIs, stop after creating the worktrees. Start each tab in the main folder, then run its two lines.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `# Tab 1
cd ../shipping-fix
claude

# Tab 2
cd ../shipping-tests
codex`,
        },
        {
          type: 'paragraph',
          text: 'Check the working directory before you give either agent permission to edit. Close the sessions before removing the folders.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Pros',
          id: 'terminal-windows-pros',
        },
        {
          type: 'list',
          items: [
            'Free, no extra tools needed',
            'Works immediately, no setup',
            'You can mix vendors right away',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Cons',
          id: 'terminal-windows-cons',
        },
        {
          type: 'list',
          items: [
            'You quickly lose track of which tab is running which agent and which task',
            'Alerts depend on the terminal, provider and hooks you configure',
            'You need a naming scheme to connect a tab with a task',
            'Agent histories usually live in separate tools',
            'Overlapping edits between agents catch you by surprise',
            'With three or more tabs they all start to look the same',
          ],
        },
        {
          type: 'paragraph',
          text: 'Fine for two agents. Past that, the time you spend switching and checking starts to cancel out the time the parallelism saved you.',
        },
      ],
    },
    {
      id: 'method-tmux',
      title: 'Method 2: tmux or screen (free, advanced)',
      content: [
        {
          type: 'paragraph',
          text: 'If you live in the terminal, <a href="https://github.com/tmux/tmux/wiki" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">tmux</a> gives you split panes and persistent sessions, so you can see several agents at once without flipping between tabs.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `tmux new-session -d -s shipping -c ../shipping-fix
tmux split-window -h -t shipping -c ../shipping-tests
tmux attach-session -t shipping`,
        },
        {
          type: 'paragraph',
          text: 'Run the commands from <code>shipping-lab</code> while the two worktrees exist. Start <code>claude</code> in the first pane and <code>codex</code> in the second. You can detach and reattach while the tmux server stays up.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Pros',
          id: 'tmux-pros',
        },
        {
          type: 'list',
          items: [
            'Free and available almost everywhere',
            'See several panes at once, no tab switching',
            'Sessions persist across disconnects',
            'Highly scriptable if you want to wire up your own layout',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Cons',
          id: 'tmux-cons',
        },
        {
          type: 'list',
          items: [
            'Steep learning curve if tmux is new to you',
            'Desktop alerts depend on your terminal and hooks',
            'Pane search covers retained output. Searching conversations across providers requires a separate setup.',
            'Small panes can make a diff hard to read',
            'You supply the task board and its links to sessions',
            'You set up the layout manually each time',
            'Conflict awareness between agents is entirely on you',
          ],
        },
        {
          type: 'paragraph',
          text: 'If you already use tmux, try its <a href="https://man.openbsd.org/tmux" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">copy mode and search commands</a> before adding another tool. Test whether you can find an old review after the session is gone.',
        },
      ],
    },
    {
      id: 'method-codeagentswarm',
      title: 'Method 3: CodeAgentSwarm (visual, full-featured)',
      content: [
        {
          type: 'paragraph',
          text: 'For a new project, CodeAgentSwarm can create the working copies when you start the sessions. If you already created the lab folders, use them directly. A second worktree inside each one would put the edits somewhere else.',
        },
        {
          type: 'paragraph',
          text: 'Here is what the workspace gives you for managing a mixed swarm:',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Choose the provider for each session',
          id: 'seven-agents',
        },
        {
          type: 'paragraph',
          text: 'In <strong>New agent</strong>, choose the project and provider. Use the Git worktree option when you need a new working copy. Verify the branch before asking for changes.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Real-time visibility with dynamic titles',
          id: 'dynamic-titles',
        },
        {
          type: 'paragraph',
          text: 'Give each session a short title, such as “Shipping rule” or “Boundary tests”. In List view, check its status and activity before switching to it.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Desktop notifications across all agents',
          id: 'desktop-notifications',
        },
        {
          type: 'paragraph',
          text: 'Enable <a href="/en/guides/codeagentswarm-notifications" class="text-neon-cyan hover:text-neon-purple transition-colors">notifications</a> for completions and requests for input. If Codex needs a decision on rounding, answer in its session so the assumption travels with the test.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Searchable history across every agent',
          id: 'conversation-history',
        },
        {
          type: 'paragraph',
          text: 'Search the <a href="/en/guides/claude-code-history" class="text-neon-cyan hover:text-neon-purple transition-colors">conversation history</a> for <code>shipping.cjs</code> or for the specific failure. Check the project and branch before continuing the conversation.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Per-terminal live file diffs',
          id: 'file-diffs',
        },
        {
          type: 'paragraph',
          text: 'Review the <a href="/en/guides/view-claude-code-changes-real-time" class="text-neon-cyan hover:text-neon-purple transition-colors">file changes</a> in each working copy. Check new files too. If the test writer has changed the function, separate the changes before you trust the test.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Check permissions for each terminal',
          id: 'turbo-mode',
        },
        {
          type: 'paragraph',
          text: 'Keep the normal approval settings for this exercise. Turbo Mode starts the CLI with broader permissions. For example, in the Codex terminal it bypasses approvals and sandboxing. Check <a href="/en/guides/codex-yolo-mode#auto-review" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex auto review</a> and the <a href="/en/guides/claude-code-yolo-mode-explained" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code permission modes</a> separately before changing either session.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'A shared task board and project tools',
          id: 'task-board',
        },
        {
          type: 'paragraph',
          text: 'Use <a href="/en/guides/auto-kanban-ai-coding-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">Auto Kanban</a> to queue independent jobs. For work with a dependency, name the commit the next session should wait for and verify that it is available before starting the review.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'For a step-by-step on opening and arranging terminals, see the <a href="/en/guides/how-to-use-multiple-claude-code-terminals" class="text-neon-cyan hover:text-neon-purple transition-colors">multi-terminal guide</a>. The same workspace runs Codex, OpenCode, Kimi Code and Grok Build terminals too.',
        },
      ],
    },
    {
      id: 'comparison',
      title: 'Quick comparison',
      content: [
        {
          type: 'paragraph',
          text: 'How the three ways of running a swarm stack up across what actually matters when several agents are working at once:',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Cost',
          id: 'compare-cost',
        },
        {
          type: 'list',
          items: [
            '<strong>Terminal tabs:</strong> Free',
            '<strong>tmux/screen:</strong> Free',
            '<strong>CodeAgentSwarm:</strong> All Pro features are free during the open beta, and it runs on top of your existing agent subscriptions',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Mixing vendors',
          id: 'compare-mixing',
        },
        {
          type: 'list',
          items: [
            '<strong>Terminal tabs.</strong> Use tab titles or profiles to identify each task.',
            '<strong>tmux/screen.</strong> Name windows and configure titles to distinguish jobs.',
            '<strong>CodeAgentSwarm.</strong> Pick the agent for each session and check its title and status.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Notifications',
          id: 'compare-notifications',
        },
        {
          type: 'list',
          items: [
            '<strong>Terminal tabs.</strong> Check your terminal and agent notification settings.',
            '<strong>tmux/screen.</strong> Configure activity alerts or hooks for the events you care about.',
            '<strong>CodeAgentSwarm.</strong> Enable desktop notifications for completions and requests for input.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'History across agents',
          id: 'compare-history',
        },
        {
          type: 'list',
          items: [
            '<strong>Terminal tabs.</strong> Scrollback depends on the terminal. The agent may store resumable sessions separately.',
            '<strong>tmux/screen.</strong> Search retained pane output. Check your agent for older saved conversations.',
            '<strong>CodeAgentSwarm.</strong> Search saved conversations across supported providers by project and agent.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'File change visibility',
          id: 'compare-diffs',
        },
        {
          type: 'list',
          items: [
            '<strong>Terminal tabs.</strong> Check Git status and diffs in each working folder.',
            '<strong>tmux/screen.</strong> Keep a pane for Git or your preferred review tool.',
            '<strong>CodeAgentSwarm.</strong> Review session and project changes. Shared folders can mix edits from several agents.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Learning curve',
          id: 'compare-learning',
        },
        {
          type: 'list',
          items: [
            '<strong>Terminal tabs.</strong> Use your existing terminal and naming conventions.',
            '<strong>tmux/screen.</strong> Learn how to split, detach and reconnect.',
            '<strong>CodeAgentSwarm.</strong> Install the desktop app, connect your CLI and choose the project.',
          ],
        },
        {
          type: 'divider',
        },
        {
          type: 'paragraph',
          text: 'For one short task, two tabs may be enough. For remote work, try detaching and reattaching a tmux session. If you often need to find an older decision across projects or compare agents, repeat the shipping exercise in CodeAgentSwarm and check how quickly you can find each result.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Why does Codex still see a failure after Claude Code fixed it?',
      answer: 'A worktree keeps its own files. Check the branch in the folder where you ran the tests. Run them again on a branch that contains both the test commit and the fix.',
    },
    {
      question: 'Can I use Claude Code and Codex together on Windows?',
      answer: 'Yes. CodeAgentSwarm is available on Windows and lets you choose Claude Code or Codex for each session. Sign in to each provider, assign separate tasks and use Git worktrees when their edits need isolation. The beta includes Pro features; model access and usage remain with each provider.',
    },
    {
      question: 'What is an AI CLI agent swarm?',
      answer: 'It is several independent AI coding CLI agents (such as Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI and Cline) running in parallel in one place, with shared visibility over what each one is doing. Each agent is its own process with its own conversation and context, and the swarm is the layer around them that adds notifications, searchable history, file change visibility, and permission control.',
    },
    {
      question: 'What is an Agentic Development Environment (ADE)?',
      answer: 'An ADE is a workspace designed for delegating software tasks to AI coding agents, supervising their progress and reviewing their results. Unlike an IDE, which centers the editor and files, or tmux, which arranges terminal processes, an ADE centers tasks, agents, permissions and review. CodeAgentSwarm applies that model to independent coding CLIs from several vendors.',
    },
    {
      question: 'Can I run Claude Code, Codex and Grok Build at the same time?',
      answer: 'Yes. Each agent runs as an independent CLI process, so you can run Claude Code, Codex CLI, Grok Build and the other supported CLIs side by side on the same project. CodeAgentSwarm lets you pick the agent per terminal and run multiple at once in one workspace, so you can mix vendors freely.',
    },
    {
      question: 'Which AI coding CLI should I use for what?',
      answer: 'Split the work by what you can verify. One agent can implement a small change while another writes tests from the specification. If the test needs the finished code, send the reviewer the exact commit first.',
    },
    {
      question: 'Do I need git worktrees to run agents in parallel?',
      answer: 'Worktrees are optional, but use separate worktrees when parallel tasks need independent working copies. Agents in the same folder can overwrite each other before Git has a chance to merge anything. Worktrees isolate files, not shared databases or ports; review and test each change before merging.',
    },
    {
      question: 'Is an AI CLI agent swarm the same as Claude Code agent teams?',
      answer: 'Agent Teams coordinates multiple Claude Code sessions with separate context, shared tasks and messages. A CLI agent swarm can include other providers. CodeAgentSwarm lets you supervise those sessions directly or delegate to a coordinator; the distinction is the providers and workspace, not whether only one option has independent sessions.',
    },
  ],
}

export default guide
