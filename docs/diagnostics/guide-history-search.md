---
title: Conversation recovery and Antigravity quota decisions
summary: Which guide receives each query, which fields the public app can search and how to verify the examples and their measurements.
kind: diagnostic
area: telemetry
status: current
updated: 2026-12-30
symptoms: ["history traffic has few guide downloads", "Antigravity Starter Quota", "OpenCode 2 history missing", "guide example counted as a download", "regional prices changed"]
files: ["components/guides/HistorySearch.tsx", "components/guides/history-example.ts", "components/guides/QuotaWindows.tsx", "components/guides/AntigravityPrices.tsx", "content/antigravity-prices.json", "components/guides/GuideExamples.tsx", "scripts/antigravity-prices.mjs", "scripts/seo-downloads.mjs", "scripts/check-seo-editorial.mjs", "scripts/check-guide-downloads.cjs"]
related: ["guide-page-weight.md", "search-intent-2026-12.md"]
---

## What to compare after deployment

These observations predate the code in this revision. The host had no live Search Console login. The [December 29 query review](../seo/STATUS.md#december-29-install-guides-archived-sessions-and-plan-limits) records September 28 through December 26. Archived Claude Code sessions had 16,944 impressions and 68 clicks. Antigravity limits had 15,589 and 154. The narrower Starter Quota query had 1,886 and 4. Query groups can overlap.

Umami, UTC, September 29 through December 29 inclusive. Exact referrer `google.com`. Each group covers both languages. Counts use expanded pageviews and exact platform download events on the specified guide paths. They exclude CTA clicks, calculator usage, mobile form submissions and installer requests.

| Existing articles | Views | Download clicks | Clicks per 100 views | Bottom related link clicks |
| --- | ---: | ---: | ---: | ---: |
| Native Claude, Codex, OpenCode and Antigravity history | 7,335 | 73 | 1.00 | 4 |
| Combined history in CodeAgentSwarm | 55 | 0 | 0.00 | 0 |
| Antigravity prices | 5,726 | 129 | 2.25 | 8 |
| Antigravity general setup, Linux, Windows and Mac | 4,093 | 104 | 2.54 | 6 |
| Claude sessions, accounts and multiple chats | 3,585 | 97 | 2.71 | 8 |
| OpenCode on Windows and Linux, parallel sessions and swarm | 6,913 | 262 | 3.79 | 8 |

The bottom related link event covers one placement only. The history pages registered 3,511 scroll-to-25% events, so the first useful answer and link belong near the top. Visitors may be done once they restore a conversation in the original CLI. A low rate alone cannot distinguish that success from a disappointing answer. The recent Mac guide has only two views in this cohort. Do not rank it against mature pages from those observations.

| Same paths, clicks / views | Nov 4 through Dec 1 | Dec 2 through Dec 29 |
| --- | ---: | ---: |
| All guides | 524 / 25,342 | 558 / 18,694 |
| Native history group | 20 / 2,505 | 24 / 1,428 |
| OpenCode group | 71 / 2,284 | 118 / 1,929 |
| Antigravity pricing | 49 / 2,344 | 52 / 2,201 |
| Antigravity installation | 44 / 1,652 | 33 / 1,145 |

The four OpenCode topics contributed 47 more clicks. Linux and Windows each moved from 25 to 45. The reviewer guide moved from 14 to 24 and multiple sessions from 7 to 4. All other guides together moved from 453 to 440 clicks. Recheck the installation pages separately when interpreting the overall gain of 34.

The previous diagnostic used windows ending a day earlier. The December 11 download placement, holidays and [December rollout](https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X) all overlap. The [January announcement](https://status.search.google.com/incidents/fU879N8NogSGvAqh2dqp) mentions content freshness and longer questions. At review time the January rollout had yet to begin. Preserve dates for link-only fixes. Verify time-sensitive claims against the actual version or source before updating a visible review date.

## Why these existing URLs

- Keep `claude-code-history-complete-guide` for recovering, archiving, searching or retaining a native Claude session. Keep `claude-code-history` for finding a file or decision when the reader has forgotten which tool or project they used. Codex, OpenCode and Antigravity history pages answer the native question first. They link to the same working search case. [Caprock](https://caprock.dev/guides/claude-code-history/) already covers native search and [Wake](https://wake.cool/) offers cross-tool history. A reproducible wrong-project result and the limits of message search are useful evidence.
- Keep `antigravity-plans-and-pricing` for Starter Quota, limits, regional prices and checking whether the next task fits. Keep the general install page for first-run checks, then use the existing Windows, Linux and Mac articles for their own PATH, sign-in or storage differences. On Windows, the installed agy 1.5.29 help lists `install` as shell and path configuration, `login --no-browser`, `login --status`, `conversations list` and `usage --json`. Documentation can describe commands newer than the installed version.
- Distinguish the CLI’s [native swarm](https://antigravity.google/docs/swarm/) from independent worktrees and cross-provider review. Keep permission rules on the existing OpenCode and Antigravity permission guides. Avoid adding another generic GUI, mobile, alternative or free-tier URL for the same answer. The homepage, guide indexes and articles link directly to the relevant local-language examples.

## Evidence and limits of the history example

Checked the public desktop tag `v2.6.0` using synthetic conversations. No installed account, private project, user history or credential is needed.

1. The session finder starts with three matches for `shipping.cjs`. Select `shop`, then search `490` and expand the one remaining record. The test is in `shipping-tests`, separate from the fix. In the title-only Antigravity fixture, `EADDRINUSE` matches the title and `3000` appears only when the record is opened. Searching for the latter produces no match. The page uses exact normalized search and whole words. Bookmarks and approximate spelling are outside this example.
2. Compared both languages against the desktop worker and file parsers on 960 query, order and filter cases. Compared highlight offsets in 8,222 cases against `findNormalizedMatch`. A separate routing check used stub parsers for all 12 agents. Title matching was available for all supplied titles. Only Claude Code, Codex, Pi, Devin CLI, Muse Code, Cline and GitHub Copilot reached the content search branch. Actual data availability still depends on the installation.
3. In three synthetic OpenCode database arrangements, the released reader returned v1, no sessions from a v2-only store, and v1 only from the mixed case. The development reader at `97205d54d` handled both. Keep the instructions versioned until a public release with the new reader is confirmed. A separate Codex fixture found the default sessions folder. An override and the archived folder required going back to the CLI.
4. The example uses five records embedded in the site. The initial results expand with native details before hydration. There is no request to a visitor’s desktop. Mobile and desktop QA checked locale changes and canary inputs, including a search with no results.

## Reproducing the OpenCode checks

The [OpenCode install guide](https://opencode.ai/docs/) lists `@opencode/cli` for the new version. On Windows x64, a global `opencode-ai` 1.18.23 installation exposed three PowerShell matches in the same directory. With a separate local npm installation of `@opencode/cli` 2.7.0 and lifecycle scripts disabled, its binary target contained a 229-byte placeholder. After the reviewed upstream postinstall step in the disposable directory, the local npm wrapper printed `opencode v2.7.0`. The two packages can expose the same command. Check precedence before reinstalling anything. Linux binary selection was checked in the upstream package and documentation. No Linux installation was performed.

Use only a throwaway profile and sample repository. Keep the home, XDG data, config, cache, state and Windows app directories under that profile. Disable model downloads and automatic updates for the test. Use `--standalone` for an isolated server. No model calls, remote pushes, actual agent work or edits to installed data are necessary.

- Let `opencode --standalone session list --format json` create an empty profile and verify an empty list. The local 2.7.0 database used `session_v2`. Supply synthetic records in the disposable fixture, with known creation order and one project ID. The newest row was a child, followed by an archived parent-level entry and two active parent-level entries. The CLI returned the three top-level rows, including the archived one. With `-n 1` it returned the archived one. The released 2.6.0 app reader saw none in that same fixture. A development reader saw the two active top-level entries.
- In a copy of the test database, add 103 older parent-level rows. The default listing returned 100, and `--max-count 125` returned 106. Both excluded the child. Exporting the archived fixture with `--sanitize` redacted the title and directory but retained session and project identifiers. It contained no messages. Never assume a shared export is anonymous.
- Load the exact Markdown role and project permission JSON from the bilingual guides in the sample project. `opencode --standalone debug agents` reported all three sample shell rules for Build in order. The discount reviewer had mode `subagent` with overriding edit and shell denials. That checks the configuration the CLI read. It does not demonstrate isolation from all other tools.

## Maintaining the country and quota tools

[Google’s pricing selector](https://antigravity.google/pricing/) supplies the two monthly prices for each of 150 regions in this snapshot. Run `node scripts/antigravity-prices.mjs` to compare the live selector JSON with the checked-in rates. A difference returns a failure for inspection. Use `--write` for an intentional refresh, then check the country count, examples, date, titles, CTA, monthly tables and the seven shared comparison tables per language. The script retains the snapshot date when data is unchanged. Builds and visitor interactions use the local snapshot. A dataset-only change selects the two price URLs for IndexNow after deployment.

The simulator uses the percentage remaining before and after a representative task in a single model group. It subtracts the drop for each additional job, separately for both limits. With 68 to 44 and 62 to 56, two additional jobs would exceed the short window by four points and leave 44% of the weekly balance. A reset, concurrent usage, different model group or change in workload invalidates the estimate. A count is not a percentage. [Google’s limits](https://antigravity.google/docs/plans/) distinguish free and Plus, trial entitlements, paid Pro and Ultra. [CLI usage](https://antigravity.google/docs/cli/commands/usage/) is unavailable with a Gemini API key. In CodeAgentSwarm 2.6.0 a successful fallback CLI report can be cached for three minutes.

## Recheck

After the usual production build, run `node scripts/check-seo-editorial.mjs` and `node --test components/guides/history-example.test.mjs components/guides/quota-window.test.mjs components/guides/regional-prices.test.mjs content/guides/pricing-data.test.mjs scripts/seo-downloads.test.mjs scripts/seo-report-indexnow.test.mjs`. The [headless guide check](guide-page-weight.md#repeat-the-checks) also covers the new exercises in both languages. The two homepage variants have a separate split build check.

All 308 sitemap URLs answered locally. All 3,698 existing article targets remained and 14 were added. The final average HTML size across 294 articles was 18,879 compressed bytes using the [same method](guide-page-weight.md#measure) as the 31,654-byte baseline. The average separate RSC payload was 9,272 bytes and referenced scripts were 197,663 bytes. These measurements do not establish any change in field speed or ranking.

Checking only article-to-article links missed ten brand links to the unprefixed root. That route selects a language from browser preferences, which can differ from the language of a guide opened from search. With explicit home links in the articles, each language reaches all 154 sitemap pages from its own homepage in at most two steps. The only internal destinations outside the sitemap were the Discord redirect and the downloadable worktree example. This check counted ordinary HTML anchors and excluded switching to the other language.

Record the actual deployment date. Check coverage and selected canonicals after seven full days. For a core update, also allow [at least a week after rollout completion](https://developers.google.com/search/docs/appearance/core-updates). After 28 complete days compare the same queries, locales and device types against the previous 28. Watch the two Claude history pages for a shift in which one receives the same query. Track combined clicks as well as positions. Repeat the check for Starter Quota before considering a dedicated article.

Use `node scripts/seo-downloads.mjs YYYY-MM-DD` with the last completed UTC day, optionally followed by exact bilingual paths. Include both locales when reproducing a group. The `guide_example_used` event carries only an exercise name once per mounted exercise after an interaction. An absent series returns null. A reader can use two tools on the same page. These counts cannot establish how many distinct people installed the app or attribute a later download to a specific interaction.
