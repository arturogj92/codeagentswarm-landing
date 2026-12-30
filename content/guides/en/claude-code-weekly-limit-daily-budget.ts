import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'claude-code-weekly-limit-daily-budget',
    locale: 'en',
    title: 'Claude Code weekly limit and daily budget calculator',
    metaTitle: 'Claude Code weekly limit and daily budget calculator',
    metaDescription: 'Calculate a daily budget from your Claude Code weekly limit. Compare usage before and after a run and see how to pause new agents at your limit.',
    intro: 'If you start the day with 60% of your Claude Code weekly quota left, want to keep 10% in reserve and have four days until reset, your share for today is 12.5% of the week. All sessions using that allowance share those 12.5 points. <a href="#quota-calculator" class="text-neon-cyan hover:text-neon-purple transition-colors">Try the calculator</a> with your own numbers.',
    highlightedWords: ['weekly limit', 'daily budget calculator'],
    publishedAt: '2026-09-27',
    updatedAt: '2026-12-30',
    ctaText: 'Set a daily limit in CodeAgentSwarm and choose what happens to your agents when you reach it.',
    ctaAgent: 'multi',
    alternateSlug: 'limite-semanal-claude-code-presupuesto-diario',
    relatedSlug: 'claude-code-dashboard',
  },
  sections: [
    {
      id: 'quota-calculator',
      title: 'How much Claude Code can I use today?',
      content: [
        {
          type: 'paragraph',
          text: 'Use the remaining percentage from your first reading today. Count the time to the provider’s reset, including fractions of a day. If it is 36 hours away, select 1.5 days. The calculation runs here without connecting your account.',
        },
        {
          type: 'demo',
          demo: 'quota-calculator',
          caption: 'Initial daily share in CodeAgentSwarm 2.6.0, before the one-point minimum or manual extensions.',
        },
        {
          type: 'paragraph',
          text: 'For a second run, open the question below the calculator and enter the remaining weekly percentage again. Two agents working together took the account from 60% to 54% in this example. That uses six of today’s 12.5 points. Another six would leave half a point for today. A different model, a longer task or a five-hour cap can change the outcome.',
        },
        {
          type: 'paragraph',
          text: 'Subtract the reserve from the remaining percentage, then divide by the days to reset. With less than a day left, only the amount outside the reserve is available. The result is a share of the whole week. It cannot predict how many prompts will fit.',
        },
      ],
    },
    {
      id: 'why-the-weekly-limit-runs-out',
      title: 'Why the weekly limit can run out early',
      content: [
        {
          type: 'paragraph',
          text: 'A short usage window can reset while the weekly allowance is still depleted. Check which limit the provider reports before budgeting. A long review in another terminal can reduce the same balance you see in the desktop app.',
        },
        {
          type: 'paragraph',
          text: 'The <a href="/en/guides/claude-code-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code pricing guide</a> covers the limits for each plan. If you also use Codex, check the <a href="/en/guides/codex-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex plans and credits</a> separately.',
        },
      ],
    },
    {
      id: 'how-the-daily-budget-works',
      title: 'Two ways to set a daily budget',
      content: [
        {
          type: 'paragraph',
          text: 'In CodeAgentSwarm, go to Settings → Usage and select the provider. The budget is optional. It uses percentage points of the provider’s quota, so it works without converting usage to dollars or tokens.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'daily-mode',
          text: 'Same amount every day',
        },
        {
          type: 'paragraph',
          text: 'A fixed 14 points a day for seven days adds up to 98 points. A fixed 15 adds up to 105, so it would exceed a full week if you used the whole amount every day.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'smart-pace',
          text: 'Spread what’s left evenly',
        },
        {
          type: 'paragraph',
          text: 'The app uses the balance and time to reset at the first reading of the day. The split stays fixed as you work. If you spend only eight points today and tomorrow starts at 52% with three days left, the same ten-point reserve gives you 14 points tomorrow.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Your daily budget starts over at local midnight. Check the provider’s reset time separately before scheduling work.',
        },
      ],
    },
    {
      id: 'which-providers-are-covered',
      title: 'Which providers have a daily budget',
      content: [
        {
          type: 'paragraph',
          text: 'The budget works for every provider that CodeAgentSwarm can measure, not only Claude. Only installed providers show a row.',
        },
        {
          type: 'table',
          headers: ['Provider', 'Window the budget paces'],
          rows: [
            ['Claude', 'Weekly'],
            ['Codex', 'Weekly'],
            ['Antigravity', 'Weekly'],
            ['Kimi Code', 'Weekly'],
            ['Grok Build', 'Weekly'],
            ['Cursor Agent', 'Monthly'],
            ['Devin CLI', 'Weekly'],
            ['GitHub Copilot CLI', 'Monthly'],
            ['Muse Code', 'Its long quota window'],
            ['opencode, Pi', 'No budget: they do not report a quota percentage'],
          ],
          caption: 'The row names the window it measures, so you always know if a percentage is of the week or of the month.',
        },
        {
          type: 'paragraph',
          text: `If you use several accounts on the same provider, the limit you set applies to the provider and each account is counted on its own. There is more on running several logins in the guide to <a href="/en/guides/multiple-claude-code-accounts" class="text-neon-cyan hover:text-neon-purple transition-colors">multiple Claude Code accounts</a>.`,
        },
      ],
    },
    {
      id: 'what-happens-at-the-limit',
      title: 'What happens when you reach today’s limit?',
      content: [
        {
          type: 'table',
          headers: ['Setting', 'Effect on this account'],
          rows: [
            ['Just tell me', 'Show a warning near the limit and another at the limit. Work continues.'],
            ['Pause new work', 'Running agents finish their turn. New agents, Chat messages and Kanban Auto wait.'],
            ['Stop all work', 'Also interrupt running agents, even mid-task. Check unfinished changes before resuming.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'The provider’s meter can include usage from other apps on the same account. CodeAgentSwarm can only interrupt work it controls. Readings arrive periodically, so actual usage can pass the daily limit before the app detects it.',
        },
      ],
    },
    {
      id: 'extra-five-percent-and-hard-cap',
      title: 'Extra room today and a reserve for the week',
      content: [
        {
          type: 'heading',
          level: 3,
          text: 'When you need a little more today',
          id: 'plus-five-today',
        },
        {
          type: 'paragraph',
          text: 'If you hit a daily limit of 12.5 points with a review still open, “+5% today” raises that limit to 17.5 until local midnight. This changes your budget in CodeAgentSwarm. It cannot add usage to a provider plan or unlock the reserve.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Keep a reserve until the reset',
          id: 'hard-cap',
        },
        {
          type: 'paragraph',
          text: 'Choose a reserve of 10%, 20%, 30%, 40% or 50%. With a 20% reserve, reaching 20% remaining triggers the same action as hitting the daily limit, even if you have room today. The reserve carries over at midnight and clears when the provider resets that window.',
        },
      ],
    },
    {
      id: 'set-up-a-daily-budget',
      title: 'How to set up a daily budget, step by step',
      content: [
        {
          type: 'list',
          items: [
            'Open Settings → Usage in the desktop app.',
            'Select Claude and check which account and reset time the usage reading belongs to.',
            'Select “Turn on daily limit” to use the even split and pause new work. Select “Choose my own settings” to customize it.',
            'Choose “Spread what’s left evenly” or enter a percentage under “Same amount every day”.',
            'Under “At today’s limit”, choose an alert, a pause on new work or a stop for running agents.',
            'Use “Keep a reserve” if you want to hold back part of the window until the reset.',
            'Check the estimate for today and repeat for Codex if you also use it. Each provider has its own settings.',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Try “Just tell me” for two or three working days to learn how much a typical review uses before you enable a pause.',
        },
      ],
    },
    {
      id: 'practical-plays',
      title: 'Practical ways to make the week last',
      content: [
        {
          type: 'paragraph',
          text: 'Start with a change you can measure, such as a review that normally runs while you are working on a second task.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Give your secondary agent a smaller budget',
          id: 'smaller-budget-secondary',
        },
        {
          type: 'paragraph',
          text: 'If Claude implements changes and Codex reviews them, try an even split for Claude and a fixed daily limit for Codex. Check the usage readings after one review before queuing the rest. The two providers have separate allowances.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Move work to an agent that still has room',
          id: 'move-work-to-another-agent',
        },
        {
          type: 'paragraph',
          text: `When Claude reaches today's limit, hover the quota ring in the navbar: the popover lists your other providers and how much of their window is used, so you can see which one still has room. Open the next session with that one instead. In History, "Continue with another LLM" carries an existing conversation over to a different agent. And in the <a href="/en/guides/auto-kanban-ai-coding-agents" class="text-neon-cyan hover:text-neon-purple transition-colors">Auto Kanban</a> each task can have its own agent, so you can queue the next tasks on a provider that is not at its limit.`,
        },
        {
          type: 'heading',
          level: 3,
          text: 'Let queued work wait for tomorrow',
          id: 'queued-work-waits',
        },
        {
          type: 'paragraph',
          text: 'With “Pause new work”, Kanban Auto holds tasks for that account at the daily limit. At local midnight they become eligible again if the reserve, provider limits and other requirements allow it.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Pace a whole team of agents',
          id: 'pace-a-team',
        },
        {
          type: 'paragraph',
          text: 'A <a href="/en/guides/ai-coding-agent-coordinator" class="text-neon-cyan hover:text-neon-purple transition-colors">coordinator</a> can start several workers. If all use the same Claude account, a share of 12.5 points covers the group. Check the <a href="/en/guides/claude-code-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code agent swarm guide</a> to split implementation and review across sessions.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Where do I find my Claude Code weekly limit?',
      answer: 'Check the usage view for your Claude account and look for the weekly window and its reset time. If you see the percentage used, subtract it from 100 to get the percentage remaining.',
    },
    {
      question: 'Can I turn my remaining percentage into a number of prompts?',
      answer: 'No fixed conversion applies. The model, context and work done by each agent affect usage. Check the change in your balance after a representative task.',
    },
    {
      question: 'What if the reset is less than a day away?',
      answer: 'The estimate stops at the remaining percentage minus the reserve. With 20% left, a 10% reserve and 12 hours to go, the initial share is ten points.',
    },
    {
      question: 'Does each agent get its own daily share?',
      answer: 'Sessions sharing one account and quota draw from the same allowance. CodeAgentSwarm tracks separate accounts individually. Work in another app can affect the reading.',
    },
    {
      question: 'When does my daily budget reset?',
      answer: 'At local midnight. The provider controls the reset time of the weekly or monthly window. A reserve still applies after midnight until that window resets.',
    },
    {
      question: 'Can I use a daily budget with Codex?',
      answer: 'Yes, when CodeAgentSwarm can read the quota. Select Codex in Settings → Usage and set its daily limit independently from Claude.',
    },
  ],
}

export default guide
