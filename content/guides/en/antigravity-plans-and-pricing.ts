import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'antigravity-plans-and-pricing',
    locale: 'en',
    title: 'Antigravity pricing, usage limits and Starter Quota',
    metaTitle: 'Antigravity pricing by country | Pro, Ultra and limits',
    metaDescription: 'Compare Google AI Pro and Ultra prices in 150 regions. Check the free tier, Starter Quota, five-hour and weekly limits, and try a quota simulator with agy usage.',
    intro: `Antigravity has a free plan with a weekly limit. In the US, Google AI Pro costs $19.99 a month and Ultra starts at $99.99. Paid Pro and Ultra include both a five-hour limit and a weekly one. Google AI Plus keeps the free Antigravity allowance.

<a href="#price-by-country" class="text-neon-cyan hover:text-neon-purple transition-colors">Compare local prices</a> · <a href="#quota-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Try the quota simulator</a> · <a href="#starter-quota" class="text-neon-cyan hover:text-neon-purple transition-colors">Check Starter Quota</a>`,
    ctaText: 'Check Antigravity quota alongside your other sessions in CodeAgentSwarm. When a job pauses, review its last message and changed files before starting it again.',
    ctaAgent: 'antigravity',
    highlightedWords: ['Antigravity', 'pricing', 'Starter Quota'],
    publishedAt: '2026-08-05',
    updatedAt: '2026-12-30',
    alternateSlug: 'planes-y-precios-de-antigravity',
    relatedSlug: 'antigravity-agent-swarm',
  },
  sections: [
    {
      id: 'plans-at-a-glance',
      title: 'How much does Google Antigravity cost?',
      content: [
        {
          type: 'paragraph',
          text: 'The <a href="https://antigravity.google/pricing/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity pricing page</a> lists these US rates on December 30, 2026. Individual subscriptions are sold through Google AI plans. Check the account, currency and taxes shown at checkout.',
        },
        {
          type: 'table',
          headers: ['Plan', 'US price', 'What changes in Antigravity'],
          rows: [
            ['Individual', 'Free', 'Weekly limit'],
            ['Google AI Plus', '<a href="https://one.google.com/intl/en_us/about/google-ai-plans/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">See Google One</a>', 'Same Antigravity quota as Free'],
            ['Google AI Pro', '$19.99/month', 'Higher limits and additional models on paid Pro'],
            ['Google AI Ultra', 'From $99.99/month', 'Higher five-hour and weekly allowances'],
            ['Gemini Team', 'From $20/seat/month', 'Annual billing. Team Premium starts at $100/seat/month.'],
            ['Google Workspace', 'Prepaid usage', 'An administrator sets up pay-as-you-go access.'],
            ['Gemini Enterprise', 'From $30/seat/month', 'Annual billing. Usage-based options are separate.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'If you already pay for Google AI Plus, check the <a href="https://antigravity.google/docs/plans/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">included Antigravity allowance</a> before upgrading. Other Google One benefits, such as storage, do not tell you how much model quota is available.',
        },
      ],
    },
    {
      id: 'price-by-country',
      title: 'Compare Pro and Ultra in your country',
      content: [
        {
          type: 'paragraph',
          text: 'Pick a country or territory and a period. The comparison uses local list prices for Pro and the entry Ultra option in 150 regions. The difference is the extra subscription cost over the selected months.',
        },
        {
          type: 'demo',
          demo: 'regional-prices',
        },
        {
          type: 'paragraph',
          text: 'For example, the US difference is $80 a month or $960 across 12 monthly payments at these rates. This calculation uses published local prices directly, without converting currencies.',
        },
        {
          type: 'table',
          headers: ['Country', 'Pro per month', 'Ultra monthly minimum'],
          rows: [
            ['United States', '19.99 USD', '99.99 USD'],
            ['India', '1,950 INR', '6,500 INR'],
            ['United Kingdom', '18.99 GBP', '79.99 GBP'],
            ['Canada', '26.99 CAD', '139.99 CAD'],
            ['Germany', '21.99 EUR', '99.99 EUR'],
            ['Indonesia', '309,000 IDR', '1,579,000 IDR'],
            ['Pakistan', '5,600 PKR', '27,900 PKR'],
            ['Vietnam', '489,000 VND', '2,250,000 VND'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Rates from <a href="https://antigravity.google/pricing/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Google’s country selector</a> on December 30, 2026. A listed price does not establish that a specific account qualifies.',
        },
      ],
    },
    {
      id: 'limits-by-plan',
      title: 'Five-hour and weekly limits by plan',
      content: [
        {
          type: 'table',
          headers: ['Personal account', 'Included limits', 'Model access'],
          rows: [
            ['Free and Plus', 'Weekly', 'Gemini Helium, Gemini Hydrogen'],
            ['Standard Pro trial', 'Lower trial allowance subject to capacity', 'A subset of Gemini models'],
            ['Paid Pro', 'Five hours and a weekly ceiling', 'Adds Gemini Neon, Carbon, Orchestrator and eligible partner models'],
            ['Ultra', 'Higher limits in both periods', 'Frontier Gemini models and eligible partner models'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Google lists exceptions for eligible premium-device trials in the <a href="https://antigravity.google/docs/plans/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">plan terms</a>. For a particular model such as Claude Sonnet 5.5 or Opus 5.5, check <a href="https://antigravity.google/docs/models/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">model availability</a> and the account’s model picker. A fixed number of prompts would be misleading because a task can require different amounts of work.',
        },
        {
          type: 'paragraph',
          text: 'In a conversation, use <code>/usage</code>. In a shell, run the command below. Note the model group, the remaining percentage and each reset time.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'agy usage',
        },
        {
          type: 'paragraph',
          text: 'The <a href="https://antigravity.google/docs/cli/commands/usage/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">model quota reference</a> describes <code>agy usage --json</code> for scripts. We checked the option with <code>agy usage --help</code> in agy 1.5.29 on Windows. Keep the report private. This example only needs percentages.',
        },
      ],
    },
    {
      id: 'quota-windows',
      title: 'Which quota would run out first?',
      content: [
        {
          type: 'paragraph',
          text: 'Take two readings around one task, with no other sessions drawing from that group and no reset between them. Use remaining percentages only. If your account shows just a weekly percentage, choose Weekly only. If it shows counts, compare them directly in <code>/usage</code>.',
        },
        {
          type: 'demo',
          demo: 'quota-windows',
        },
        {
          type: 'paragraph',
          text: 'In the example, one task used 24 percentage points of the five-hour allowance and 6 of the weekly one. Two more would need 48 points in the short window, where only 44 remain. The weekly balance would still be 44%. Select one extra task to see why it matters which limit resets next.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'For each period, subtract the observed drop multiplied by the number of new tasks from the latest balance. Each percentage has its own denominator. Never add the two. A reset, rounding or activity from another session can invalidate the estimate.',
        },
      ],
    },
    {
      id: 'starter-quota',
      title: 'Why does Antigravity show Starter Quota?',
      content: [
        {
          type: 'paragraph',
          text: 'Starter Quota is the basic allowance that you can see on Free and Plus. A paid user can also see a message about being ineligible for higher limits. The label alone cannot diagnose the account.',
        },
        {
          type: 'list',
          items: [
            'Compare the account in Antigravity with the one that holds the Google One subscription. Check whether it is personal or managed by an organization.',
            'Check the plan and whether a trial is still active. Compare the web, desktop and CLI usage screens for the same account.',
            'Review the country, age and account requirements in <a href="https://antigravity.google/docs/faq/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Google’s eligibility FAQ</a>. If the paid plan still does not appear, ask <a href="https://one.google.com/support" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Google One support</a> to check the entitlement before subscribing again.',
          ],
        },
        {
          type: 'paragraph',
          text: 'The <a href="https://discuss.ai.google.dev/t/antigravity-starter-quota-this-account-is-ineligible-for-higher-rate-limits-through-a-google-ai-plan-at-this-time/205728" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Starter Quota discussion</a> contains reports of the message. Avoid posting account IDs, payment details or raw usage reports in a public forum.',
        },
      ],
    },
    {
      id: 'free-tier',
      title: 'What can I try on the free tier?',
      content: [
        {
          type: 'paragraph',
          text: 'Try one short investigation in a test repository with Gemini Helium or Hydrogen. Check the weekly balance before and after. For example, ask which line decides the fee on a 5,000-cent order in the <a href="/en/guides/ai-cli-agent-swarm#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">shipping example</a>. Then compare that with a request to add and run tests.',
        },
        {
          type: 'paragraph',
          text: 'If an agent is idle, counting open terminals will overstate the work. Look at the active model group when checking usage.',
        },
      ],
    },
    {
      id: 'credits',
      title: 'What happens when the allowance runs out?',
      content: [
        {
          type: 'paragraph',
          text: 'On eligible paid personal Pro and Ultra accounts, AI credits can cover additional work when overages are enabled and credits remain. Otherwise, requests against an exhausted allowance must wait for the reset. A refresh of one window does not remove a separate weekly limit.',
        },
        {
          type: 'paragraph',
          text: 'Check <code>/credits</code> for the balance and <code>/config</code> for Use AI Credits. In the desktop app, check Settings &gt; Usage. Google describes how the <a href="https://antigravity.google/docs/plans/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">credit setting can carry over between surfaces</a>. Check it before starting a long run.',
        },
        {
          type: 'paragraph',
          text: 'Google One credits are separate from organizational billing and from Gemini API keys. For key-based usage, check <a href="https://aistudio.google.com/usage" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Google AI Studio</a>.',
        },
      ],
    },
    {
      id: 'parallel-agents',
      title: 'Do two agents use twice the quota?',
      content: [
        {
          type: 'paragraph',
          text: 'Only if both repeat the same amount of work against the same limit. A second agent reviewing a tiny diff can use much less than one that keeps rerunning a build. Estimate the first task separately, then measure the combined workload.',
        },
        {
          type: 'table',
          headers: ['Situation', 'What to check'],
          rows: [
            ['Several jobs in the same model group', 'Measure one shared change in the remaining quota. Avoid counting it once per terminal.'],
            ['Different model groups', 'Compare each group’s own remaining balance and reset time.'],
            ['A worker paused on a limit', 'After a reset, check the last report and ask the coordinator to resume the paused work.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Compare <a href="/en/guides/antigravity-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">/swarm and its shared board</a> with <a href="/en/guides/run-multiple-antigravity-cli-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">independent agy sessions</a> before deciding how to split the work.',
        },
      ],
    },
    {
      id: 'quota-visibility',
      title: 'What if the quota display is missing or stale?',
      content: [
        {
          type: 'list',
          items: [
            'Open <code>/usage</code> to refresh the native report. Check the account, group and reset time. If the command is missing, check <code>agy --version</code> and <code>agy usage --help</code>.',
            'Check whether this is API or organization billing. Some account types hide per-model bars. A blank reading does not mean you have zero remaining.',
            'Compare the same computer, user and installation. If the shell cannot find the command, check the <a href="/en/guides/antigravity-cli-on-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Linux setup</a> or <a href="/en/guides/antigravity-cli-on-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Windows setup</a>.',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'CodeAgentSwarm 2.6.0 checks the local Antigravity service and can fall back to a CLI usage report. It may reuse a successful fallback for up to three minutes. A small delay between screens can reflect the time each one sampled.',
        },
      ],
    },
    {
      id: 'vs-others',
      title: 'How to compare the cost with other coding agents',
      content: [
        {
          type: 'paragraph',
          text: 'Compare the same task and the same period. Record the subscription you already pay for, any additional credits used and separate API charges. Two products with a similar monthly fee can include different tools and model access.',
        },
        {
          type: 'paragraph',
          text: 'For Antigravity the first paid tier listed here is the one that increases the included model quota. Google AI Plus keeps the free allowance.',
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
          caption: 'Entry and top tiers per agent CLI, all verified December 21, 2026. Each guide below carries its own review date.',
        },
        {
          type: 'paragraph',
          text: 'Check the individual terms for <a href="/en/guides/claude-code-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a>, <a href="/en/guides/codex-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex</a>, <a href="/en/guides/kimi-code-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Kimi Code</a>, <a href="/en/guides/opencode-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode</a>, <a href="/en/guides/grok-build-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build</a> and <a href="/en/guides/cursor-cli-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor CLI</a>.',
        },
      ],
    },
    {
      id: 'watching-quota',
      title: 'How to follow quota during a job',
      content: [
        {
          type: 'paragraph',
          text: 'In a compatible agy version, open <code>/config</code> and look for Usage Indicators. Choose the model quota and reset time. Keep the context indicator separate. It measures how much of the conversation fits in context.',
        },
        {
          type: 'paragraph',
          text: 'In CodeAgentSwarm, check the quota for the active Antigravity account beside your other coding sessions. If a job pauses, <a href="/en/guides/antigravity-cli-conversation-history" class="text-neon-cyan hover:text-neon-purple transition-colors">find the conversation</a>, check the working directory and review the diff before repeating any step.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Is Antigravity free?',
      answer: 'Yes. Free and Google AI Plus have a weekly Antigravity allowance. Paid Pro and Ultra raise it and add model options.',
    },
    {
      question: 'What is the monthly price of Antigravity Pro and Ultra?',
      answer: 'In the US, Google AI Pro is $19.99 per month and Ultra starts at $99.99. Prices vary by country. Check the subscription page for promotions and the amount payable.',
    },
    {
      question: 'Does Google AI Plus increase the Antigravity limit?',
      answer: 'No. Plus and Free have the same baseline Antigravity quota. Other Google One benefits can differ.',
    },
    {
      question: 'What does Starter Quota mean on a paid account?',
      answer: 'It indicates the basic allowance is shown. Verify which account is active, whether the subscription is a trial and whether it is eligible. Contact Google One if the paid plan is missing.',
    },
    {
      question: 'How many Antigravity prompts fit in the free plan?',
      answer: 'There is no fixed count for all tasks. Check the remaining quota for your model group before and after a representative task.',
    },
    {
      question: 'Why am I still limited after the five-hour reset?',
      answer: 'Check the weekly allowance for that model group. A short-window reset does not replenish a separate weekly allowance.',
    },
    {
      question: 'Are AI credits always used when the quota runs out?',
      answer: 'No. For eligible personal plans, additional credit use depends on the overage setting and available balance. Check /config and /credits in the CLI.',
    },
    {
      question: 'Does each parallel session receive a new quota?',
      answer: 'No. Sessions using the same account and model group can draw from one allowance. Check usage for that group, including other active sessions.',
    },
    {
      question: 'Does the calculator connect to my Google account?',
      answer: 'No. It uses the percentages you enter locally. You do not need to sign in or paste a usage report.',
    },
  ],
}

export default guide
