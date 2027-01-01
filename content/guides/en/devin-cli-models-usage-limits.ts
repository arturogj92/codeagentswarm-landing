import type { Guide } from '../types'

const guide: Guide = {
  "meta": {
    "slug": "devin-cli-models-usage-limits",
    "locale": "en",
    "title": "Devin Pro pricing, free SWE-2 and CLI usage limits",
    "metaTitle": "Devin Pro Pricing: Free SWE-2 and CLI Usage Limits",
    "metaDescription": "Devin Pro costs $20 a month and includes SWE-2, SWE-2.1 and SWE-2 Flash free in Desktop and CLI, with no end date. Check the daily and weekly limits.",
    "intro": "Devin Pro costs $20 per month. SWE-2, SWE-2.1 and SWE-2 Flash are free with no end date on Pro, Max and Teams, both in Devin Desktop and in Devin CLI. Trial plans pay per token; the SWE-2 trial discount ended December 31, 2026. Checked on January 1, 2027.",
    "ctaText": "The Devin model picker and quota panel are available in CodeAgentSwarm 2.4.0; the app download does not include a Devin subscription.",
    "ctaAgent": "devin",
    "highlightedWords": [
      "Devin"
    ],
    "publishedAt": "2026-09-11",
    "updatedAt": "2027-01-01",
    "alternateSlug": "devin-cli-modelos-cuotas",
    "socialImage": "/images/guides/devin-cli-og-en.png"
  },
  "sections": [
    {
      "id": "pro-swe-2",
      "title": "Devin Pro costs $20 per month",
      "content": [
        {
          "type": "paragraph",
          "text": "<a href=\"https://devin.ai/pricing\" class=\"text-neon-cyan hover:text-neon-purple transition-colors\">Official pricing</a> lists Pro at <strong>$20 per month</strong> with a free SWE model. Max costs <strong>$200 per month</strong> and has a much larger weekly quota. Teams is a flat <strong>$80 per month</strong> for up to 100 members."
        },
        {
          "type": "paragraph",
          "text": "The offer started on September 10, when <a href=\"https://x.com/devindesktop/status/2098092331140296972\" class=\"text-neon-cyan hover:text-neon-purple transition-colors\">Devin Desktop announced a month of unlimited usage on X</a> for Pro and Teams. Devin has since removed the end date and included SWE-2.1 and SWE-2 Flash."
        },
        {
          "type": "callout",
          "variant": "info",
          "content": "On January 1, 2027 the <a href=\"https://docs.devin.ai/desktop/models\" class=\"text-neon-cyan hover:text-neon-purple transition-colors\">model documentation</a> lists SWE-2, SWE-2.1 and SWE-2 Flash as free with <strong>no end date</strong> on Pro, Max and Teams in Devin Desktop and Devin CLI. The offer leaves out Devin Cloud sessions and SWE-2.1 Ultrafast. Read the price label in the model picker before a long task."
        },
        {
          "type": "paragraph",
          "text": "According to <a href=\"https://docs.devin.ai/desktop/accounts/quota\" class=\"text-neon-cyan hover:text-neon-purple transition-colors\">the quota documentation</a>, a model that is free on your plan does not count against your quota. Every other model does. Devin Cloud has a separate <a href=\"https://docs.devin.ai/admin/billing/self-serve#free-mode\" class=\"text-neon-cyan hover:text-neon-purple transition-colors\">Free mode</a>: the pricing page allows 2 sessions at a time on Pro, 4 on Max and 2 per member on Teams."
        },
        {
          "type": "paragraph",
          "text": "To assess its performance, see <a href=\"/en/guides/swe-2-benchmarks\" class=\"text-neon-cyan hover:text-neon-purple transition-colors\">SWE-2 benchmarks and a repeatable test on your project</a>."
        }
      ]
    },
    {
      "id": "quick-answer",
      "title": "Choose from the models your account exposes",
      "content": [
        {
          "type": "image",
          "src": "/icons/apps/devin-icon.svg",
          "alt": "Devin CLI",
          "size": "inline"
        },
        {
          "type": "code",
          "language": "bash",
          "code": "devin models list"
        },
        {
          "type": "paragraph",
          "text": "Inside the CLI, use <code>/model</code> to open its picker. The available catalog can change; organization settings may restrict it. Adaptive is a routing option, rather than a promise of one fixed underlying model. <a href=\"https://docs.devin.ai/cli/models\" class=\"text-neon-cyan hover:text-neon-purple transition-colors\">Official model documentation</a>."
        }
      ]
    },
    {
      "id": "choose-swe-2",
      "title": "How to select SWE-2 without guessing a model ID",
      "content": [
        {
          "type": "paragraph",
          "text": "Open <code>/model</code> in the interactive CLI, select a SWE-2 entry offered to your account and record its reasoning effort. The shortcut <code>swe</code> follows the latest model in that family, so it is not a permanent SWE-2 version pin. For repeatable comparisons, keep the exact catalog entry and CLI version."
        },
        {
          "type": "paragraph",
          "text": "Adaptive and Fusion are different choices from a fixed SWE-2 session. If the goal is to evaluate SWE-2, check the selection before each run rather than assuming every Devin answer used that model. See <a href=\"https://docs.devin.ai/cli/models\">Devin model selection</a>."
        }
      ]
    },
    {
      "id": "model-picker",
      "title": "The model picker in Chat",
      "content": [
        {
          "type": "image",
          "src": "/images/guides/devin-models-beta.webp",
          "alt": "Devin model picker in CodeAgentSwarm beta",
          "caption": "Real beta capture. Model names reflect the account and CLI used for this session; your catalog can differ.",
          "size": "full"
        },
        {
          "type": "paragraph",
          "text": "Read the selected model before sending a prompt. For a comparison, keep the task and project the same, then compare correctness and the checks that pass. A fast answer that names a nonexistent file is not a successful result."
        }
      ]
    },
    {
      "id": "meters",
      "title": "Context usage is not account quota",
      "content": [
        {
          "type": "table",
          "headers": [
            "Indicator",
            "What it tells you"
          ],
          "rows": [
            [
              "Context tokens",
              "How much conversation context the session is using."
            ],
            [
              "Daily / weekly quota",
              "Account allowance consumed within the reported window."
            ],
            [
              "Reset time",
              "When that reported allowance is due to refresh."
            ]
          ]
        },
        {
          "type": "paragraph",
          "text": "A conversation can have plenty of context remaining while the account has little quota left. Conversely, starting a new conversation can reduce its context size without replenishing the account allowance."
        }
      ]
    },
    {
      "id": "quota-panel",
      "title": "Read daily and weekly usage in the beta",
      "content": [
        {
          "type": "image",
          "src": "/images/guides/devin-quota-beta.webp",
          "alt": "Devin daily and weekly quota panel in CodeAgentSwarm beta",
          "caption": "Real beta interface with deterministic demo quota values, 75% daily and 20% weekly. These are illustrative values, not an actual account balance or plan allowance.",
          "size": "full"
        },
        {
          "type": "paragraph",
          "text": "CodeAgentSwarm reads the current Devin CLI profile and shows the usage windows returned for it. The percentages are used quota. A missing or failed response should not be interpreted as zero consumption."
        }
      ]
    },
    {
      "id": "plans",
      "title": "Check the plan before assuming a limit",
      "content": [
        {
          "type": "paragraph",
          "text": "Devin documents daily and weekly allowances for Pro and a weekly allowance without a daily cap for Max; Teams has no per-member allowance and draws all usage from the team's shared credits. Included quota can be shared across Devin products; on-demand credits have separate billing rules. Consult <a href=\"https://docs.devin.ai/admin/billing/self-serve\" class=\"text-neon-cyan hover:text-neon-purple transition-colors\">Devin billing</a> for the current terms."
        },
        {
          "type": "paragraph",
          "text": "CodeAgentSwarm does not turn its own subscription into Devin credit. Use the Devin account dashboard to verify your plan, billing and any additional usage before deciding to continue a large task."
        }
      ]
    },
    {
      "id": "practical-check",
      "title": "A quick check before a long run",
      "content": [
        {
          "type": "list",
          "items": [
            "Confirm the Devin account on the machine running the session.",
            "Read the selected model and the available quota windows.",
            "Split the task into changes you can review and test independently."
          ]
        },
        {
          "type": "paragraph",
          "text": "If authentication is missing, return to <a href=\"/en/guides/how-to-use-devin-cli\" class=\"text-neon-cyan hover:text-neon-purple transition-colors\">installation and login</a>. To pick up an existing task, use <a href=\"/en/guides/devin-cli-mcp-history\" class=\"text-neon-cyan hover:text-neon-purple transition-colors\">history and resume</a> instead of repeatedly pasting the same project context."
        }
      ]
    },
    {
      "id": "codeagentswarm-beta",
      "title": "Devin in CodeAgentSwarm: available in 2.4.0",
      "content": [
        {
          "type": "paragraph",
          "text": "Devin is available in CodeAgentSwarm for macOS, Windows and Linux. The screenshots were captured during beta testing. Sign in with the official Devin CLI on the computer that runs the agent."
        }
      ]
    },
    {
      "id": "after-promotion",
      "title": "What SWE-2 and SWE-2.1 cost on a trial plan",
      "content": [
        {
          "type": "paragraph",
          "text": "Use this table for trial plans. In <a href=\"https://docs.devin.ai/desktop/models\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-neon-cyan hover:text-neon-purple transition-colors\">Devin’s model documentation</a>, the dates for SWE-2 and SWE-2.1 differ. Check the model ID before estimating a run."
        },
        {
          "type": "table",
          "headers": [
            "Model",
            "Period",
            "Input",
            "Cached input",
            "Output"
          ],
          "rows": [
            ["SWE-2", "Until December 31, 2026", "$0.50", "$0.05", "$2.50"],
            ["SWE-2", "From January 1, 2027", "$3.00", "$0.30", "$15.00"],
            ["SWE-2.1", "Dec 9, 2026 to Jan 30, 2027", "$0.50", "$0.05", "$2.50"],
            ["SWE-2.1", "From January 31, 2027", "$2.00", "$0.20", "$10.00"],
            ["SWE-2 Flash", "No change announced", "$0.10", "$0.01", "$0.50"]
          ],
          "caption": "Trial prices per million tokens in Pacific time. Checked against Devin’s model documentation on January 1, 2027."
        },
        {
          "type": "paragraph",
          "text": "Take a trial task with 200,000 uncached input tokens and 20,000 output tokens, without cache writes. At the promotional rates it costs $0.15. The same token counts cost $0.90 on SWE-2 from January 1 and $0.60 on SWE-2.1 from January 31. These changes apply to trials. Pro, Max and Teams have separate terms for CLI and Desktop, and cloud sessions follow different rules."
        },
        {
          "type": "paragraph",
          "text": "Devin can end the offer for paid plans too. Keep one typical task and its result, so you can compare another model quickly if SWE-2 stops being free."
        }
      ]
    }
  ],
  "faq": [
    {
      "question": "Is SWE-2 unlimited forever with Devin Pro?",
      "answer": "Devin gives no end date. On January 1, 2027 its model page lists SWE-2, SWE-2.1 and SWE-2 Flash as free on Pro, Max and Teams in Desktop and CLI, and free models do not count against your quota. Trial plans pay per token at list rates after the December 31 discount expired. Devin Cloud has a separate Free mode with a limit of sessions at a time."
    },
    {
      "question": "Are context tokens the same as Devin quota?",
      "answer": "No. Context describes the current conversation. Account quota describes usage within the allowance windows reported for your plan."
    },
    {
      "question": "Does every Devin plan have a daily limit?",
      "answer": "No. The current Devin billing documentation describes Max as weekly quota without a daily cap. Check your actual plan and account dashboard."
    },
    {
      "question": "Does CodeAgentSwarm include Devin usage?",
      "answer": "No. Devin account access and usage are separate from the CodeAgentSwarm subscription. The integration is available from CodeAgentSwarm 2.4.0."
    }
  ]
}

export default guide
