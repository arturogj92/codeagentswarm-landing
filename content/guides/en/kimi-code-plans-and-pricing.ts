import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'kimi-code-plans-and-pricing',
    locale: 'en',
    title: 'Kimi Code Pricing: Every Plan, the Limits, and What Parallel Agents Cost',
    metaTitle: 'Kimi Code plans and API pricing for K3.1 Pro and K3',
    metaDescription: 'Compare Kimi Code plans and pay-per-token prices. Check the cost of the same request on K3.1 Pro and K3 and what to change in an older K2 setup.',
    intro: `As of December 21, 2026, Kimi's official membership page lists five plans: Go at ¥49/month, Plus at ¥99, Pro at ¥199, Max at ¥699 and Ultra at ¥1,399. <strong>Go does not include Kimi Code</strong>, so the real entry point for coding is Plus at ¥99. Pro and higher unlock up to a one-million-token context in Kimi Code. The old Andante, Moderato, Allegretto and Allegro tiers continue only for existing subscribers.

There is also a pay-per-token route through the Kimi API platform. Its current rates for K3.1 Pro are ¥1.30 for cache hits, ¥13 input and ¥68 output per million tokens. K3 costs ¥2, ¥20 and ¥100. The API also added K3.2 Flash in December 2026, with 1M context and native image and video input.

This guide separates those two billing systems and links every changing number to Kimi's official documentation. Prices can move, so use the date above and confirm the checkout total before paying.`,
    ctaText: 'Running Kimi Code agents against rate limits is less stressful when you can see them. CodeAgentSwarm tracks Kimi usage alongside every other agent you run.',
    ctaAgent: 'kimi-code',
    highlightedWords: ['Kimi Code', 'Pricing'],
    publishedAt: '2026-07-18',
    updatedAt: '2027-01-01',
    alternateSlug: 'planes-y-precios-de-kimi-code',
  },
  sections: [
    {
      id: 'plans-at-a-glance',
      title: 'Kimi Code plans at a glance',
      content: [
        {
          type: 'paragraph',
          text: 'Kimi\'s <a href="https://www.kimi.com/en/help/membership/membership-overview" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">official membership page</a> lists these five plans as of December 21, 2026:',
        },
        {
          type: 'table',
          headers: ['Plan', 'Published monthly price', 'Agent credits shown', 'Kimi Code'],
          rows: [
            ['Go', '¥49 (¥39 billed annually)', 'More than Free', 'Not included'],
            ['Plus', '¥99 (¥79 billed annually)', '2x', 'Included; K3.1 Pro, K3 and K2.8 Preview'],
            ['Pro', '¥199 (¥159 billed annually)', '4x', 'Included; up to 1M context and Highspeed models'],
            ['Max', '¥699 (¥559 billed annually)', '14x', 'Included; up to 1M context'],
            ['Ultra', '¥1,399 (¥1,119 billed annually)', '28x', 'Included; up to 1M context'],
          ],
          caption: 'Kimi membership plans from the official Help Center and Kimi Code model docs, verified December 21, 2026.',
        },
        {
          type: 'paragraph',
          text: 'The plan credits are consumed according to actual token use. Kimi Code, Kimi Work, Deep Research, Slides, websites and the other membership features draw from one shared monthly pool, so heavy use elsewhere can reduce what remains for coding.',
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'The official Help Center labels these as the current China plans and publishes them in Chinese yuan. Kimi can localise checkout pricing by market, so confirm the currency, taxes and annual discount shown in your own account before paying.',
        },
        {
          type: 'paragraph',
          text: 'Before paying for a second account, confirm which one the CLI is using. The <a href="/en/guides/kimi-code-on-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Linux</a> and <a href="/en/guides/kimi-code-on-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Windows</a> guides cover installation and sign-in.',
        },
      ],
    },
    {
      id: 'how-quota-works',
      title: 'How Kimi Code limits work',
      content: [
        {
          type: 'paragraph',
          text: 'Two counters matter. Membership credits refresh each billing cycle and unused credits do not roll over. On the new plans, Kimi Code adds a <strong>rolling 5-hour limit and no weekly limit</strong>; legacy plans keep both a 5-hour and a weekly limit. The credit pool is shared, so running it dry elsewhere also stops Kimi Code.',
        },
        {
          type: 'paragraph',
          text: 'Kimi does not publish a fixed token count per agent credit because task consumption varies. A long repository session can cost more credits than a short edit, and several parallel terminals reach the 5-hour limit faster than one.',
        },
        {
          type: 'paragraph',
          text: 'Type <code>/usage</code> inside the Kimi Code interface to inspect the limits attached to your account. Treat that live account view as the final authority for your remaining capacity.',
        },
      ],
    },
    {
      id: 'parallel-agents',
      title: 'Which plan you need when several Kimi Code sessions run at once',
      content: [
        {
          type: 'paragraph',
          text: 'Kimi does not publish a session count per tier, so nobody can honestly tell you that Plus equals a fixed number of agents. What Kimi does publish is the shape of the limits: a monthly credit pool shared with the other membership features, a 5 hour Kimi Code limit and, on legacy plans only, a weekly allowance. That shape is enough to predict which ceiling you meet first.',
        },
        {
          type: 'table',
          headers: ['Sessions at once', 'What to expect', 'What to watch'],
          rows: [
            ['1 session', 'The 5 hour rate limit rarely gets in the way', 'The shared monthly credit pool, since Kimi Work, Deep Research and Slides draw from the same one'],
            ['2 to 3 sessions', 'The 5 hour limit starts to bite, since parallel terminals reach it faster than one', 'Run /usage between tasks, and prefer k3-256k for routine work, because k3 uses about twice the quota'],
            ['4 or more sessions', 'New plans have no weekly limit, so the monthly credit pool becomes the real ceiling', 'Highspeed models use about 2x (K3.1 Pro) to 3x (K2.7 Code) the quota, so keep them off bulk work'],
          ],
          caption: 'Kimi publishes no fixed session count per tier. This is the shape of the limits as documented on December 21, 2026; legacy plans also keep a weekly limit, and the live /usage view on your account is the final authority.',
        },
        {
          type: 'paragraph',
          text: 'Because consumption is measured in credits rather than requests, moving up a tier buys you a bigger pool, not a documented number of parallel agents. The practical setup is in <a href="/en/guides/run-multiple-kimi-code-sessions" class="text-neon-cyan hover:text-neon-purple transition-colors">run multiple Kimi Code sessions</a>, and the wider workflow in <a href="/en/guides/kimi-code-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">the Kimi Code agent swarm guide</a>.',
        },
      ],
    },
    {
      id: 'current-model',
      title: 'Current Kimi Code models and context windows',
      content: [
        {
          type: 'paragraph',
          text: '<a href="https://www.kimi.com/code/docs/en/kimi-code/models.html" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Kimi Code\'s model documentation</a> now lists six model ids. K3.1 Pro (<code>k3.1-pro</code>), K3 (<code>k3</code>) and K2.8 Preview (<code>kimi-for-coding</code>) are available from Plus, and Pro or higher gets up to 1M context on K3.1 Pro and K3. The <code>k3-256k</code> option caps context at 256K and uses less quota, while <code>k3</code> uses about twice as much.',
        },
        {
          type: 'paragraph',
          text: 'The Highspeed models need Pro or higher on the new plans. <code>k3.1-pro-highspeed</code> runs about 2 to 3 times faster and uses about twice the quota; <code>kimi-for-coding-highspeed</code>, which is K2.7 Code Highspeed, runs about 5 to 6 times faster and uses about three times the quota. K3.1 Pro rejects requests with thinking disabled, while the K3 series and K2.8 Preview hand them to K2.8 Preview without thinking.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'K3.1 Pro, K3, K2.8 Preview and K2.7 Code have different context windows, entitlements and quota costs. Record the model id used by each agent before comparing cost or quota consumption.',
        },
      ],
    },
    {
      id: 'pay-per-token',
      title: 'Kimi K3.1 Pro, K3 and K2.7 Code API pricing',
      content: [
        {
          type: 'paragraph',
          text: 'These <a href="https://platform.kimi.com/docs/pricing/chat" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Kimi API rates</a> are in yuan per million tokens, checked January 1, 2027. A Kimi Code membership has its own model list and allowance.',
        },
        {
          type: 'list',
          items: [
            '<strong>K3.1 Pro:</strong> ¥1.30 cache hit, ¥13 input and ¥68 output per million tokens; up to 1M context',
            '<strong>K3:</strong> ¥2 cache hit, ¥20 input and ¥100 output per million tokens; up to 1M context',
            '<strong>K2.7 Code (legacy API accounts):</strong> ¥1.30 per million cache hits, ¥6.50 for input and ¥27 for output. Kimi closed K2 access for new API accounts on October 31, 2026 and announced a planned shutdown at the end of December 2026. That date has passed; the pricing page has not confirmed whether K2 models are offline. Check the model list in your account before relying on an old configuration.',
          ],
        },
        {
          type: 'paragraph',
          text: 'One request with 100,000 uncached input tokens and 10,000 output tokens costs ¥1.98 on K3.1 Pro (¥1.30 + ¥0.68) or ¥3 on K3 (¥2 + ¥1). This example excludes cache writes and batch discounts. Compare the tokens actually billed for a complete task, including retries, before choosing a model.',
        },
        {
          type: 'paragraph',
          text: 'Automatic context caching makes repeated repository context cheaper; on the K3 series, cache writes are billed separately, and K3.1 Pro and K3 also support the Batch API at 60% of standard prices. API billing has no flat monthly ceiling, so set platform budgets before leaving an autonomous agent unattended.',
        },
        {
          type: 'paragraph',
          text: 'If you specifically want to route the separate K3 model through an Anthropic-compatible client, see <a href="/en/guides/kimi-k3-with-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">Kimi K3 with Claude Code</a>. Its model, limits and prices should not be mixed with the K2.7 Code figures above.',
        },
      ],
    },
    {
      id: 'compare-across-agents',
      title: 'How Kimi Code pricing compares with the other agent CLIs',
      content: [
        {
          type: 'paragraph',
          text: 'A price only means something next to the alternatives. Kimi is published in yuan and sits low at the entry level, with an open source CLI you can install before paying anything, and it is one of the few that never publishes a fixed request count. Here is the whole category, one line each, checked on the same day.',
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
          text: 'Each row has its own guide with the full ladder and the quota mechanics behind it: <a href="/en/guides/claude-code-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a>, <a href="/en/guides/codex-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex CLI</a>, <a href="/en/guides/opencode-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode</a>, <a href="/en/guides/antigravity-plans-and-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity</a>, <a href="/en/guides/grok-build-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build</a> and <a href="/en/guides/cursor-cli-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor Agent</a>.',
        },
      ],
    },
    {
      id: 'free-tier',
      title: 'Is Kimi Code free?',
      content: [
        {
          type: 'paragraph',
          text: 'The Kimi Code CLI is open source under the MIT license and free to install. Model usage is separate. The cheapest membership, Go at ¥49 per month, does not include Kimi Code, so coding starts with Plus at ¥99, and the API charges per token.',
        },
        {
          type: 'paragraph',
          text: 'Kimi may offer trials or promotions, but they can change and are not a reliable production budget. Confirm any free allowance inside your account rather than assuming an older Adagio offer still applies.',
        },
      ],
    },
    {
      id: 'watching-quota',
      title: 'Watching Kimi usage while agents run',
      content: [
        {
          type: 'paragraph',
          text: 'Rate limits become an operational problem when several agents share them: you usually discover the wall when work stops. <a href="/en" class="text-neon-cyan hover:text-neon-purple transition-colors">CodeAgentSwarm</a> shows provider usage alongside parallel terminals so you can rebalance work before a session stalls.',
        },
        {
          type: 'paragraph',
          text: 'That pairs with the <a href="/en/guides/kimi-code-agent-swarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Kimi Code agent swarm guide</a>: use Kimi where it fits and keep another provider for overflow. If Cursor is the alternative, compare its subscription in the <a href="/en/guides/cursor-cli-pricing" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor CLI pricing guide</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Is Kimi Code free?',
      answer: 'The Kimi Code CLI is free and open source. Model usage is billed separately through a Kimi membership or the Kimi API. As of December 21, 2026, the cheapest membership with Kimi Code is Plus at ¥99 per month; Go at ¥49 does not include it.',
    },
    {
      question: 'How much does Kimi Code cost per month?',
      answer: 'The official Help Center lists Plus at ¥99, Pro at ¥199, Max at ¥699 and Ultra at ¥1,399 per month, all with Kimi Code, and Go at ¥49 without it. Annual billing lowers each one, for example Plus to ¥79 a month. Check your account for local currency and tax.',
    },
    {
      question: 'Which Kimi plan includes Kimi Code?',
      answer: 'Plus, Pro, Max and Ultra include Kimi Code; Go does not. Kimi Code documentation gives Pro and higher access to the up-to-1M context and the Highspeed models. Legacy Andante and higher plans keep Kimi Code for existing subscribers.',
    },
    {
      question: 'How do Kimi Code limits reset?',
      answer: 'Membership credits refresh each billing cycle and do not roll over. On the new plans Kimi Code has a rolling 5-hour limit and no weekly limit; legacy plans keep a weekly limit too. Check /usage inside Kimi Code for the limits and remaining capacity on your account.',
    },
    {
      question: 'What model does Kimi Code use?',
      answer: 'Kimi Code lists K3.1 Pro, K3, a 256K variant of K3 and K2.8 Preview (kimi-for-coding) from Plus, plus Highspeed variants from Pro. Plan level controls the Highspeed models and the maximum context.',
    },
    {
      question: 'How much do Kimi K3 and K2.7 Code cost through the API?',
      answer: 'For a million uncached input tokens and a million output tokens the Kimi API lists ¥20 and ¥100 on K3, or ¥13 and ¥68 on K3.1 Pro. The corresponding legacy K2.7 Code rates are ¥6.50 and ¥27. New API accounts have had no K2 access since October 31, 2026, and the planned end-of-December shutdown date has passed. Check availability in your account before comparing an old invoice with a K3 quote.',
    },
    {
      question: 'What is the Kimi coding plan?',
      answer: 'There is no separate coding plan to buy. Kimi Code is included in four of the five membership tiers: Plus at ¥99/month, Pro at ¥199, Max at ¥699 and Ultra at ¥1,399. Go at ¥49 leaves it out, and Pro or higher unlocks the up-to-1M context in Kimi Code.',
    },
    {
      question: 'What is the Kimi token plan?',
      answer: 'That is the pay-per-token route through the Kimi API, billed by usage instead of a membership. As of October 31, 2026 K3.1 Pro costs ¥1.30 cache hit, ¥13 input and ¥68 output per million tokens, and K3 costs ¥2, ¥20 and ¥100. It has no flat monthly ceiling, so set a platform budget first.',
    },
    {
      question: 'Which Kimi subscription do I need for Kimi Code?',
      answer: 'Plus at ¥99 or higher. Plus gives you K3.1 Pro, K3 and K2.8 Preview, while Pro at ¥199, Max at ¥699 and Ultra at ¥1,399 add up to 1M context and the Highspeed models. Go at ¥49 does not include Kimi Code. Kimi does not publish how many parallel sessions each tier supports, so check /usage on your own account.',
    },
    {
      question: 'What are the Kimi Moderato limits?',
      answer: 'Moderato is now a legacy plan: existing subscribers can keep and renew it, and it keeps both a 5 hour and a weekly Kimi Code limit. The current plan at the same ¥99 is Plus, which has a 5 hour limit and no weekly limit. Kimi publishes no request count for either, so run /usage inside Kimi Code to see where your account stands.',
    },
  ],
}

export default guide
