import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'git-worktrees-for-ai-coding-agents',
    locale: 'en',
    title: 'Git Worktrees for AI Coding Agents: Give Each Agent Its Own Checkout',
    metaTitle: 'Git Worktrees for AI Coding Agents: Many Agents, One Repo',
    metaDescription: 'Set up Git worktrees for Claude Code and Codex. Check branch paths, locate missing changes, run an isolation test and verify the combined result before cleanup.',
    intro: 'Give each writing agent a separate Git worktree. Start both at the same commit, verify the paths and test the combined change before removing either folder. You can try the isolation check below with Git and Node.js, without an AI account.',
    ctaText: 'Enable Git Worktree for a new session in CodeAgentSwarm and check the folder before the agent writes.',
    ctaAgent: 'multi',
    highlightedWords: ['Git Worktrees', 'AI Coding Agents'],
    publishedAt: '2026-07-05',
    updatedAt: '2026-12-29',
    relatedSlug: 'ai-cli-agent-swarm',
    alternateSlug: 'git-worktrees-para-agentes-de-ia',
  },
  sections: [
    {
      id: 'the-problem',
      title: 'Check what your agents would share',
      content: [
        {
          type: 'image',
          alt: 'CodeAgentSwarm in List mode with agents, statuses, current activities and project shortcuts',
          src: '/images/guides/workspace-list.webp',
          caption: 'CodeAgentSwarm List view: each session shows its agent, status and current activity. Sample tasks shown.',
        },
        {
          type: 'paragraph',
          text: 'Open a terminal in each session. If the two root paths match, both sessions see the same working files and staging area. Run the following in each one.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `git rev-parse --show-toplevel
git status --short --branch
git worktree list`,
        },
        {
          type: 'paragraph',
          text: 'Suppose Claude Code edits <code>auth.ts</code> and Codex writes a test in a different file. In one checkout, Codex could be testing a half-finished change. A branch switch also changes the files that both agents see.',
        },
        {
          type: 'paragraph',
          text: 'If the second session should review a stable snapshot, give it a commit ID. If it needs to run tests or make edits independently, give it another checkout of that commit.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'Separate folders still share the host. Assign different ports, test databases and output paths when jobs run concurrently.',
        },
        {
          type: 'paragraph',
          text: 'The examples below assume a repository with at least one commit. Use new branch names and paths that are free on your machine.',
        },
        {
          type: 'paragraph',
          text: 'Once you have planned file ownership and isolation, you can queue the work with <a href="/en/guides/auto-kanban-ai-coding-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">Auto Kanban</a>.',
        },
      ],
    },
    {
      id: 'what-is-a-worktree',
      title: 'What is a git worktree?',
      content: [
        {
          type: 'paragraph',
          text: 'A linked worktree is another checkout of a repository. It has its own files, HEAD and index. In the linked folder, <code>.git</code> is usually a file pointing to Git’s administrative data.',
        },
        {
          type: 'paragraph',
          text: 'Each checkout can stage a different change. The worktrees share objects and most references, including local branches. A commit made in one becomes available to the others without a push.',
        },
        {
          type: 'paragraph',
          text: 'Use <a href="https://git-scm.com/docs/git-worktree" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">git worktree add</a> from the original repository to create a branch at your current commit.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `git worktree add -b feature-x ../feature-x HEAD
git worktree list`,
        },
        {
          type: 'paragraph',
          text: 'The new folder starts at the committed version. Local unstaged edits and untracked files stay in the original folder. Review the new checkout before removing it.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `git -C ../feature-x status --short --branch
git log --oneline HEAD..feature-x`,
        },
        {
          type: 'heading',
          level: 3,
          text: 'When is it safe to remove a worktree?',
          id: 'worktrees-vs-clones',
        },
        {
          type: 'paragraph',
          text: 'If the status lists files, preserve them first. The log shows commits on <code>feature-x</code> missing from your current HEAD. Review those commits before cleanup. Once the work is safe and the folder is clean, run <code>git worktree remove ../feature-x</code>. The branch remains.',
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'By default Git prevents a branch from being checked out twice. Look for its path in <code>git worktree list</code> before creating another branch.',
        },
      ],
    },
    {
      id: 'the-manual-way',
      title: 'Create a worktree for each writing agent',
      content: [
        {
          type: 'paragraph',
          text: 'For an authentication change, give the implementation to one session and tests to another. From the main checkout, create both before either session commits.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `git worktree add -b agent-auth ../agent-auth HEAD
git worktree add -b agent-tests ../agent-tests HEAD
git -C ../agent-auth rev-parse HEAD
git -C ../agent-tests rev-parse HEAD`,
        },
        {
          type: 'paragraph',
          text: 'The two hashes should match at the start. Give each agent its own folder and the list of files it can edit. Ask both for a commit ID and the checks they ran.',
        },
        {
          type: 'paragraph',
          text: 'The test worktree still contains the original implementation. A passing test there cannot verify the other branch. Try the <a href="/en/guides/ai-cli-agent-swarm#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code and Codex exercise</a> to run the test before and after integrating the fix.',
        },
      ],
    },
    {
      id: 'missing-changes',
      title: 'Why is a file missing in the other worktree?',
      content: [
        {
          type: 'table',
          headers: ['What you find', 'What to check'],
          rows: [
            ['The same root in both sessions', 'One session opened the wrong folder. Stop the writers before redirecting it.'],
            ['A file marked <code>??</code>', 'The file is untracked. Check whether it belongs in Git or should stay local.'],
            ['A commit exists on the other branch', 'Compare <code>git log --oneline HEAD..agent-auth</code> from the test checkout. Integrate changes deliberately before testing them together.'],
            ['The app fails to start', 'Check dependencies, local configuration and whether a second server is already listening on the port.'],
          ],
        },
      ],
    },
    {
      id: 'local-isolation-check',
      title: 'Reproducible check: two sessions edit the same filename',
      content: [
        {
          type: 'paragraph',
          text: 'On September 5, 2026, we checked the CodeAgentSwarm worktree service against a temporary Git repository on macOS. It created two branches; we wrote a different value to example.txt in each checkout and verified that the original file stayed unchanged. These were deterministic file edits, not AI-generated tasks or a speed benchmark.',
        },
        {
          type: 'table',
          headers: [
            'Checkout',
            'Value after both edits',
          ],
          rows: [
            [
              'main',
              'baseline',
            ],
            [
              'A',
              'change A',
            ],
            [
              'B',
              'change B',
            ],
          ],
        },
        {
          type: 'paragraph',
          text: 'Download the <a href="/examples/worktree-isolation.mjs" download class="text-neon-cyan hover:text-neon-purple transition-colors">worktree-isolation.mjs</a> example and run it with Node.js and Git installed. It independently reproduces the same file-isolation check using Git, without the app or paid model calls, and removes its temporary repository afterward.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'node worktree-isolation.mjs',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'This checks file isolation only. Worktrees still share Git history, and applications can share ports, databases or external services. Edits to the same lines can still conflict when you merge. Review each diff and run your tests before merging.',
        },
        {
          type: 'paragraph',
          text: 'To try the workflow in the app, <a href="/en#download" class="text-neon-cyan hover:text-neon-purple transition-colors">download CodeAgentSwarm</a>, enable Git Worktree for two new terminals and inspect each terminal folder before starting work.',
        },
      ],
    },
    {
      id: 'automatic-in-codeagentswarm',
      title: 'How CodeAgentSwarm does it automatically',
      content: [
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm can prepare the working folder when you start a session. The checks are the same as for a manually created worktree.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'The Git Worktree toggle',
          id: 'the-toggle',
        },
        {
          type: 'paragraph',
          text: 'For a new session in a Git project, enable Git Worktree in the session options. Check the directory and branch once the session opens.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'What it creates',
          id: 'what-it-creates',
        },
        {
          type: 'paragraph',
          text: 'For a single repository in version 2.6.0, CodeAgentSwarm creates <code>.codeagentswarm/worktrees/&lt;slug&gt;</code> on a new <code>cas/&lt;slug&gt;</code> branch from local HEAD. Commit any prerequisite changes before starting.',
        },
        {
          type: 'paragraph',
          text: 'The app adds <code>.codeagentswarm/</code> to the repository’s <code>.gitignore</code> if needed. A project can also specify local files to copy in <code>.worktreeinclude</code>. Check that list before assuming two sessions have the same setup.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'If the expected folder is missing, pause edits. Verify a first commit exists and compare <code>git rev-parse --show-toplevel</code> with <code>git worktree list</code>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Review and cleanup',
          id: 'always-on-and-cleanup',
        },
        {
          type: 'paragraph',
          text: 'Open Settings and check Worktrees. Review anything that has pending changes or commits outside the main branch.',
        },
        {
          type: 'paragraph',
          text: 'Keep any files you still need, including local data ignored by Git. A clean status alone cannot tell you whether those files matter.',
        },
        {
          type: 'image',
          alt: 'The Git Projects panel in CodeAgentSwarm grouping each repository and listing its git worktrees, each on its own cas/ branch with a WORKTREE badge and an Open button',
          src: '/images/guides/git-worktrees-panel.png',
          caption: 'The Git Projects panel groups every repo and lists its worktrees, each on its own cas/ branch. Open, review changes, or merge and remove them from one place.',
        },
      ],
    },
    {
      id: 'why-it-unlocks-a-swarm',
      title: 'Verify the combined result',
      content: [
        {
          type: 'paragraph',
          text: 'Review each branch against the starting commit. Merge into a review branch, run the tests on that result and record which combined commit passed.',
        },
        {
          type: 'paragraph',
          text: 'If two changes touch the same lines, resolve the conflict deliberately. Even a clean merge can change the behavior that the other agent tested.',
        },
        {
          type: 'paragraph',
          text: 'For a shorter job, use the <a href="/en/guides/git-worktree-vs-branch-parallel-ai-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">branch, clone and worktree comparison</a> to decide whether you need another checkout at all.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'New to running several agents at once? See <a href="/en/guides/run-multiple-claude-code-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">running multiple Claude Code sessions</a> for Claude specifically, or the <a href="/en/guides/opencode-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">opencode agent swarm</a> guide if opencode is your main agent. Worktrees apply the same way to all of them.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'What is a git worktree?',
      answer: 'A linked working directory with its own HEAD and staging area that shares Git objects and most references with the original repository.',
    },
    {
      question: 'How do git worktrees help run multiple AI agents on one repo?',
      answer: 'Each agent can work on a separate checkout. Its unfinished file edits stay local to that folder. You still need to review and test the combined changes.',
    },
    {
      question: 'Are git worktrees better than cloning the repo for each agent?',
      answer: 'Worktrees save object storage on one machine. Choose separate clones when you need independent Git repositories or work on different machines.',
    },
    {
      question: 'How does CodeAgentSwarm use git worktrees?',
      answer: 'Enable Git Worktree for a new session. For an individual repository, the app branches from local HEAD. Verify the working path and branch before asking for edits.',
    },
    {
      question: 'Do I always need worktrees to run agents in parallel?',
      answer: 'One checkout is often enough for sequential work or read-only discussion of a fixed commit. Separate checkouts help when either task edits or runs tests that depend on the files on disk.',
    },
  ],
}

export default guide
