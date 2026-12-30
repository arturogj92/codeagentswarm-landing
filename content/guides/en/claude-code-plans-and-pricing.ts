import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'claude-code-plans-and-pricing',
    locale: 'en',
    title: 'Claude Code Pricing: Every Plan, and Which One You Need for Parallel Agents',
    metaTitle: 'Claude Code pricing and limits for parallel agents',
    metaDescription: 'Compare Pro, Max and Ultra, the five-hour limit and weekly quota. Use two readings to see whether another parallel run fits your daily budget.',
    intro: `Claude Code is included with Claude Pro ($20 a month when billed monthly), Max ($100) and Ultra ($200). See <a href="https://claude.com/pricing" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Anthropic’s US pricing</a> for billing options and team plans. API usage is billed separately.

Max includes 5× the Pro allowance. Ultra includes 10× the weekly Pro allowance and removes the five-hour limit for verified accounts. The number of sessions you can sustain depends on the work. <a href="#quota-calculator" class="text-neon-cyan hover:text-neon-purple transition-colors">Estimate today’s share</a> from your remaining weekly quota before comparing upgrades.`,
    ctaText: 'Check Claude’s remaining quota in CodeAgentSwarm and choose when to warn you or pause new work on that account.',
    ctaAgent: 'claude-code',
    highlightedWords: ['Claude Code', 'Plans', 'Pricing'],
    publishedAt: '2026-08-05',
    updatedAt: '2026-12-30',
    alternateSlug: 'planes-y-precios-de-claude-code',
    relatedSlug: 'claude-code-weekly-limit-daily-budget',
  },
  sections: [
    {
      id: 'plans-at-a-glance',
      title: 'Claude plans and prices at a glance',
      content: [
        {
          type: 'paragraph',
          text: 'As of December 27, 2026, this is the lineup on Anthropic\'s own pricing page. Two columns matter most: Claude Code is not on the free tier at all, and only Ultra drops the 5 hour limit.',
        },
        {
          type: 'table',
          headers: ['Plan', 'Price', 'Claude Code', 'Usage', 'Models'],
          rows: [
            ['Free', '$0', 'No', 'Limited, every 5 hours and every week', 'Sonnet 5.6 and Haiku'],
            ['Pro', '$17/mo annual, $20/mo monthly', 'Yes', 'The 1x baseline, every 5 hours and every week', 'Adds Opus 5.6. Fable is paid with usage credits'],
            ['Max', '$100/month', 'Yes', '5x Pro every 5 hours and every week', 'Adds Fable, up to half your weekly limit'],
            ['Ultra', '$200/month', 'Yes', '10x Pro every week, no 5 hour limit for verified accounts', 'Same as Max'],
            ['Team standard seat', '$20/seat annual, $25/seat monthly', 'Yes', 'More than Pro', 'Opus 5.6, Sonnet 5.6 and Haiku'],
            ['Team premium seat', '$100/seat annual, $125/seat monthly', 'Yes', '5x a standard seat', 'Adds Fable, up to half the weekly limit'],
            ['Enterprise', '$20/seat annual (20 seat minimum) plus usage at API rates', 'Yes', 'Scales with model and task', 'All. Your organization must allow Opus 5.6 in Claude Code'],
          ],
          caption: 'Anthropic plan lineup as published on claude.com/pricing, verified December 27, 2026.',
        },
        {
          type: 'paragraph',
          text: 'Two things matter more than the multipliers. First, <strong>one pool per account</strong>: Claude Code, the Claude desktop and web apps and everything else in your subscription draw from the same allowance, so an afternoon of long chat conversations directly reduces how much coding you can do that week. Second, <strong>the multipliers describe relative capacity, not tokens</strong>. Anthropic deliberately does not publish a token quota for any plan, because burn rate depends on your context size, the model you pick and how much the agent reads before it acts.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'The annual discount on Pro is real and often missed: $200 billed up front for the year, or $17/month, against $20/month billed monthly, so a year costs $200 instead of $240. Max and Ultra are billed monthly only. On Team the gap is $20 against $25 per standard seat per month.',
        },
      ],
    },
    {
      id: 'opus-5-6',
      title: 'What Opus 5.6 changes for your plan',
      content: [
        {
          type: 'paragraph',
          text: 'Anthropic released <a href="https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Opus 5.6 and Sonnet 5.6</a> on December 21, 2026. Plan prices and the API price per token stayed the same.',
        },
        {
          type: 'list',
          items: [
            '<strong>Pro, Max, Ultra and Team:</strong> Opus 5.6 is now the default model in Claude Code. If you still see Opus 5.5, run <code>claude update</code>, because the new models need version 2.1.354 or later',
            '<strong>Enterprise:</strong> Claude Code stays on Opus 5.5 until your organization allows Opus 5.6',
            '<strong>Free:</strong> the chat now uses Sonnet 5.6 by default. Opus and Claude Code still need a paid plan',
          ],
        },
        {
          type: 'paragraph',
          text: 'At the default effort, Anthropic says Opus 5.6 beats Opus 5.5 at a similar or lower cost per task. Sonnet 5.6 costs around 10% more than Sonnet 5.5 in Claude Code because it brings more tools into its context, and setting its effort to Low reduces that. These figures are API costs: Anthropic does not say how they translate into plan limits.',
        },
        {
          type: 'paragraph',
          text: 'To go back to the previous version, run <code>/model claude-opus-5-5</code>.',
        },
      ],
    },
    {
      id: 'how-quota-works',
      title: 'How the quota actually works: a 5 hour window and two weekly caps',
      content: [
        {
          type: 'paragraph',
          text: 'On Pro and Max, Claude Code quota has two layers, and you will feel both. The first is a <strong>rolling 5 hour window</strong>. It starts with your first message, not at a fixed clock time, and it slides forward. An intense afternoon can exhaust it while your weekly allowance is barely touched. You can wait for the window to move or enable usage credits for work beyond the included limit. Ultra is the exception: Anthropic says verified Ultra accounts have no 5 hour limit, only the weekly one.',
        },
        {
          type: 'paragraph',
          text: 'The second layer is a <strong>weekly cycle</strong>, and this is the part most people get wrong: it is not always one cap. There is a weekly limit across all models combined, and on Max and Ultra a separate weekly limit for Fable, which can use up to half of your weekly allowance. Claude Code can also report a model-specific limit, such as "You\'ve hit your Opus limit", and in that case switching to a model outside that family keeps you working. The weekly reset time is tied to your account and shown under Settings then Usage. Nothing rolls over.',
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'The layered model is why "I have barely used it this week" and "you have hit your limit" can both be true at the same time. Before assuming something is broken, check which cap you actually hit: the 5 hour window, the combined weekly limit, or a model-specific limit. Switching models only helps with the last one.',
        },
        {
          type: 'paragraph',
          text: 'Anthropic introduced the weekly limits in August 2025 and estimated they would affect fewer than 5% of subscribers. Coding agents reach them sooner than chat does, because they read files, run commands and send their context again on every turn.',
        },
        {
          type: 'paragraph',
          text: 'To check where you stand, run <code>/usage</code> inside a Claude Code session. On a subscription it shows your plan usage bars plus a breakdown of what used them, such as subagents, MCP servers and long context, with suggested fixes (<a href="https://code.claude.com/docs/en/costs" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code docs</a>).',
        },
      ],
    },
    {
      id: 'parallel-agents',
      title: 'How much quota do parallel agents use?',
      content: [
        {
          type: 'paragraph',
          text: 'Two busy agents draw from the same account. A long refactor and a one-line review can consume very different amounts. <a href="https://code.claude.com/docs/en/agent-view#limitations" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Anthropic’s agent view guide</a> explains how parallel sessions share limits.',
        },
        {
          type: 'table',
          headers: ['Before changing plans', 'What to compare'],
          rows: [
            ['Check <code>/usage</code>', 'Record the weekly and short-window percentages and the reset times.'],
            ['Run a representative task', 'Keep the model and repository fixed. Record other activity on the account.'],
            ['Check the same window again', 'A drop from 60% to 54% remaining is six percentage points across the account. Discard a sample that crosses a reset.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Try it with <a href="/en/guides/run-multiple-claude-code-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">two Claude sessions</a> or follow the <a href="/en/guides/claude-code-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">multi-agent workflow</a>. A <a href="/en/guides/claude-code-dashboard" class="text-neon-cyan hover:text-neon-purple transition-colors">session dashboard</a> helps identify which jobs were running. Check <a href="https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">how usage credits work</a> if you have enabled them.',
        },
      ],
    },
    {
      id: 'quota-calculator',
      title: 'How much of my weekly Claude quota can I use today?',
      content: [
        {
          type: 'paragraph',
          text: 'Use the remaining percentage and time to reset at the first reading of your day. If 60% remains, keeping 10 points in reserve leaves 50 to spread over four days. That gives the account 12.5 percentage points for today.',
        },
        {
          type: 'demo',
          demo: 'quota-calculator',
          caption: 'Change the example values here. The calculation stays in your browser and does not read or change your account.',
        },
        {
          type: 'paragraph',
          text: 'If you measured usage during <a href="https://support.claude.com/en/articles/19096155-holiday-2026-usage-promotion" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Anthropic’s holiday offer</a>, take a fresh reading before upgrading. From December 21, 2026 at 11 a.m. to January 3, 2027 at 4 p.m. Pacific time, eligible plan usage counts half as much toward the weekly limit and any five-hour limit. A run that costs three points at that rate would use six at the usual rate for the same work. API calls and usage credits are outside the offer.',
        },
        {
          type: 'paragraph',
          text: 'The <a href="/en/guides/claude-code-weekly-limit-daily-budget#set-up-a-daily-budget" class="text-neon-cyan hover:text-neon-purple transition-colors">daily budget guide</a> shows how to set a reserve, get an alert or pause new work in CodeAgentSwarm. The calculator shows the initial share, before the one-point minimum or manual extensions. The provider can still enforce other limits.',
        },
      ],
    },
    {
      id: 'pay-per-token',
      title: 'The pay-per-token alternative: the Anthropic API',
      content: [
        {
          type: 'paragraph',
          text: 'You do not have to subscribe. Claude Code accepts an Anthropic API key and bills per token instead, with no monthly fee and no weekly wall. As of December 27, 2026 the current models cost, per million tokens:',
        },
        {
          type: 'table',
          headers: ['Model', 'Input', 'Output'],
          rows: [
            ['Claude Fable 5.2', '$8.00', '$40.00'],
            ['Claude Fable 5.1', '$10.00', '$50.00'],
            ['Claude Opus 5.6 and 5.5', '$4.00', '$20.00'],
            ['Claude Sonnet 5.6 and 5.5', '$2.00', '$10.00'],
            ['Claude Haiku 5.5', '$0.10 ($0.50 above 100K prompt tokens)', '$0.50 ($2.50 above 100K prompt tokens)'],
          ],
          caption: 'Anthropic first-party API rates from the official pricing docs, verified December 27, 2026. Bedrock and Google Cloud are partner-operated and priced separately.',
        },
        {
          type: 'paragraph',
          text: 'The number that decides whether this is cheap or ruinous is <strong>prompt caching</strong>. On versions 5.6 and 5.5 of Opus and Sonnet, cache hits cost 0.05x the base input price, a twentieth, and on Fable 5.2 and Fable 5.1 0.025x (<a href="https://platform.claude.com/docs/en/about-claude/pricing" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Anthropic pricing docs</a>). Coding agents resend a large, mostly stable context on every turn, which is exactly the traffic caches are built for. A well-behaved agent session leans heavily on the cached rate. An agent that keeps invalidating its cache does not.',
        },
        {
          type: 'paragraph',
          text: 'For a real reference, Anthropic says that in companies using Claude Code the average cost is <a href="https://code.claude.com/docs/en/costs" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">around $13 per developer per active day, and $150 to $250 per month</a>. For 90% of users it stays below $30 per active day. If your usage looks like that, compare it with Max at $100 before you choose the API.',
        },
        {
          type: 'paragraph',
          text: 'The trade-off is the obvious one: metered usage can turn a runaway agent into a runaway bill. A subscription stays predictable only while usage credits are disabled; when they are enabled, work beyond the included limit is billed at standard API rates. For bursts, CI pipelines and evaluation runs, a dedicated API key is easier to budget and cap.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'You can switch per project. Claude Code reads ANTHROPIC_API_KEY when it is set, so a CI job can bill per token while your laptop keeps using the subscription. Just be careful not to leave that variable exported in the shell you code in, or you will silently pay twice. One more trap: the $100 and $200 of monthly API credits that come with Max and Ultra cannot be used in Claude Code or the Claude apps, only on the Claude Platform.',
        },
      ],
    },
    {
      id: 'compare-across-agents',
      title: 'How Claude Code pricing compares with the other agent CLIs',
      content: [
        {
          type: 'paragraph',
          text: 'A price only means something next to the alternatives. Claude Code is the only one of the seven compared here with no free path at all, and its entry price sits in the middle of the pack rather than at the top. Here are the compared agents, one line each, checked on the same day.',
        },
        {
          type: 'table',
          headers: ['Agent', 'Free tier', 'Cheapest paid', 'Top individual tier', 'How you are billed'],
          rows: [
            ['Claude Code', 'No (Free plan has no Claude Code)', 'Pro, $20/month', 'Ultra, $200/month', 'Claude plan with 5 hour and weekly limits (verified Ultra accounts have no 5 hour limit); API tokens optional'],
            ['Codex CLI', 'Limited', 'Go, $8/month', 'Pro, $500/month', 'ChatGPT plan shared across the CLI, web and IDE; API tokens optional'],
            ['Kimi Code', 'CLI is free, model usage is not', 'Plus, ¥99/month', 'Ultra, ¥1,399/month', 'Membership credits plus a 5 hour Kimi Code limit; API per token'],
            ['OpenCode', 'CLI is free and open source', 'OpenCode Go, $10/month', 'Go Plus, $40/month', 'Your own provider key, prepaid Console credits per token, or a Go subscription'],
            ['Antigravity', 'Yes, with weekly rate limits', 'Google AI Pro, $19.99/month', 'Google AI Ultra, from $99.99/month', 'Google AI plan with rate limits and credits'],
            ['Grok Build', 'Yes, limited usage', 'X Subscription Plus, $8/month', 'X Subscription Ultra, $200/month', 'X Subscription pool shared with Grok and Cursor; API per token'],
            ['Cursor Agent', 'Free, limited usage', 'Plus, $8/month', 'Ultra, $200/month', 'Weekly pool for Cursor models; third-party models billed by usage'],
          ],
          caption: 'Entry and top tiers per agent CLI, all verified December 21, 2026. Prices change often; each linked guide carries its own verification date.',
        },
        {
          type: 'paragraph',
          text: 'Each row has its own guide with the full ladder and the quota mechanics behind it: <a href="/en/guides/codex-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex CLI</a>, <a href="/en/guides/kimi-code-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Kimi Code</a>, <a href="/en/guides/opencode-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode</a>, <a href="/en/guides/antigravity-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity</a>, <a href="/en/guides/grok-build-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build</a> and <a href="/en/guides/cursor-cli-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor Agent</a>.',
        },
      ],
    },
    {
      id: 'is-it-free',
      title: 'Is Claude Code free? The honest answer',
      content: [
        {
          type: 'paragraph',
          text: 'No. This is the one place where Claude differs from most of its rivals: <strong>the free Claude tier does not include Claude Code at all</strong>. OpenCode is free and open source, Antigravity has a real free tier, and Codex is limited but present on ChatGPT Free. Claude Code starts at $20 a month, or $17 with annual billing.',
        },
        {
          type: 'paragraph',
          text: 'The CLI itself is a free download and you can install it in one line on <a href="/en/guides/claude-code-on-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Windows</a>, <a href="/en/guides/claude-code-on-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Linux</a> or <a href="/en/guides/claude-code-on-mac" class="text-neon-cyan hover:text-neon-purple transition-colors">Mac</a>. What you cannot do is run it without a paid plan or an API key with credit on it. If you want to evaluate Claude Code before paying, the cheapest honest path is a month of Pro at $20, or a small API top-up, which for evaluation purposes is usually a few dollars.',
        },
        {
          type: 'paragraph',
          text: 'The realistic budget framing: evaluating Claude Code costs $20 or less, using it as a daily single-agent coding assistant costs $20/month, and running it as a parallel agent workflow costs $100 to $200/month.',
        },
      ],
    },
    {
      id: 'watching-quota',
      title: 'Watching Claude quota while agents run',
      content: [
        {
          type: 'paragraph',
          text: 'If a job stops, check which limit was reached. A short-window reset, a weekly reset and a model-specific limit can have different times.',
        },
        {
          type: 'paragraph',
          text: 'In <a href="/en" class="text-neon-cyan hover:text-neon-purple transition-colors">CodeAgentSwarm</a>, open Settings → Usage and check the account and reset time for Claude. If several sessions use this account, the remaining percentage belongs to the account. You cannot attribute that percentage to an individual terminal.',
        },
        {
          type: 'paragraph',
          text: 'It also pairs with the obvious mitigation: when Claude is close to its weekly ceiling, move the less demanding work to another agent for a day rather than upgrading a tier you only need occasionally. <a href="/en/guides/opencode-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode</a> bills per token with no wall, and <a href="/en/guides/codex-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex</a> has its own separate quota, so a mixed setup rarely stops entirely. If you would rather work in a window than in terminal tabs, see <a href="/en/guides/claude-code-gui" class="text-neon-cyan hover:text-neon-purple transition-colors">what a Claude Code GUI adds</a> or how a <a href="/en/guides/claude-code-dashboard" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code dashboard</a> tracks every session in one place.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Is Claude Code free?',
      answer: 'No. Unlike most rival CLIs, Claude Code is not included in the free Claude tier at all. The cheapest way in is Pro at $20/month ($17/month billed annually), or an Anthropic API key with pay-per-token billing.',
    },
    {
      question: 'How much does Claude Code cost per month?',
      answer: 'As of December 27, 2026: Pro $20 (or $17 billed annually), Max $100, Ultra $200, and Team from $20 per seat billed annually. All of them include Claude Code and all of them share one usage pool with the Claude chat apps.',
    },
    {
      question: 'How much does Claude cost?',
      answer: 'Claude has a free plan. The individual paid plans cost $20 a month for Pro (or $17 with annual billing), $100 for Max and $200 for Ultra. Team starts at $20 per seat with annual billing, and Enterprise costs $20 per seat plus usage. Prices do not include tax.',
    },
    {
      question: 'Is Opus 5.6 included in Claude Pro?',
      answer: 'Yes. Opus 5.6 is included in Pro, Max, Ultra and Team, and it is the default model in Claude Code on those plans. You need Claude Code 2.1.354 or later. The Free plan includes Sonnet 5.6, but not Opus.',
    },
    {
      question: 'What is the difference between Max 5x and Max 20x?',
      answer: 'Anthropic\'s pricing page no longer lists Max 20x. It now sells Max at $100 a month with 5x Pro usage every 5 hours and every week, and Ultra at $200 a month with 10x Pro usage per week and no 5 hour limit for verified accounts. Pick by how many agents you run in parallel, not by how many hours you work.',
    },
    {
      question: 'What is the Claude Code 5 hour limit?',
      answer: 'A rolling window that starts with your first message and slides forward, layered on top of the weekly limits on Pro and Max. Heavy usage inside any 5 hour span can exhaust it, at which point Claude Code stops until the window moves or you use usage credits. Parallel agent sessions reach it several times faster than a single terminal. Verified Ultra accounts have no 5 hour limit.',
    },
    {
      question: 'Why am I blocked on Opus but Sonnet still works?',
      answer: 'Because you hit a model-specific limit, not your session or weekly limit. Claude Code shows it as "You\'ve hit your Opus limit", and switching to a model outside that family, such as Sonnet, keeps you working. The session and weekly limits are shared across all models, so switching does not help once you hit one of those.',
    },
    {
      question: 'Does unused Claude Code quota roll over?',
      answer: 'No. Both the 5 hour window and the weekly cycle reset without carrying anything forward. Burning nothing all week still leaves you starting the next cycle with the same allowance.',
    },
    {
      question: 'How do I check my Claude Code usage?',
      answer: 'Run /usage inside a Claude Code session: on a subscription it shows your plan usage bars and what used them. Settings then Usage in the Claude web app shows the weekly reset time. If you run Claude Code inside CodeAgentSwarm, the app tracks the windows for you and shows them in its quota indicator.',
    },
    {
      question: 'Which Claude subscription do I need for Claude Code?',
      answer: 'Any paid one. Pro at $20/month is the entry point, Max at $100 and Ultra at $200 add usage on top, and Team seats start at $20. The Free plan does not include Claude Code at all. Pick by how many sessions you keep running at once, not by how many hours you work.',
    },
    {
      question: 'Is there a separate Claude Code plan, or are the Claude plans the same thing?',
      answer: 'They are the same thing. There is no Claude Code subscription: Claude Code comes with the Claude plans and draws from the same usage pool as the Claude chat apps. The only separate billing route is an Anthropic API key, which bills per token instead.',
    },
    {
      question: 'Does running more Claude Code sessions require a higher plan?',
      answer: 'Session count alone cannot determine a plan. Check /usage before and after a representative task. Compare how often the short and weekly windows actually block your work, then check current plan limits.',
    },
  ],
}

export default guide
