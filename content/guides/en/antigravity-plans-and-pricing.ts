import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'antigravity-plans-and-pricing',
    locale: 'en',
    title: 'Antigravity Plans and Pricing: Free Tier, Rate Limits and Parallel Agents',
    metaTitle: 'Antigravity Pricing 2026: Free, Pro, Ultra and Rate Limits',
    metaDescription: 'Antigravity pricing: free plan, Plus at $4.99, Pro at $19.99 and Ultra from $99.99 a month. Weekly and 5-hour limits by plan, and what Starter Quota means.',
    intro: `Antigravity does not have its own subscription. Access comes with a Google AI plan. On December 29, 2026 the US prices are: free, Google AI Plus at $4.99/month, Google AI Pro at $19.99/month and Google AI Ultra from $99.99/month. Companies have separate plans, from $20 per seat.

You can do real work on the free plan. It includes two models, Gemini Helium and Gemini Hydrogen, and its limit refreshes once a week. <a href="/en/guides/claude-code-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a> is not part of Claude's free plan.

<strong>Google has changed the free limits several times since launch</strong>, so check your own account before you depend on them. This guide covers the prices, the limits of each plan, the "Starter Quota" label and what happens when you run several agents at once.`,
    ctaText: 'Antigravity meters you on rate limits rather than a bill, so knowing how close you are matters. CodeAgentSwarm reads Antigravity\'s real quota and shows it per terminal, alongside every other agent you run.',
    ctaAgent: 'antigravity',
    highlightedWords: ['Antigravity', 'Plans', 'Pricing'],
    publishedAt: '2026-08-05',
    updatedAt: '2026-12-29',
    alternateSlug: 'planes-y-precios-de-antigravity',
    relatedSlug: 'antigravity-agent-swarm',
  },
  sections: [
    {
      id: 'plans-at-a-glance',
      title: 'The plans at a glance',
      content: [
        {
          type: 'paragraph',
          text: 'Antigravity comes with the Google AI subscriptions and is not sold separately. These are the US prices on December 29, 2026:',
        },
        {
          type: 'table',
          headers: ['Plan', 'Price', 'What changes'],
          rows: [
            ['Individual (free)', '$0', 'Gemini Helium and Gemini Hydrogen, with a weekly limit'],
            ['Google AI Plus', '$4.99/month', 'The same models and the same weekly limit as the free plan'],
            ['Google AI Pro', '$19.99/month', 'Higher limits that refresh every 5 hours, Gemini Neon and Carbon, Claude Sonnet and Opus 5.5, optional AI credits'],
            ['Google AI Ultra', '$99.99/month (5x) or $199.99/month (20x)', 'The models of Pro with the highest limits'],
            ['Gemini Team', 'From $20 per seat/month', 'For companies, up to 200 seats. It costs $25 without annual billing. Team Premium, with 5 times the usage, starts at $100'],
            ['Google Workspace pay as you go', '$0 seat fee', 'For companies. An administrator adds prepaid credits'],
            ['Gemini Enterprise', 'From $30 per seat/month', 'For large organizations, with shared quota and spending caps. Also available as pay as you go'],
          ],
          caption: 'US prices from antigravity.google/pricing and Google\'s AI plans page, checked on December 29, 2026. The prices per seat are for annual billing.',
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'Your Google account shows the final price before you pay. The <a href="https://antigravity.google/pricing" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity pricing page</a> has the price of each country, and the <a href="https://one.google.com/intl/en_us/about/google-ai-plans/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Google AI plans page</a> adds Plus and the two sizes of Ultra.',
        },
        {
          type: 'paragraph',
          text: 'Google AI Plus adds storage and more use of the Gemini app, but it does not raise the Antigravity limits. The first plan that raises them is paid Google AI Pro.',
        },
      ],
    },
    {
      id: 'price-by-country',
      title: 'Antigravity price by country',
      content: [
        {
          type: 'paragraph',
          text: 'Google sets a local price in each country. These are some of them, as its pricing page shows them on December 29, 2026:',
        },
        {
          type: 'table',
          headers: ['Country', 'Google AI Pro, per month', 'Google AI Ultra, per month'],
          rows: [
            ['United States', '$19.99', 'From $99.99'],
            ['India', '₹1,950', 'From ₹6,500'],
            ['United Kingdom', '£18.99', 'From £79.99'],
            ['Canada', 'CA$26.99', 'From CA$139.99'],
            ['Germany', '€21.99', 'From €99.99'],
            ['Indonesia', 'Rp 309,000', 'From Rp 1,579,000'],
            ['Pakistan', 'Rs 5,600', 'From Rs 27,900'],
            ['Vietnam', '₫489,000', 'From ₫2,250,000'],
          ],
          caption: 'From the country selector at antigravity.google/pricing. The Ultra price is for its smaller size, 5x.',
        },
      ],
    },
    {
      id: 'limits-by-plan',
      title: 'Antigravity limits by plan',
      content: [
        {
          type: 'paragraph',
          text: 'Google does not publish a number of requests or tokens for any plan. It says how often each limit refreshes and which models you get. The limit depends on the work that a prompt causes, so a short question uses less of it than a long task.',
        },
        {
          type: 'table',
          headers: ['Plan', 'When the limit refreshes', 'Models', 'When you run out'],
          rows: [
            ['Free', 'Once a week', 'Gemini Helium and Gemini Hydrogen', 'Wait for the refresh'],
            ['Google AI Plus', 'Once a week, with the same limit as the free plan', 'Gemini Helium and Gemini Hydrogen', 'Wait for the refresh'],
            ['Google AI Pro, free trial', 'Lower limit than paid Pro, subject to capacity', 'Some Gemini models, including Helium and Hydrogen', 'Wait for the refresh'],
            ['Google AI Pro, paid', 'Every 5 hours, up to a weekly limit', 'Adds Gemini Neon, Gemini Carbon, Orchestrator, Claude Sonnet 5.5 and Claude Opus 5.5', 'Use AI credits or wait'],
            ['Google AI Ultra', 'Every 5 hours, with the highest 5-hour and weekly limits', 'All the models of paid Pro', 'Use AI credits or wait'],
          ],
          caption: 'From the Antigravity plans and models pages at antigravity.google/docs, checked on December 29, 2026.',
        },
        {
          type: 'paragraph',
          text: 'To see what you have left, type <code>/usage</code> in an Antigravity CLI session. It shows the limit of each group of models and when it refreshes. This command gives the same answer from your shell:',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'agy usage',
        },
        {
          type: 'paragraph',
          text: 'In the desktop app, open Settings > Usage. If you sign in with a Gemini API key there is no plan limit to show: Google bills that key by tokens, and you follow the spending in <a href="https://aistudio.google.com/usage" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Google AI Studio</a>.',
        },
      ],
    },
    {
      id: 'starter-quota',
      title: 'What "Your plan: Antigravity Starter Quota" means',
      content: [
        {
          type: 'paragraph',
          text: 'Antigravity Starter Quota is the name that the usage screen gives to the basic weekly limit. Free and Google AI Plus accounts have it. The sentence below the name tells you why your account has it:',
        },
        {
          type: 'table',
          headers: ['Sentence below the name', 'What it means', 'What to do'],
          rows: [
            ['"Free users and Google AI Plus users receive the minimum base limits on Antigravity"', 'Your account has no paid Pro or Ultra plan. This is the normal message for Free and Plus.', 'Wait for the weekly refresh, or move to paid Pro or Ultra.'],
            ['"This account is ineligible for higher rate limits through a Google AI plan at this time"', 'Antigravity finds no plan it can accept on this account. The usual reasons are the country, the age check or the account you signed in with.', 'Go through the list below before you pay or ask for a refund.'],
            ['"Antigravity does not support higher rate limits on this Google plan"', 'You signed in with a work or school account. Google Workspace subscriptions do not include higher limits.', 'Use a personal account, or ask your administrator for a Gemini Team plan or pay as you go.'],
          ],
          caption: 'Messages as users quote them in Google\'s developer forum and in web searches. Checked on December 29, 2026.',
        },
        {
          type: 'paragraph',
          text: 'If you pay for Pro or Ultra and still see Starter Quota, check these points. They come from <a href="https://discuss.ai.google.dev/t/antigravity-starter-quota-this-account-is-ineligible-for-higher-rate-limits-through-a-google-ai-plan-at-this-time/205728" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">a reply by Google staff on December 3, 2026</a> and from <a href="https://antigravity.google/docs/plans" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">the plans page</a>:',
        },
        {
          type: 'list',
          items: [
            '<strong>Account</strong>: sign in with the personal Google account that pays for the plan.',
            '<strong>Trial</strong>: a free Pro trial has lower limits than a paid Pro plan.',
            '<strong>Country</strong>: your billing country at <a href="https://pay.google.com" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">pay.google.com</a> and the country in <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Google\'s Terms of Service</a> must both be on <a href="https://antigravity.google/docs/faq#what-is-google-antigravitys-geographical-availability" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">the supported list</a>. Google added Hong Kong and Macau in December 2026.',
            '<strong>Age</strong>: complete the <a href="https://myaccount.google.com/age-verification" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">age verification</a>. Antigravity is for people aged 18 or over.',
            '<strong>New sign-in</strong>: sign out of Antigravity, remove Google Antigravity from <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">your account permissions</a>, wait 15 minutes and sign in again.',
          ],
        },
        {
          type: 'paragraph',
          text: 'If all of that is correct, contact <a href="https://one.google.com/support" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Google One Support</a>. They can check whether your plan is active for Antigravity.',
        },
      ],
    },
    {
      id: 'free-tier',
      title: 'What the free plan includes',
      content: [
        {
          type: 'paragraph',
          text: 'According to the <a href="https://antigravity.google/docs/models" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity model docs</a>, free and Plus accounts get <strong>Gemini Helium and Gemini Hydrogen</strong>. They can use the desktop app, the CLI and the web version, with parallel agents, subagents, browser use and scheduled tasks. Tab completions are unlimited in the Antigravity IDE.',
        },
        {
          type: 'paragraph',
          text: 'Gemini Neon, Gemini Carbon and the Claude 5.5 models need a paid Google AI Pro or Ultra plan. A free Pro trial does not include the Claude models. To find out whether working with an agent suits you, the free plan is enough.',
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'Google has changed the free limits several times since Antigravity launched in November 2025. What your account shows today can be different next month, so do not build a team workflow that depends on the free plan.',
        },
        {
          type: 'paragraph',
          text: 'The free plan is enough for one person with one agent. With several agents at once, you can use up the week in one session.',
        },
      ],
    },
    {
      id: 'credits',
      title: 'The credit pool: what happens past the included quota',
      content: [
        {
          type: 'paragraph',
          text: 'Paid Pro and Ultra accounts can use AI credits to keep working after the included quota runs out. Antigravity always uses the quota first and goes back to it when it refreshes. Google charges the credits at its standard Gemini Enterprise prices, so the cost depends on the model and the task.',
        },
        {
          type: 'paragraph',
          text: 'You decide whether to use them. In the CLI, open <code>/config</code> and set <strong>Use AI Credits</strong> to on or off. In the desktop app, the switch is in Settings > Usage. <code>/credits</code> shows your balance. <a href="/en/guides/codex-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex</a> and the paid Claude plans have a similar option.',
        },
        {
          type: 'paragraph',
          text: 'If you buy credits every month, compare what you spend with the price of the next plan.',
        },
        {
          type: 'paragraph',
          text: 'Free, Plus and trial accounts cannot use credits. When their limit runs out, they wait for the refresh.',
        },
      ],
    },
    {
      id: 'parallel-agents',
      title: 'What running several Antigravity sessions at once does to the cost',
      content: [
        {
          type: 'paragraph',
          text: 'Antigravity meters you on weekly rate limits rather than on a running bill, so parallel agents do not produce a bigger invoice. They produce an earlier wall. Every agy session draws from the same account allowance, so the limit arrives in proportion to how many of them are actually working.',
        },
        {
          type: 'paragraph',
          text: 'What happens at that wall depends on your plan. Paid Pro and Ultra accounts can continue with credits, at a cost that depends on the model and the task. The free plan has no credits, so when the weekly limit runs out every session stops and you wait for the refresh.',
        },
        {
          type: 'table',
          headers: ['Sessions at once', 'What to expect', 'What to watch'],
          rows: [
            ['1', 'This is roughly what the free tier is sized for: one person driving one agent thoughtfully.', 'Little. You feel the weekly rate limits only in a heavy week.'],
            ['2 to 3', 'The weekly rate limits arrive around two to three times sooner than with a single session.', 'On the free tier this is where the limits start to bite mid-session, with no credits to fall back on.'],
            ['4 or more', 'The parallel-agent pattern is not what the free tier is sized for, and you notice it inside a single session.', 'On Pro and Ultra the overflow lands on credits priced by model and task complexity, so budget for them or move up a tier.'],
          ],
          caption: 'A rule of thumb, not a published quota. Google describes Antigravity access relatively rather than as a request count, so check the usage shown in your own account.',
        },
        {
          type: 'paragraph',
          text: 'How to split work across those sessions is in <a href="/en/guides/antigravity-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">the Antigravity agent swarm guide</a>, and the setup itself is in <a href="/en/guides/run-multiple-antigravity-cli-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">how to run multiple Antigravity CLI sessions</a>.',
        },
      ],
    },
    {
      id: 'quota-visibility',
      title: 'The visibility problem, and one thing it breaks',
      content: [
        {
          type: 'paragraph',
          text: 'Antigravity is metered on rate limits rather than on a running bill, which makes knowing your position more important than it is on a pay-per-token agent. Running out is a stop, not a charge.',
        },
        {
          type: 'paragraph',
          text: 'There is a specific gotcha here worth flagging, because it costs people real debugging time. Antigravity exposes its state through a local language server, and <strong>a logged-out session is externally indistinguishable from a session that is not running at all</strong>. Any tool reading that state, including Antigravity\'s own integrations, will report "not running" when the truthful answer is "running, but your credentials expired".',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'If your quota display suddenly reports Antigravity as off while you can see the agent working in front of you, check whether you are still logged in before you go looking for a bug. That failure mode is by far the most common cause, and it is invisible from the outside.',
        },
        {
          type: 'paragraph',
          text: 'The same architecture makes quota reading platform-sensitive: the discovery mechanism that finds the local server differs between macOS, Linux and Windows, and tooling that assumes Unix process utilities will simply report nothing on Windows rather than failing loudly. If quota shows on one of your machines and not another, that is usually the reason rather than an account problem.',
        },
        {
          type: 'paragraph',
          text: 'If the command itself fails on Ubuntu or Fedora, check <a href="/en/guides/antigravity-cli-on-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">how to install and start agy on Linux</a> before changing your plan.',
        },
      ],
    },
    {
      id: 'vs-others',
      title: 'How Antigravity pricing compares',
      content: [
        {
          type: 'paragraph',
          text: 'Put side by side with the other CLIs in this category, Antigravity occupies a clear position at the entry end and a less distinctive one above it.',
        },
        {
          type: 'list',
          items: [
            '<strong>Against Claude Code</strong>: Antigravity wins decisively at $0, because Claude Code has no free tier at all. At $20 against $20 the comparison becomes about the models and the agent rather than the price.',
            '<strong>Against Codex</strong>: similar structure, both metered with a credit top-up. Google AI Pro at $19.99 costs more than Codex Go at $8, with different model access; Antigravity also wins on the free tier.',
            '<strong>Against <a href="/en/guides/opencode-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode</a></strong>: different philosophies entirely. Antigravity gives you a bounded free allowance with no bill; OpenCode gives you an unbounded bill with no wall. Bursty work suits OpenCode, predictable work suits Antigravity.',
          ],
        },
        {
          type: 'paragraph',
          text: 'The genuinely useful takeaway is that <strong>Antigravity is the best free option and a middling paid one</strong>. Use the free tier to evaluate agentic coding without committing to anything, and make the paid decision on the merits of the agent rather than on price, because around $20 and $100 the whole category charges roughly the same.',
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
          text: 'Every number in that table has its own page with the full tier list and the fine print: <a href="/en/guides/claude-code-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a>, <a href="/en/guides/codex-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex</a>, <a href="/en/guides/kimi-code-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Kimi Code</a>, <a href="/en/guides/opencode-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode</a>, <a href="/en/guides/grok-build-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build</a> and <a href="/en/guides/cursor-cli-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor CLI</a>.',
        },
      ],
    },
    {
      id: 'watching-quota',
      title: 'Watching Antigravity quota while agents run',
      content: [
        {
          type: 'paragraph',
          text: 'On a rate-limited plan, the wall arrives without warning and stops the agent mid-task. With one terminal that is an interruption. With several it means working out which sessions stopped, where each one got to, and whether any of them left a change half-applied.',
        },
        {
          type: 'paragraph',
          text: '<a href="/" class="text-neon-cyan hover:text-neon-purple transition-colors">CodeAgentSwarm</a>, the desktop workspace for running several AI CLI agents in parallel, reads Antigravity\'s real quota from its local endpoint and shows it alongside your other agents\' usage, on macOS, Linux and Windows. You see how much is left while the agents work.',
        },
        {
          type: 'paragraph',
          text: 'It pairs with the mitigation that actually works on a free or Pro plan: keep a second agent on a different meter for overflow. Antigravity, Claude and Codex bill from entirely separate pools, so exhausting one rarely stops the session, which is the pattern in <a href="/en/guides/antigravity-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">the Antigravity agent swarm guide</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Is Antigravity free?',
      answer: 'Yes. The free plan includes Gemini Helium and Gemini Hydrogen, parallel agents and the CLI, with a limit that refreshes once a week. The other models need a paid Google AI Pro or Ultra plan.',
    },
    {
      question: 'How much does Antigravity cost per month?',
      answer: 'There is no Antigravity subscription. Access comes with a Google AI plan. In the US, on December 29, 2026: free, Plus at $4.99/month, Pro at $19.99/month and Ultra from $99.99/month. Prices change by country, so check your Google account before you pay.',
    },
    {
      question: 'How many requests does the Antigravity free tier allow?',
      answer: 'Google does not publish a number. The free plan has a weekly limit, and each prompt uses more or less of it depending on the work it causes. Type /usage in the CLI or open Settings > Usage in the app to see what you have left and when it refreshes.',
    },
    {
      question: 'What is the Antigravity Starter Quota?',
      answer: 'It is the name that Antigravity gives to the basic weekly limit of Free and Google AI Plus accounts. If you pay for Pro or Ultra and still see it, Antigravity has not recognised your plan. Check that you signed in with the account that pays, that it is not a free trial, and that your country and age verification are correct.',
    },
    {
      question: 'Does Google AI Plus include Antigravity?',
      answer: 'Yes, with the same limits as a free account: a weekly limit, Gemini Helium and Gemini Hydrogen. Plus does not raise the Antigravity limits or add models. For that you need paid Google AI Pro.',
    },
    {
      question: 'What are Antigravity credits and when do they get used?',
      answer: 'Paid Pro and Ultra accounts can use AI credits to keep working after the included quota runs out. You turn them on or off in the settings, and the cost depends on the model and the task. Free, Plus and trial accounts wait for the refresh.',
    },
    {
      question: 'Why does my quota display say Antigravity is not running when it is?',
      answer: 'Most often because your session is logged out. Antigravity exposes its state through a local language server, and a logged-out session looks externally identical to no session at all. Check that you are still signed in before assuming the tool is broken.',
    },
    {
      question: 'Is Antigravity cheaper than Claude Code?',
      answer: 'At the free tier, decisively yes, because Claude Code has no free tier. At the paid tiers the two are priced almost identically ($19.99 against $20, $99.99 against $100), so the decision should be about the models and the agent rather than the bill.',
    },
    {
      question: 'What are the Antigravity plans?',
      answer: 'Personal accounts use a Google AI plan: free, Plus, Pro or Ultra. Companies can choose Gemini Team from $20 per seat, pay as you go for Google Workspace, or Gemini Enterprise from $30 per seat. Those are US prices with annual billing.',
    },
    {
      question: 'Do I need Google AI Pro to use Antigravity CLI (agy)?',
      answer: 'No. The free plan works in the CLI with Gemini Helium and Gemini Hydrogen. Paid Pro raises the limits, adds Gemini Neon, Gemini Carbon and the Claude 5.5 models, and lets you use AI credits when the quota runs out.',
    },
    {
      question: 'What happens to the rate limit when I run several agy sessions at once?',
      answer: 'They all draw from the same account allowance, so the weekly rate limits arrive sooner in proportion to how many sessions are actually busy. On Pro and Ultra the overflow goes to credits. On the free tier there is no credit pool, so every session stops until the limit resets.',
    },
  ],
}

export default guide
