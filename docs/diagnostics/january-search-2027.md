---
title: January 2027 search review and guide release comparisons
summary: Separate provider changes from Google rollouts, keep the deployment day out of the samples and check whether visitors can finish a task.
kind: diagnostic
area: telemetry
status: current
updated: 2026-12-30
symptoms: ["January 2027 core update", "agy command not found", "three Codex launchers", "weekly quota after parallel work", "ClinePass ends", "Google visits fell while downloads rose"]
files: ["components/guides/AgyPathCheck.tsx", "components/guides/CodeBlock.tsx", "components/guides/QuotaCalculator.tsx", "components/guides/quota-share.ts", "scripts/seo-downloads.mjs", "scripts/check-guide-downloads.cjs", "scripts/check-seo-editorial.mjs"]
related: ["guide-history-search.md", "search-intent-2026-12.md", "guide-page-weight.md"]
---

## Three different clocks

The production website uses the `master` branch of `arturogj92/codeagentswarm-landing`. Vercel reported [revision de0edd0](https://github.com/arturogj92/codeagentswarm-landing/commit/de0edd0d84fb4fa61bf870afe4370122d85b6253) live on December 30 at 08:49 UTC. The public sitemap returned 308 distinct URLs and the deployed text catalog matched the commit after normalizing line endings. [IndexNow accepted 308 URLs](https://github.com/arturogj92/codeagentswarm-landing/actions/runs/52715163222) with HTTP 200 after the shared layout change. Check actual Google indexing separately.

1. For the December 29 install changes, the first complete 28-day follow-up becomes available January 27 UTC. Mark the additional deployment on December 30.
2. For the December 30 release, omit December 30 itself. Compare December 23–29 with December 31–January 6 from January 7. Compare December 2–29 with December 31–January 27 from January 28. Start a new pair of windows on the real deployment day for any later release, including these January drafts. If one page changes twice, annotate both dates.
3. [Google announced its January update](https://status.search.google.com/incidents/fU879N8NogSGvAqh2dqp) on December 16. As of December 30, there is no rollout start date. Google mentions freshness for complex questions across all languages. Record the actual rollout dates from the dashboard, then [wait a full week after it ends](https://developers.google.com/search/docs/appearance/core-updates). Compare the first complete subsequent week with the last complete pre-rollout week in Search Console. Allow for [Search Console reporting dates and data lag](https://support.google.com/webmasters/answer/7576553). Keep Christmas, December’s updates, the December 11 download button and later edits in the analysis.

The December 30 mobile Chromium check loaded both history translations and the English price selector, and downloaded the original Git example by tapping its link. A headless WebKit page request and direct script requests for guide HTML received Vercel HTTP 429 challenges. That does not establish how real iPhones or Googlebot are served. On January 7 use [URL Inspection](https://support.google.com/webmasters/answer/9012289) on each [previously missing page](../seo/STATUS.md#december-29-install-guides-archived-sessions-and-plan-limits), both worktree guides, both new exercises and a translated sibling. Compare last crawl, indexed and live results, selected canonical and rendered article. If Google reports an access failure, correlate the URL and time with the hosting logs before changing access rules.

## Intent and baseline

The [December search export](../seo/STATUS.md#december-29-install-guides-archived-sessions-and-plan-limits) ends December 26. No fresh Search Console credentials or keyword-difficulty service were available on this host. In its final 28 days, the general Antigravity install group had 29,273 impressions and 43 clicks. Linux had 10,230 and 159. Windows had 3,062 and 16. The Mac group had 1,021 and 1 before its dedicated page launched. Codex on Windows had 6,761 and 29. Query groups can overlap.

Keep the general Antigravity guide as a router for an unknown OS. Keep shell-specific fixes on the existing OS pages. Avoid separate URLs for PATH errors, the promotion, ClinePass or the new year. Reassess Starter Quota on the pricing page after 28 full days (378 impressions without a click in the last query sample). A new article only makes sense if the query needs a different answer. For archived Claude sessions (4,381 impressions and 11 clicks), compare native recovery with the cross-project finder before moving either answer.

The table covers the 14 English and Spanish pairs revised locally after de0edd0. Each cell gives Umami pageviews / guide download clicks from the exact referrer `google.com`. Use complete UTC dates through December 29. The long window starts September 29, the two 28-day periods run November 4–December 1 and December 2–29, and the final week starts December 23. The 92-day site series had no days below 35% or above twice the median of the previous 14 days after warm-up. These samples include holiday effects and some recently published guides. They measure neither unique visitors nor completed installs.

| Existing article pair | One primary task to improve | 92 days | Prior 28 | Last 28 | Last 7 |
| --- | --- | ---: | ---: | ---: | ---: |
| [claude-code-plans-and-pricing](../../content/guides/en/claude-code-plans-and-pricing.ts) · [ES](../../content/guides/es/planes-y-precios-de-claude-code.ts) | Compare plans and understand a promotion vs regular usage | 13172 / 111 | 4609 / 38 | 3121 / 33 | 433 / 1 |
| [claude-code-weekly-limit-daily-budget](../../content/guides/en/claude-code-weekly-limit-daily-budget.ts) · [ES](../../content/guides/es/limite-semanal-claude-code-presupuesto-diario.ts) | Estimate a daily allowance from a weekly meter | 15 / 0 | 0 / 0 | 7 / 0 | 1 / 0 |
| [codex-plans-and-pricing](../../content/guides/en/codex-plans-and-pricing.ts) · [ES](../../content/guides/es/planes-y-precios-de-codex.ts) | Check whether a second Codex review fits the allowance | 284 / 2 | 74 / 2 | 42 / 0 | 14 / 0 |
| [claude-code-on-linux](../../content/guides/en/claude-code-on-linux.ts) · [ES](../../content/guides/es/claude-code-en-linux.ts) | Choose a native install or system package when PATH fails | 1237 / 54 | 630 / 19 | 525 / 35 | 140 / 7 |
| [codex-cli-on-windows](../../content/guides/en/codex-cli-on-windows.ts) · [ES](../../content/guides/es/codex-cli-en-windows.ts) | Separate PowerShell launchers from distinct installations | 848 / 41 | 233 / 10 | 188 / 9 | 70 / 4 |
| [how-to-use-antigravity-cli](../../content/guides/en/how-to-use-antigravity-cli.ts) · [ES](../../content/guides/es/como-usar-antigravity-cli.ts) | Choose an OS and interpret two agy checks | 1608 / 63 | 529 / 21 | 469 / 17 | 62 / 3 |
| [antigravity-cli-on-linux](../../content/guides/en/antigravity-cli-on-linux.ts) · [ES](../../content/guides/es/antigravity-cli-en-linux.ts) | Find agy in a Linux or SSH shell | 2127 / 36 | 993 / 19 | 600 / 15 | 44 / 3 |
| [antigravity-cli-on-mac](../../content/guides/en/antigravity-cli-on-mac.ts) · [ES](../../content/guides/es/antigravity-cli-en-mac.ts) | Distinguish Homebrew from a script installation | 2 / 0 | 0 / 0 | 2 / 0 | 2 / 0 |
| [antigravity-cli-on-windows](../../content/guides/en/antigravity-cli-on-windows.ts) · [ES](../../content/guides/es/antigravity-cli-en-windows.ts) | Check for agy.exe before repairing the user PATH | 356 / 5 | 130 / 4 | 74 / 1 | 13 / 0 |
| [devin-cli-models-usage-limits](../../content/guides/en/devin-cli-models-usage-limits.ts) · [ES](../../content/guides/es/devin-cli-modelos-cuotas.ts) | Distinguish trial prices from paid CLI and Desktop plans | 898 / 8 | 332 / 4 | 138 / 2 | 29 / 0 |
| [kimi-code-plans-and-pricing](../../content/guides/en/kimi-code-plans-and-pricing.ts) · [ES](../../content/guides/es/planes-y-precios-de-kimi-code.ts) | Compare K3.1 Pro and K3 costs for one request | 586 / 2 | 152 / 0 | 104 / 1 | 23 / 0 |
| [kimi-k3-with-claude-code](../../content/guides/en/kimi-k3-with-claude-code.ts) · [ES](../../content/guides/es/kimi-k3-con-claude-code.ts) | Find stale K2 subagent aliases in Claude Code | 134 / 0 | 57 / 0 | 22 / 0 | 2 / 0 |
| [cline-vs-claude-code](../../content/guides/en/cline-vs-claude-code.ts) · [ES](../../content/guides/es/cline-vs-claude-code.ts) | Choose a billing method after ClinePass | 22 / 0 | 14 / 0 | 8 / 0 | 2 / 0 |
| [how-to-use-cline-cli](../../content/guides/en/how-to-use-cline-cli.ts) · [ES](../../content/guides/es/como-usar-cline-cli.ts) | Change a provider and resume an existing local task | 10 / 0 | 5 / 0 | 5 / 0 | 1 / 0 |
| All 14 pairs | 28 canonical URLs | 21,299 / 322 | 7,758 / 117 | 5,305 / 113 | 836 / 18 |
| All guides | 294 canonical URLs at release | 72,892 / 1,598 | 25,342 / 524 | 18,694 / 558 | 3,193 / 118 |

The Linux Claude pair produced 35 clicks on 525 views, compared with 33 on 3,121 for Claude pricing. Keep the high-intent Linux fixes easy to reach. On pricing pages, first check whether readers actually use the calculator. On installation pages, inspect ranking and clicks for each OS query group and the matching destination. Compare similar positions, devices and locales before changing another title. Separate demand from click rate.

## January source checks

| Date | Check | What changes the answer |
| --- | --- | --- |
| January 1 | [Devin trial rates](https://docs.devin.ai/desktop/models) | SWE-2 changes after December 31 Pacific time. On 200k uncached input and 20k output tokens, the trial cost goes from $0.15 to $0.90. Check the paid CLI and Desktop terms separately from cloud usage. |
| January 1 | [Kimi API rates and retirement notice](https://platform.kimi.com/docs/pricing/chat) and [changelog](https://platform.kimi.com/docs/changelog) | Preserve the October 31 cutoff for new accounts. A planned retirement alone cannot prove all older accounts lost access. Change the status only after confirmation. The subscription and pay-per-token catalogs differ. |
| January 4 at 00:00 UTC, 01:00 Madrid | [Claude usage promotion](https://support.claude.com/en/articles/19096155-holiday-2026-usage-promotion) | The offer ends January 3 at 16:00 Pacific. The local revision replaces the active promotion warning with a dated measurement example. Review the date and compare a fresh run on the same account. API calls and usage credits were excluded. |
| January 15 | [Cline transition](https://docs.cline.bot/joining-replit) | Check ClinePass, credits and account sign-in. Local tasks can continue after switching providers. Preserve local history and avoid confusing it with hosted account data. |
| January 31 | [Devin trial rates](https://docs.devin.ai/desktop/models) | Recheck SWE-2.1 after January 30 Pacific time. The same trial task moves from $0.15 to $0.60 if the published rates hold. |

The initial catalog had 116 guide search titles with 2026 (57 EN and 59 ES). The 13 revised in these topics accounted for 4,058 of the 7,845 Google views of those pages in the final 28-day window. The other 103 titles represent 53 topics and 3,787 views. Sort by pageviews within each locale, allow for recently published articles and leave genuinely historical dates alone. [Google advises against cosmetic date updates](https://developers.google.com/search/docs/fundamentals/creating-helpful-content). For the next fact check, start with these English pages and their translations. Counts below cover each English page alone.

- `codex-yolo-mode` (524 views). Check the [0.180.0 note](https://github.com/openai/codex/releases/tag/rust-v0.180.0), current release and the effective review settings for a workspace. Preserve version qualifications.
- `opencode-plans-and-pricing` (356 views). Check published model rates and provider billing separately from the free CLI.
- `run-multiple-claude-code-sessions` (288 views) and `claude-code-agent-swarm` (162). Distinguish opening independent sessions from delegating parts of a task.
- `kimi-code-vs-claude-code` (210 views). Revisit the model comparison after the Kimi retirement check.

## Evidence a reader can reproduce

[Existing quota monitors](https://github.com/omrikais/cctally) already offer forecasts. Here a reader can answer a smaller question immediately from two readings without installing a monitor. A drop from 60% to 54% costs six percentage points across the account. A 12.5-point daily target leaves 6.5 points and a repeat at equal cost leaves 0.5. If the percentage rises, or the account or window changes, take a fresh sample. A steady reading cannot predict a free run. This is a scenario, not an estimate of requests per model.

[Google’s troubleshooting page](https://antigravity.google/docs/cli/troubleshooting/) and [other error guides](https://diylabhub.com/antigravity-cli-errors-fixes/) cover common setup failures. The exercise cross-checks the shell result with the default installer location before suggesting a PATH change. The per-system articles carry the read-only commands in the initial HTML. Compare the selected path with the Providers setting before changing a shared environment.

- Windows PowerShell resolved one `agy.exe`, confirmed the expected file and printed version 1.5.29. `Get-Command -Name codex -All` found a PowerShell launcher, CMD wrapper and extensionless launcher in one directory. `where.exe codex` returned two of those three. Counting matches cannot establish how many installations exist.
- Tested the Bash snippets for both commands with an isolated home directory containing spaces. Covered missing, present outside PATH, one match, two matches and a match outside the native installer path. This was Git Bash on Windows. The check did not run a real Linux or macOS install.
- The npm Windows package for Cline CLI 3.0.77 confirmed `cline auth`, `cline history`, `--id` and `update` in help with an empty profile. No sign-in or paid request. The vendor notice is the basis for what remains available after January 15.

## Manual measurement and validation

With the normal read-only analytics credentials, run only after the indicated UTC day is complete. A premature run reports the first eligible date before any network access. The earlier positional end-date syntax still compares adjacent 28-day windows.

```sh
node scripts/seo-downloads.mjs --release 2026-12-30 7
node scripts/seo-downloads.mjs --release 2026-12-30 28
node scripts/seo-downloads.mjs --release 2026-12-30 28 /en/guides/claude-code-plans-and-pricing /es/guias/planes-y-precios-de-claude-code
```

The report accepts canonical paths, counts download events per platform and keeps example uses and related-guide clicks separate. When the signal is missing, leave it unknown. The all-guide report also returns server installer requests from every referrer when the full period is available. Never attribute all of those requests to Google. A comparison crossing another release is descriptive.

After building, run `node scripts/check-seo-editorial.mjs`, `node --test scripts/seo-downloads.test.mjs components/guides/quota-share.test.mjs content/guides/pricing-data.test.mjs` and the [loopback checks](guide-page-weight.md). Test the two-home-page split with `NEXT_PUBLIC_HOME_HERO=split` at build time. The single static hero intentionally uses a shared cache. The mobile example checks exercise all three platforms in both languages and verify that the analytics event contains only the exercise name. Compare the size with the same build settings. Mean HTML rose from 18,879 to 18,928 gzip bytes and linked JS from 197,663 to 197,706 across 294 guides. All prior guide targets were retained.
