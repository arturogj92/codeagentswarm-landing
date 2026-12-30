import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'opencode-yolo-mode',
    locale: 'en',
    title: 'OpenCode YOLO mode and the difference between --auto and permission rules',
    metaTitle: 'OpenCode YOLO mode | --auto and OpenCode 2 permissions',
    metaDescription: 'Check what OpenCode --auto can approve. Read an OpenCode 2 rule example, test which command needs confirmation and avoid mixing V1 and V2 configuration.',
    intro: 'OpenCode calls its automatic approval option <code>--auto</code>. It can approve requests that a rule would normally pause for review. Explicit denials still apply. If you only want fewer interruptions from routine checks, keep automatic approval off and allow the specific checks you trust.',
    ctaText: 'When running OpenCode in parallel, use CodeAgentSwarm to follow pending questions and review each project’s file changes. Set permissions in OpenCode.',
    ctaAgent: 'opencode',
    highlightedWords: ['OpenCode', 'YOLO mode'],
    publishedAt: '2026-07-05',
    updatedAt: '2026-12-30',
    alternateSlug: 'modo-yolo-opencode',
    relatedSlug: 'opencode-conversation-history',
  },
  sections: [
    {
      id: 'what-is-opencode-yolo',
      title: 'Check the OpenCode version and permission flags',
      content: [
        {
          type: 'code',
          language: 'bash',
          code: `opencode --version
opencode --help
opencode run --help`,
        },
        {
          type: 'paragraph',
          text: 'We verified <code>--auto</code> in Windows help for OpenCode 1.18.23 and 2.7.0. In 2.7.0 both the main command and <code>opencode run --help</code> describe the exception for explicit denials. Check the <a href="https://opencode.ai/docs/permissions/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">permission rules</a> for your version.',
        },
        {
          type: 'paragraph',
          text: 'After saving the example below in a test folder, inspect <code>opencode --standalone debug agents</code> locally. On Windows 2.7.0 the Build agent listed the three shell rules in file order. With the <a href="/en/guides/opencode-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">reviewer example</a>, the reviewer also had a final catch-all shell denial. We inspected the effective configuration without running a push.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'opencode-bypass-permissions',
          text: 'What does --auto change?',
        },
        {
          type: 'table',
          headers: ['Rule result', 'Normal session', 'With --auto'],
          rows: [
            ['<code>allow</code>', 'Allowed', 'Allowed'],
            ['<code>ask</code>', 'Waits for a decision', 'Can run without asking'],
            ['<code>deny</code>', 'Blocked', 'Blocked'],
          ],
        },
        {
          type: 'paragraph',
          text: 'The table concerns the permission decision. A command may still fail because of the operating system, a tool or a separate policy. Automatic approval creates no isolation.',
        },
      ],
    },
    {
      id: 'how-opencode-permissions-work',
      title: 'OpenCode 2 permissions in opencode.jsonc',
      content: [
        {
          type: 'paragraph',
          text: 'Suppose you want the agent to check the branch without asking. You still want to review the test command. In the following OpenCode 2 example the general shell rule comes first and the exception names one exact command.',
        },
        {
          type: 'code',
          language: 'json',
          code: `{
  "permissions": [
    { "action": "shell", "resource": "*", "effect": "ask" },
    { "action": "shell", "resource": "git status --short --branch", "effect": "allow" },
    { "action": "shell", "resource": "git push *", "effect": "deny" }
  ]
}`,
        },
        {
          type: 'paragraph',
          text: 'In a disposable project, compare this with your existing configuration before merging any rule. Preserve stricter rules. For one resource, the last matching rule wins. With multiple resources, a denied resource blocks the operation. Read the <a href="https://opencode.ai/docs/permissions/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode 2 permission reference</a> for matching and external paths.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'how-differs',
          text: 'Why an older configuration looks different',
        },
        {
          type: 'paragraph',
          text: 'OpenCode 1 examples can use <code>permission</code>, <code>bash</code> and <code>task</code>. Version 2 uses an ordered <code>permissions</code> array and the action names <code>shell</code> and <code>subagent</code>. Check the <a href="https://opencode.ai/docs/migrate-v1/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">migration guide</a> before changing files shared by projects.',
        },
      ],
    },
    {
      id: 'real-risks',
      title: 'Which requests would this example stop?',
      content: [
        {
          type: 'paragraph',
          text: 'Read these as examples of permission checks with automatic approval off. There is no need to run the blocked operation.',
        },
        {
          type: 'table',
          headers: ['Requested shell command', 'Expected decision from these rules'],
          rows: [
            ['<code>git status --short --branch</code>', 'Allow the exact exception'],
            ['<code>git status</code>', 'Ask, because the arguments differ'],
            ['<code>npm test</code>', 'Ask, because project scripts can execute code'],
            ['<code>git push</code>', 'Deny. A shell pattern ending in a space and * also matches the command alone.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'The push rule only covers matching shell requests. Other tools and scripts may also write to a remote. If the task requires no remote writes, use an environment without credentials that grant them.',
        },
      ],
    },
    {
      id: 'run-safely',
      title: 'How to review a task before leaving it running',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'method-allow-everything',
          text: 'Identify the resources the agent can reach',
        },
        {
          type: 'paragraph',
          text: 'Check the working directory, credentials, network access and test database. A Git branch isolates commit history. It cannot isolate a database, credentials or a port on the same machine.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'method-selective-config',
          text: 'Test one narrow exception',
        },
        {
          type: 'paragraph',
          text: 'In a trusted sample project, ask the agent to run only <code>git status --short --branch</code>. Then request a command you expect to need approval and decline it. If the decision differs from the table, check the installed version, active approval mode and rule order before continuing.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'method-codeagentswarm',
          text: 'What CodeAgentSwarm shows',
        },
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm 2.6.0 does not show the Turbo option for OpenCode. Use OpenCode to configure its permissions. In the workspace you can monitor <a href="/en/guides/run-multiple-opencode-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">parallel sessions</a>, read notifications and inspect the file changes in each checkout.',
        },
        {
          type: 'image',
          alt: 'List view with an agent, task and status per session',
          src: '/images/guides/workspace-list.webp',
          caption: 'Use the status to find the waiting session, then read the request in its terminal.',
        },
      ],
    },
    {
      id: 'best-practices',
      title: 'Check the outcome in the working tree',
      content: [
        {
          type: 'code',
          language: 'bash',
          code: `git status --short --branch
git diff --stat
git diff --cached --stat`,
        },
        {
          type: 'paragraph',
          text: 'Check untracked files in the status output too. If you need the earlier conversation, follow the <a href="/en/guides/opencode-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode history guide</a> for your version. To compare two independent edits, use the <a href="/en/guides/ai-cli-agent-swarm#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">three-test Git exercise</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does --auto respect an explicit deny rule?',
      answer: 'Yes, when the requested action and resource resolve to deny. A rule that resolves to ask can be approved automatically. Check the effective rule order.',
    },
    {
      question: 'Why did my OpenCode 2 permission rule stop working?',
      answer: 'Check whether it uses the version 1 configuration format. In version 2 a later matching rule can override an earlier one for the same resource. Check the exact command and any additional resources the tool requests.',
    },
    {
      question: 'Can I use a worktree as a sandbox?',
      answer: 'A worktree gives the agent a separate copy of the files. It still runs with the access available to its process. Use a separate environment for untrusted code.',
    },
  ],
}

export default guide
