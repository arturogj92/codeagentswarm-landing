import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'git-worktree-vs-branch-parallel-ai-agents',
    locale: 'en',
    title: 'Git worktree vs branch for parallel AI agents',
    metaTitle: 'Git worktree vs branch vs clone for parallel AI agents',
    metaDescription: 'Choose one checkout, linked worktrees or separate clones for Claude Code and Codex. Compare file access, concurrent tests, Git history and disk usage.',
    intro: 'Use one branch in one folder for sequential tasks. Give simultaneous writers separate Git worktrees on different branches. Choose clones when each job needs an independent repository or runs on another machine.',
    ctaText: 'Choose the working folder for each agent and compare their changes before integrating them.',
    ctaAgent: 'multi',
    highlightedWords: ['Git Worktree vs Branch', 'Parallel AI Agents'],
    publishedAt: '2026-07-05',
    updatedAt: '2026-12-29',
    alternateSlug: 'git-worktree-vs-rama-agentes-ia-en-paralelo',
    relatedSlug: 'git-worktrees-for-ai-coding-agents',
  },
  sections: [
    {
      id: 'the-real-question',
      title: 'Which setup fits your task?',
      content: [
        {
          type: 'table',
          headers: ['Your situation', 'A practical starting point'],
          rows: [
            ['One agent edits, then you review', 'One checkout and a branch for the task.'],
            ['Codex reviews a committed change while Claude edits', 'One folder can work if the review reads only that commit.'],
            ['Two agents edit or test different versions', 'One worktree per version. Give each test runner its own resources.'],
            ['Local desktop and a remote runner', 'A clone on each machine, with a shared commit ID.'],
          ],
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm in List mode with agents, statuses, current activities and project shortcuts',
          src: '/images/guides/workspace-list.webp',
          caption: 'CodeAgentSwarm List view: each session shows its agent, status and current activity. Sample tasks shown.',
        },
        {
          type: 'paragraph',
          text: 'Suppose Claude Code is editing a checkout form while Codex reviews yesterday’s commit. If Codex only reads that commit, both can work in the same repository. If Codex runs the application on disk, it could pick up Claude’s unfinished edits.',
        },
        {
          type: 'paragraph',
          text: 'Choose according to what each process reads, writes and runs. A read-only review of a commit and an integration test against the files on disk have different needs.',
        },
      ],
    },
    {
      id: 'switching-branches',
      title: 'Option A: one working tree, switch branches',
      content: [
        {
          type: 'paragraph',
          text: 'Create a branch for one change and stay in the same folder. Finish or safely preserve that work before switching to another branch.',
        },
        {
          type: 'paragraph',
          text: 'A branch is a movable reference to a commit. All terminals in this checkout see its current files and share its index. Check the current branch from both sessions.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `git branch --show-current
git status --short --branch
git rev-parse --show-toplevel`,
        },
        {
          type: 'paragraph',
          text: 'If one agent switches branches, the other observes the same change. Git can also refuse the switch when it would overwrite pending work.',
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'For a review that needs no build or test run, give the reviewer the exact commit ID and ask it to inspect <code>git show</code> for that commit.',
        },
      ],
    },
    {
      id: 'multiple-clones',
      title: 'Option B: a full clone per agent',
      content: [
        {
          type: 'paragraph',
          text: 'Use separate clones when the work happens on different machines or you need independent local branches and repository configuration. From the parent of a local repository named <code>app</code>, you can try this with a new folder.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `git clone --no-local ./app ./app-review
git -C ./app-review remote -v`,
        },
        {
          type: 'paragraph',
          text: 'In this example the new clone’s origin points at the local repository. To collaborate through a hosted remote, clone that remote instead. Uncommitted files stay with their original checkout.',
        },
        {
          type: 'paragraph',
          text: 'Independent clones can have different local branches and remote settings. You must still coordinate shared databases, credentials and ports.',
        },
      ],
    },
    {
      id: 'worktrees',
      title: 'Option C: git worktrees, one shared repo',
      content: [
        {
          type: 'paragraph',
          text: 'With <a href="https://git-scm.com/docs/git-worktree" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Git worktrees</a>, keep the current folder for the first task. From that folder, give the second task a new branch at the same commit.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `git worktree add -b review-tests ../app-tests HEAD
git worktree list`,
        },
        {
          type: 'paragraph',
          text: 'The second checkout starts from the committed snapshot. Each folder has its own files and index, so running <code>git add</code> in one does not stage files in the other.',
        },
        {
          type: 'paragraph',
          text: 'If the tests need an uncommitted fix, agree when to integrate it first. See the <a href="/en/guides/git-worktrees-for-ai-coding-agents#missing-changes" class="text-neon-cyan hover:text-neon-purple transition-colors">missing file checklist</a> for stale or unexpected results.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'By default, Git refuses to check out a branch that is already in use in another worktree. Give each writing task a separate branch.',
        },
      ],
    },
    {
      id: 'quick-comparison',
      title: 'Quick comparison',
      content: [
        {
          type: 'paragraph',
          text: 'Before choosing, compare disk usage, shared repository state and cleanup.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Concurrent work',
          id: 'compare-parallel',
        },
        {
          type: 'list',
          items: [
            '<strong>One checkout.</strong> Suitable for one writer or reviews of a fixed commit.',
            '<strong>Clones.</strong> Each agent has its own repository and folder.',
            '<strong>Worktrees.</strong> Each agent has separate files and staging.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Weight and disk',
          id: 'compare-weight',
        },
        {
          type: 'list',
          items: [
            '<strong>One checkout.</strong> One set of project files and installed dependencies.',
            '<strong>Clones.</strong> Separate object stores can require extra space. The cost depends on clone options.',
            '<strong>Worktrees.</strong> Shared Git objects, but dependencies and build output can still grow with each folder.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Remotes and history',
          id: 'compare-remotes',
        },
        {
          type: 'list',
          items: [
            '<strong>One checkout.</strong> Everyone sees the current branch and staging area.',
            '<strong>Clones.</strong> Each clone fetches updates from its own configured remotes.',
            '<strong>Worktrees.</strong> Branch references and objects are shared. Each checkout has its own HEAD.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Cleanup',
          id: 'compare-cleanup',
        },
        {
          type: 'list',
          items: [
            '<strong>One checkout.</strong> Preserve pending work before changing tasks.',
            '<strong>Clones.</strong> Check for unpublished commits and local files you need to keep.',
            '<strong>Worktrees.</strong> Check the folder and local commits before using <code>git worktree remove</code>.',
          ],
        },
        {
          type: 'divider',
        },
        {
          type: 'paragraph',
          text: 'None of these choices reserves a port or creates a separate test database. Set those per job.',
        },
      ],
    },
    {
      id: 'when-a-branch-is-fine',
      title: 'When a plain branch is fine',
      content: [
        {
          type: 'paragraph',
          text: 'One developer and one agent can work in sequence on the same branch. Ask for the change, inspect the diff, run the tests and commit before starting the next task.',
        },
        {
          type: 'paragraph',
          text: 'Even edits to different files can interact through a lockfile, generated code or a shared test runner. If both jobs need a stable on-disk snapshot, separate the checkouts.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Practice on a disposable repository with the <a href="/en/guides/ai-cli-agent-swarm#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">three-test example</a>. Observe what each branch can prove before and after the merge.',
        },
      ],
    },
    {
      id: 'in-codeagentswarm',
      title: 'How CodeAgentSwarm uses worktrees',
      content: [
        {
          type: 'paragraph',
          text: 'When creating a session, choose the project and decide whether the task can share a checkout. For a second writer, enable Git Worktree.',
        },
        {
          type: 'paragraph',
          text: 'In version 2.6.0 a single-repository worktree starts on a new branch from local HEAD. Check the project and branch in each session before allowing edits.',
        },
        {
          type: 'paragraph',
          text: 'See <a href="/en/guides/git-worktrees-for-ai-coding-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">worktree setup and cleanup</a> for the commands, a runnable isolation check and how to locate missing files.',
        },
        {
          type: 'image',
          alt: 'The Git Projects panel in CodeAgentSwarm grouping each repository and listing its git worktrees, each on its own cas/ branch with a WORKTREE badge and an Open button',
          src: '/images/guides/git-worktrees-panel.png',
          caption: 'CodeAgentSwarm keeps every worktree visible: the Git Projects panel groups them by repo, each on its own cas/ branch, ready to open or merge.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Git worktree vs branch: what is the difference for parallel agents?',
      answer: 'A branch points to a commit. A worktree gives a process a directory with its own checked-out files and staging area. You can use one branch per worktree.',
    },
    {
      question: 'Can I just switch branches to run multiple AI agents?',
      answer: 'Switching branches works for sequential tasks. All sessions in that checkout see the switch, so it cannot give two writers separate snapshots.',
    },
    {
      question: 'Are git worktrees better than cloning the repo for each agent?',
      answer: 'Worktrees share Git objects and are convenient on a single machine. Clones are useful for different machines or independent repository settings.',
    },
    {
      question: 'When is a plain branch enough?',
      answer: 'Use one checkout for sequential work or an inspection that reads a specific commit. Use separate checkouts for independent edits or test runs.',
    },
    {
      question: 'How does CodeAgentSwarm handle worktrees?',
      answer: 'Enable Git Worktree for a new session and check its actual branch and folder before editing. The app can show these worktrees in Git Projects.',
    },
  ],
}

export default guide
