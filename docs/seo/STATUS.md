# SEO status

Last updated: 2027-01-01

## January 1 scheduled data refresh

Automated scheduled review. No Search Console credentials on this Windows PC.

Umami, last 7 days (Dec 25-31): 6,356 pageviews, 5,389 visitors, 2,971 Google referrals. Previous 7 (Dec 18-24): 6,976 pv, 5,930 visitors. 28 days (Dec 4-31): 31,940 pv, 26,488 visitors (down 28% from previous 28: 44,264 pv). Christmas dip continuing but stabilizing week to week.

Downloads last 28 days from guides: Windows x64 492, Linux deb 285, macOS Silicon 108. From home: Win x64 206, Silicon 71. AI referrals 28 days: gemini.google.com 432 (up), chatgpt.com 22, perplexity 7, claude.ai 2.

Google status: January 2027 core update pre-announced Dec 16, NOT yet rolling out as of January 1.

Data changes in 15 files (EN + ES):

- Kimi Code: K2 planned retirement date (end of Dec 2026) passed with no official confirmation. K3.2 Flash added in December. Updated API pricing check date and FAQ in `kimi-code-plans-and-pricing` pair.
- Devin: SWE-2 trial rate discount ended December 31. Updated intro, callout, caption and FAQ in `devin-cli-models-usage-limits` pair.
- Competitor star counts: T3 Code 116K to 120K (+3.2%), Paseo 29,100 to 29,500, Claude Squad last push Dec 31, Nimbalyst Dec 31. Updated `best-tools-to-run-multiple-ai-coding-agents`, `t3-code-vs-codeagentswarm`, `paseo-vs-codeagentswarm`, `superset-vs-codeagentswarm`, `nimbalyst-vs-codeagentswarm` and their Spanish pairs, plus `competitor-facts.json`.
- Vibe Kanban stays at 29,100 (29,132 rounds to 29,100).

Reviewed 20 guide pairs for stale data, em dashes and bilingual parity, starting from the least recently updated: `best-mcp-servers-claude-code`, `claude-code-tips-and-tricks`, `view-claude-code-changes-real-time`, `cursor-agent-swarm`, `multiple-claude-code-accounts`, `ai-commit-messages-claude-code`, `claude-code-agent-swarm`, `claude-code-skills-marketplace`, `codex-cli-vs-cursor`, `devin-cli-on-linux`, `how-to-use-multiple-claude-code-terminals`, `auto-kanban-ai-coding-agents`, `best-claude-code-setup-windows`, `claude-code-agent-teams-vs-codeagentswarm`, `claude-code-mobile-app`, `claude-code-subagents`, `claude-code-vs-cursor-vs-codex`, `cline-agent-swarm`, `codex-mobile-app`, `control-claude-code-from-phone`. All clean: no em dashes, no stale model or CLI versions, bilingual parity confirmed. Continue from `github-copilot-cli-agent-swarm` on the next pass.

Cross-agent pricing comparison table verified identical across all 4 EN guides and all 4 ES guides that carry it.

Claude holiday promo warning (ends Jan 3 at 4 p.m. PT) left in place per schedule. Remove after January 3.

Not changed on purpose: Cline CLI 3.0.77 and ClinePass ending Jan 15 are already current. Codex CLI 0.180.0 is still the latest stable. Opus 5.5 references in Antigravity guides are correct (Google AI still offers 5.5). OpenCode "Claude Sonnet 5.5" API reference left as-is pending verification. Muse Wonder benchmarks reference Opus 5.5 as historical data.

Two notes from the 20-pair review to track: `claude-code-agent-teams-vs-codeagentswarm` verification date October 31 (Agent Teams still experimental); `claude-code-mobile-app` references Android beta and Discord channel.

Validation: TypeScript check, production build, 69 node tests and 10 static check scripts passed. Competitor-refresh --check shows no meaningful drift.

Next source checks: Claude on January 4, Cline on January 15, Devin again on January 31.

## December 30 publication and January review

The seven commits through [de0edd0](https://github.com/arturogj92/codeagentswarm-landing/commit/de0edd0d84fb4fa61bf870afe4370122d85b6253) reached production on December 30 at 08:49 UTC. The two local reports below describe the work included in that release. The public sitemap has 308 unique URLs. IndexNow accepted the submission. Google indexing still needs verification.

The [January review](../diagnostics/january-search-2027.md) records the dated provider checks, actual command results, query gaps, 14 article pairs and 92-day baseline for the next release. These follow-up edits were prepared after de0edd0. Give them a separate measurement window when they deploy.

- Use January 7 and 28 for complete 7- and 28-day comparisons of de0edd0. Run the new `--release` report with December 30 as its anchor. Leave the launch day out of both samples.
- Recheck Devin and Kimi on January 1, Claude on January 4 UTC, Cline on January 15 and Devin again on January 31. The January core update has only been announced. Wait a week after it ends for the separate Search Console comparison.
- Prioritize Claude Code on Linux (35 download clicks from 525 Google views in the last 28 complete days), Antigravity installation (33 from 1,145) and Claude pricing (33 from 3,121). Keep the existing URLs. All three groups cover English and Spanish.

## December 30 history, pricing and bilingual navigation

Local follow-up on `seo/search-dec29`. The [measurement notes](../diagnostics/guide-history-search.md) record the exact paths, dates, version checks and decisions. No new URLs or new live Search Console export. The December 26 query cutoff still applies.

- Revised 30 guide pairs since the first local review, including the OpenCode Windows and Linux version checks, parallel sessions and reviewer role. With both editorial reviews combined, 58 distinct guide pairs received editorial changes. Reuse the native history pages for recovery, the combined history page for cross-project search and the Antigravity pricing page for both limits and regional prices. Recheck overlapping queries before splitting pages.
- In 92 complete days through December 29, Umami recorded 73 download clicks on 7,335 Google views of the four native history topics. The Antigravity pricing and installation articles recorded 233 on 9,819. These precede the new exercises. Example uses have separate attribution.
- The [page-weight investigation](../diagnostics/guide-page-weight.md) covers the common layout. With all copy changes included, mean HTML fell from 31,654 to 18,879 gzip bytes across 294 guides. All 308 canonical addresses and all 3,698 earlier article targets were verified locally.
- Ten additional link corrections keep the reader’s language when going home from an article. Each localized homepage reaches its 153 other canonical pages with at most two links. Existing article dates were preserved for these fixes.
- On the next pricing review compare the country selector with `node scripts/antigravity-prices.mjs`. Start the 7-day indexing and 28-day search and download comparisons on publication. The January core update was still at the announcement stage on December 30.

## December 29 guide intent and tools

This work was validated locally on `seo/search-dec29` against the website at `e5c4363`. The earlier December 29 publication below predates these changes. Start the measurement window when this revision goes live.

- Kept the 308 canonical URLs and all 816 previous section targets in the 68 edited pages. The guide indexes link directly to the Git exercise and quota calculator. Every guide remains available without client-side search.
- The [diagnostic and baseline](../diagnostics/search-intent-2026-12.md) records why the GUI, dashboard, pricing and comparison guides need different next steps. Five pairs received single-purpose corrections to permission advice without changing their dates.
- The Cursor CLI installation query now has an answer in the existing Cursor and Grok Build articles. The two Codex parallel-work guides cover different tasks. The Google UK AI parameter is tracked in the existing aggregate report. Regenerating `llms.txt` alone no longer selects every URL for IndexNow.
- Recheck indexing after seven complete days and the matched search and download cohorts after 28. January’s announced core update, Christmas and the December 11 download button change complicate a direct before-and-after comparison.

## December 29 data refresh (second session)

Scheduled automated review. No Search Console credentials on this Windows PC.

Umami, last 7 days (Dec 22-28): 6,330 pageviews, 5,327 visitors, 3,044 Google referrals. Down from 7,662 pv and 6,470 visitors the previous week. The trend (Dec 8-14: 9,606, Dec 15-21: 7,662, Dec 22-28: 6,330) is consistent with the Christmas week drop.

Top pages last 7 days: antigravity-plans-and-pricing (530 pv), claude-code-plans-and-pricing (457), /en (408), opencode-on-windows (225). AI referrals: gemini.google.com 105 visits (up from 75), chatgpt.com 8.

Downloads last 28 days from guides: Windows x64 474, Linux deb 279, macOS Silicon 126.

Google status: December 2026 core update rolled out Dec 2-18. Spam update Dec 8-9. Quality Rater Guidelines updated Dec 10. Signed-out SERP results past position 30 redirect to sign-in since Dec 16. January 2027 core update pre-announced Dec 16.

Data changes in 19 files (EN + ES):

- Kimi Code CLI 2.4.1 to 2.7.2 (November 20 release): `how-to-use-kimi-code`, `kimi-code-on-windows`, `kimi-code-yolo-mode` and their Spanish pairs.
- Cline CLI 3.0.74 to 3.0.77 (December 16 release): `how-to-use-cline-cli`, `cline-cli-on-windows-and-linux` and their Spanish pairs.
- Opus 5.5 to 5.6 model reference in `kimi-code-vs-claude-code` and its Spanish pair. Claude Code now defaults to Opus 5.6 and Sonnet 5.6 since December 21.
- Sonnet 5.5 to 5.6 comparison reference in `grok-build-pricing` and its Spanish pair.
- Competitor star counts and dates updated via competitor-refresh: T3 Code 107K to 116K, Paradev 17.6K to 17.8K, Paseo 28.5K to 29.1K, Nimbalyst 2.2K to 2.3K, Pane 750 to 800. Updated in `best-tools-to-run-multiple-ai-coding-agents`, `t3-code-vs-codeagentswarm` and their Spanish pairs, plus `competitor-facts.json`.

Reviewed 27+ EN guide files and their ES pairs for stale data, em dashes and version references. No em dashes found anywhere. Guide pairs reviewed include: all Kimi Code guides (6 pairs), all Cline guides (4 pairs), Claude Code pricing, Antigravity pricing, Antigravity vs Gemini, Muse Wonder, Cursor pricing, Kimi pricing, Grok Build pricing, OpenCode pricing, project switcher, task management, Antigravity YOLO mode, Cursor Agent ACP, Cursor vs Claude Code, and the five conflict/notification guides.

Opus 5.5 references checked in 14 files. Most are contextually correct: Antigravity guides list 5.5 as a model offered by Google AI Pro, Claude pricing explains the 5.5 to 5.6 transition, Muse benchmarks compare against 5.5 (historical data). The two that needed fixing (kimi-code-vs-claude-code and grok-build-pricing) were updated. The OpenCode pricing guide lists "Claude Sonnet 5.5" as an API model offered through the Console, which may be correct if OpenCode hasn't added 5.6 yet.

Kimi API pricing page section notes K2 series "planned to go offline at the end of December". We are Dec 29. If K2 goes offline, the API pricing section and FAQ in `kimi-code-plans-and-pricing` need updating. Check in the January review.

The first pass checked the descriptions of merge conflicts. A later check against the [Codex terminal settings](https://learn.chatgpt.com/docs/config-file/config-advanced) and [Antigravity CLI settings](https://antigravity.google/docs/cli/reference/) found that both CLIs support notifications. The guide revision documented above corrects the terminal, history and isolation claims in the five outstanding guides.

Antigravity Claude models verified on Google's pages today: still Claude Opus 5.5 and Sonnet 5.5. No 5.6 models available through Google AI yet.

Validation (second pass, fresh worktree): TypeScript type check, production build (354 static pages), 47 node tests and all 9 static check scripts passed. Competitor refresh shows no meaningful changes (Vibe Kanban 29,065 to 29,101, still rounds to 29,100; Pane and Parallel Code hit API rate limits).

## December 29 install guides, archived sessions and plan limits

The owner asked for the open points of the December 28 review and for new guides where the data supports them. The site goes from 304 to 308 public URLs and from 290 to 294 guides.

Evidence: Search Console by query and page from September 28 to December 26, both languages, without counting section links twice. Keyword difficulty comes from SEO MCP.

| Intent | Impressions / clicks | Decision |
| --- | --- | --- |
| Install Codex CLI, no system named | 12,717 / 61, difficulty 0. Most of them in October, see the trend below. Google showed the Linux and Windows guides | New pair: `how-to-use-codex-cli`, `como-usar-codex-cli` |
| Antigravity CLI on a Mac | 1,939 / 4. Google showed the general guide | New pair: `antigravity-cli-on-mac`, `antigravity-cli-en-mac` |
| Antigravity CLI on Windows | 6,715 / 48. The general guide got more impressions than the Windows guide | Rewrite, with the install command first |
| Archived Claude Code sessions | 16,944 / 68 | New section and FAQ in the complete history guides, plus one that lists every session |
| Antigravity limits | 15,589 / 154 | Section in the pricing guides, no separate page |
| "Antigravity Starter Quota" | 1,886 / 4 | Section and FAQ in the pricing guides. Consider a page only if the January review shows impressions without clicks |
| Codex auto mode | 30,312 / 651 | Update, because Codex changed the default on December 23 |
| Cursor CLI install | 5,268 / 18 | Addressed in the later December 29 Cursor and Grok Build guide revision |
| OpenCode general guide, Claude Code worktrees | Little demand here, or already covered by several guides | Not created |

Changed in English and Spanish:

- `antigravity-cli-on-windows`: PowerShell and CMD install, sign in, update, PATH repair, native Windows or WSL, uninstall.
- `codex-cli-on-windows`: OpenAI's PowerShell installer first, then winget and npm. The sandbox section now says that native Windows has its own sandbox. That closes two points left open on December 28.
- `claude-code-history-complete-guide`: how to list every session and where archived ones are in the terminal, the desktop app and claude.ai/code.
- `devin-cli-models-usage-limits` and `antigravity-plans-and-pricing`: titles and descriptions no longer state old facts. Prices, limits and models were read again on the official pages.
- `how-to-use-antigravity-cli` and `antigravity-cli-vs-gemini-cli`: models, MCP settings, permission modes and update commands. Google still lists the Claude 5.5 models, so that note from December 27 is closed for these guides.
- `codex-yolo-mode`: automatic approval review and how to turn it off. `codex-cli-on-linux`: a warning about the unofficial snap, and an FAQ on apt and snap.
- `claude-code-en-windows`: the FAQ on installing in WSL, which only the English guide had. In both languages, the last FAQ showed the raw HTML of a link. FAQ answers are plain text, so do not put tags in them.
- One link or one corrected sentence, without a new date: `codex-cli-on-mac`, `antigravity-cli-on-linux`, `run-multiple-codex-sessions`, `codex-agent-swarm`, `gpt-6-1-sol-for-coding`.

The "next guide" link: without `relatedSlug`, the site picks it from a hash that depends on how many guides share the same `ctaAgent`. Adding a guide therefore changes the link on others. The install guides now set `relatedSlug` and point to the parallel sessions, agent swarm or GUI guides.

Facts to check again when these pages change:

- [Codex 0.180.0](https://github.com/openai/codex/releases/tag/rust-v0.180.0) (December 23) turns on automatic approval review for eligible `workspace-write` sessions. OpenAI's [auto-review page](https://learn.chatgpt.com/docs/sandboxing/auto-review) still describes the earlier default. The guide states both. It was not tested on 0.180.0.
- `winget install OpenAI.Codex` works and OpenAI's release workflow publishes it, but the install page does not mention it. `codex update` does not cover winget installs.
- The PATH line on Google's [troubleshooting page](https://antigravity.google/docs/cli/troubleshooting) keeps `~` inside quotes, and zsh does not expand it there. The Mac guide gives a line that works, tested on macOS 27.3.

Baseline, 28 days from November 29 to December 26, English pages:

| Page | Clicks | Impressions | Position | Views | Download clicks |
| --- | --- | --- | --- | --- | --- |
| `antigravity-cli-on-windows` | 35 | 5,085 | 6.2 | 130 | 1 |
| `codex-cli-on-windows` | 125 | 21,256 | 6.3 | 240 | 18 |
| `claude-code-history-complete-guide` | 275 | 83,590 | 4.8 | 510 | 9 |
| `how-to-use-antigravity-cli` | 274 | 66,259 | 6.1 | 866 | 43 |
| `antigravity-plans-and-pricing` | 1,481 | 249,352 | 6.3 | 2,976 | 78 |
| `devin-cli-models-usage-limits` | 90 | 6,929 | 6.8 | 218 | 1 |
| `codex-yolo-mode` | 332 | 32,243 | 2.9 | not read | not read |
| `codex-cli-on-linux` | 82 | 18,658 | 6.5 | not read | not read |
| `opencode-on-windows`, not changed | 447 | 40,654 | 5.1 | 1,112 | 62 |

Trend by search group in three windows of 28 days, both languages: impressions / clicks, and average position.

| Searches | October 4 to 31 | November 1 to 28 | November 29 to December 26 |
| --- | --- | --- | --- |
| Install Codex, no system named | 7,180 / 9, 6.0 | 1,481 / 2, 8.8 | 1,593 / 2, 12.9 |
| Codex and Windows | 11,547 / 47, 5.1 | 7,958 / 42, 6.2 | 6,761 / 29, 6.4 |
| Codex and Linux | 18,348 / 56, 4.6 | 11,521 / 38, 6.1 | 7,571 / 28, 7.2 |
| Install Antigravity, no system named | 12,272 / 20, 5.2 | 20,887 / 36, 5.4 | 29,273 / 43, 5.9 |
| Antigravity and Mac | 399 / 1, 5.0 | 441 / 1, 4.8 | 1,021 / 1, 6.3 |
| Antigravity and Windows | 1,405 / 10, 5.0 | 1,991 / 19, 5.2 | 3,062 / 16, 5.4 |
| Antigravity and Linux | 5,977 / 69, 4.4 | 8,457 / 190, 4.8 | 10,230 / 159, 4.9 |
| Antigravity limits | 3,354 / 39, 6.9 | 5,261 / 54, 6.2 | 6,145 / 57, 6.7 |
| Antigravity Starter Quota | 662 / 1, 7.4 | 591 / 3, 7.8 | 378 / 0, 7.5 |
| Archived Claude sessions | 4,939 / 24, 5.6 | 7,052 / 33, 4.6 | 4,381 / 11, 4.9 |
| Codex auto mode | 10,846 / 236, 2.1 | 8,651 / 223, 1.9 | 9,052 / 181, 2.0 |

Every group about installing Codex falls, and so does its position. The new general guide therefore starts from about 1,600 impressions in 28 days, not from the 90-day total. Antigravity grows on every system.

Review from January 27, with 28 full days after the deployment. Compare with the pages that did not change, because Christmas lowers the clicks. Check that the new Codex guide takes the general install queries without taking the Linux and Windows ones.

Still to check:

- Google did not have these pages on December 28. Unknown: `claude-code-en-mac`, `coordinador-agentes-ia` and `tareas-programadas-github-copilot-cli` in Spanish. The owner can request them by hand in Search Console. Crawled but not indexed: `git-worktrees-for-ai-coding-agents`, `git-worktree-vs-branch-parallel-ai-agents` and `antigravity-cli-vs-gemini-cli` in English, and four Spanish guides.
- The December 27 note on conflict and notification claims is still open for `ai-cli-agent-swarm`, `codex-agent-swarm`, `run-multiple-codex-sessions`, `run-multiple-antigravity-cli-sessions` and `git-worktrees-for-ai-coding-agents`.

Validation passed on Windows with Node 22.14.0, commit `1bf4e78`: type check, production build, the nine static check scripts and 45 node tests. A script compared the 34 changed pages of that build with their content files: titles, descriptions, canonical and language links, code blocks, dates, the FAQ in the page and in the structured data, the sitemap and `llms.txt`. The 24 main pages were opened on the Vercel preview at phone and desktop width, with no horizontal overflow, raw code or broken images. Three commands were run on Windows PowerShell 5.1: the PATH repair, `winget show OpenAI.Codex` and the list of Claude Code sessions. That list cut the session ID. The next commit, `bcf9b6f`, fixes it, and it shows every ID at 80 and 120 columns. The same Windows checks passed again on that commit.

Published on December 29 at 01:30, Madrid time. In the browser, the 34 live pages, the sitemap and `llms.txt` match the content files. IndexNow accepted the 308 URLs.

## December 28 review of the December 11 titles, and two corrections

Evidence: Search Console to December 26 and Umami to December 25. The Search Console windows have 15 days each: November 26 to December 10, and December 12 to 26. Fourteen days with matched weekdays give the same result. Christmas falls in the second window, so compare the groups with each other.

| Group | Clicks | Click rate | Average position |
| --- | --- | --- | --- |
| 11 guides changed on December 11 | 1,317 to 826 (-37%) | 0.70% to 0.57% | 6.4 to 5.8 |
| Other guides, without pricing | 4,309 to 2,896 (-33%) | 0.79% to 0.70% | 6.5 to 5.2 |
| Whole site | 9,085 to 5,939 (-35%) | 0.59% to 0.50% | 6.4 to 5.6 |

- Worked: WSL in the titles of the two Windows guides. Their WSL queries went from 7 to 26 clicks, and from 0.27% to 1.04% click rate. `codex-cli-on-windows` went from 52 to 78 clicks.
- Did not work: the `antigravity-cli-on-linux` title, which lost "Install" and "(agy)" on December 11. The page went from 337 to 132 clicks at the same average position (5.0). For queries with Linux and install, the click rate fell from 2.88% to 1.57% although the position improved from 4.1 to 3.5. The title is the most likely cause.
- Downloads: button clicks per 100 views, 14 days before and after December 11, went from 4.1 to 5.3 in the 11 guides and from 2.1 to 2.8 in the others. Part of the rise comes from the header button added that day.
- Not solved: `agy install`, `agy cli install` and `install agy` still show both Antigravity guides and bring almost no clicks (6 before, 4 after).

Changed:

- `antigravity-cli-on-linux`: the search title is now "Install Antigravity CLI (agy) on Linux: Ubuntu, Debian, Fedora", also in `llms.txt`. The page text is the same, so `updatedAt` stays on December 11. The Spanish title already had both words.
- `codex-cli-on-windows` and `codex-cli-en-windows`: new FAQ on installing Codex CLI in WSL. Three mistakes in the WSL section were corrected with OpenAI's [WSL](https://learn.chatgpt.com/docs/windows/wsl) and [sign-in](https://learn.chatgpt.com/docs/auth) pages. It offered WSL 1 as a fallback, but Codex dropped it in 0.115. It asked for Node.js, which the install script does not need. It told readers to paste a code into the terminal, but `codex login --device-auth` asks for the code on the web page.

Check the result from January 27, with 28 full days after the deployment. Compare click rates at similar positions, because Christmas lowers the clicks. Review the rest of the December 11 group from January 12, with December 15 to January 11 against November 16 to December 13.

Still to check:

- A change in `public/llms.txt` makes the IndexNow workflow submit every URL, because `scripts/indexnow-ping.mjs` treats all of `public/` as shared interface. Submitting only the changed pages would be more precise.

Access: `seo-stats/gsc-pull.py` (local, untracked) now reads Search Console with the owner's sign-in. If it answers `invalid_grant`, the owner has to sign in again with `--auth`.

Validation passed: type check, production build, the nine static check scripts and 45 node tests. A separate check of the three changed pages on the production build confirmed the titles, the FAQ in the page and in the structured data, and that the old WSL text is gone. The English Codex page was opened at desktop width and the Spanish one at phone width, with no horizontal overflow.

## December 27 Claude guides: Opus 5.6 and parallel sessions

Two EN/ES pairs were checked against Anthropic's pages on December 27. H1s, slugs, CTAs and the 304 public URLs stay the same.

- [Multiple Claude Code sessions](https://www.codeagentswarm.com/en/guides/run-multiple-claude-code-sessions): rewritten. It compares five methods instead of three, adding [agent view](https://code.claude.com/docs/en/agent-view) and the [desktop app](https://code.claude.com/docs/en/desktop). It also covers [worktrees](https://code.claude.com/docs/en/worktrees), usage limits per plan and the model for each session. The search title says 5 methods in both languages and in `llms.txt`, and the meta description is new. The `compare-*` and `six-terminals` anchors and their Spanish equivalents are gone. Nothing on the site linked to them.
- [Claude plans and pricing](https://www.codeagentswarm.com/en/guides/claude-code-plans-and-pricing): new section on [Opus 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6), a Models column in the plan table, the 5.6 models in the API table, Anthropic's [average cost per developer](https://code.claude.com/docs/en/costs), two FAQs and a new meta description. [Plan prices](https://claude.com/pricing) did not change. The seven-row table shared by the 14 pricing guides keeps its December 21 date, because the other providers were not checked.
- **Remove after January 3, 2027:** the warning about double usage limits in the `opus-5-6` section of the pricing pair. The offer ends that day at 4 p.m. PT.
- Corrected in `how-to-use-multiple-claude-code-terminals`, `run-multiple-claude-chats`, `claude-code-agent-swarm` and their Spanish pairs. They said that Claude resolves overlapping edits on its own, that terminals never send notifications or that closing a tab loses the history. Their `updatedAt` does not move, because the rest of each guide was not reviewed.
- Still to check with each provider's documentation: similar claims about conflicts and notifications in `ai-cli-agent-swarm`, `codex-agent-swarm`, `run-multiple-codex-sessions`, `run-multiple-antigravity-cli-sessions` and `git-worktrees-for-ai-coding-agents`, and guides that name only the 5.5 models: `antigravity-cli-vs-gemini-cli`, `antigravity-plans-and-pricing`, `how-to-use-antigravity-cli`, `kimi-code-vs-claude-code`, `muse-wonder-for-coding`, `grok-build-pricing` and `opencode-plans-and-pricing`.

A second scheduled session ("SEO y guías al día", Tuesdays and Fridays 09:00) checks changed data in every guide and rereads at least 20 pairs in full on each run. It overlaps with the Monday data session.

Validation passed: type check, production build, the nine static check scripts, competitor refresh and 45 node tests. The ten changed pages were opened from the production build at phone and desktop width, with no horizontal overflow or script errors.

## December 21 weekly data refresh

Data and visible review dates refreshed in 21 EN/ES guide pairs; titles, snippets, slugs, anchors, CTAs and shared UI stay unchanged.

- Competitors: refreshed stars, pushes and default-branch commits from GitHub API snapshots, READMEs and vendor sites. T3 Code 99,690 to 106,954 stars, Paradev 17,406 to 17,587, Paseo 28,015 to 28,533; the other six public repositories were checked too. Releases: T3 v0.1.17, Paradev desktop v2.0.21, Paseo v0.22.2, Nimbalyst v0.86.4 and Pane v2.4.290. Licences unchanged. Repository review dates move from December 14 to December 21; older product reviews keep their dates.
- [Antigravity](https://antigravity.google/pricing/): current individual ladder is Free, Pro $19.99 and Ultra from $99.99. Free models are Helium and Hydrogen; paid Pro adds Neon, Carbon and Claude 5.5. Updated the identical shared table in all 14 pricing guides. [OpenCode Go](https://opencode.ai/docs/console/go/) Teams now starts with one member, previously two.
- [Cline](https://cline.bot/): new accounts closed December 16; existing credits and ClinePass work until January 15, 2027 without renewal. [Muse](https://dev.meta.ai/docs/pricing-rate-limits.md): Contributor API variants and token rates were removed December 16; subscriptions retain Contributor mode. [Devin](https://docs.devin.ai/desktop/models): SWE-2 is free without an end date on Pro, Max and Teams in Desktop/CLI; trial plans have separate rates. [Codex](https://learn.chatgpt.com/docs/pricing): current Plus models include GPT-6.3 Astra and GPT-6.2 Sol; Astra replaces 6.2 as the flagship reference in the Sol guide.
- Unchanged prices rechecked today: [Claude plans](https://claude.com/pricing) and [API](https://platform.claude.com/docs/en/about-claude/pricing), [Kimi membership](https://www.kimi.com/en/help/membership/membership-overview), [OpenCode Console](https://opencode.ai/docs/console/models/), [Grok/Cursor](https://grok.com/pricing), [Copilot credits](https://docs.github.com/en/copilot/concepts/billing-and-usage/individuals/billing), Muse Standard/Wonder and GPT-6.1 Sol API rates. Their visible verification dates and guide updatedAt move to December 21. Pi provider/subscription docs were read; no price or dated verification statement changed.
- Unverified, dates retained: Kimi API rates (current pricing page exposes no readable K3 price table), Kimi CLI reference (404), Muse regional monthly prices, Nimbalyst Wiki Teams price (pricing redirects to the open-source page), Codex CLI eligibility on Free/Go, and undocumented Antigravity unlimited command requests. Commands outside the consulted references were not recertified. Cursor/xAI sources now redirect to Grok; a wider naming/title revision is outside this refresh. Antigravity and Devin metaDescriptions still contain superseded facts and need separate editorial authorization.

Data guards enforce identical shared tables and preserve the historical October 31 K2 registration cutoff when review dates change. Both guards reject deliberately corrupted temporary fixtures. Validation passed with Node 22.23.2: TypeScript, normal production build, nine static check scripts, competitor refresh and 27 node tests. The additional split-only HTML check passed in EN/ES with its documented local split build; static checks were rerun on the normal build. Existing image/lint and browser-data warnings remain outside scope. Scope review: 45 files, all allowed, with no rewritten editorial sections.

## December 14 guide and download updates

The site kept its 304 public URLs. Each of the 290 guides now has a link from another guide in the same language. Run `node scripts/check-seo-editorial.mjs` after the production build to verify the rendered links, including the saved bookmarks to the OpenCode cost and shared services sections.

The AI CLI agent swarm guides had different agent counts in the search title, description and `llms.txt`. Both titles now describe the Claude Code and Codex example. The descriptions reflect the 12 supported agents. The guide list in `llms.txt` now includes the 12 missing Spanish scheduling guides. The editorial check compares each guide URL and title against the catalog.

### Guide coverage

| Reader's task | English guide | Scope |
| --- | --- | --- |
| Install OpenCode on Windows | opencode-on-windows | PowerShell, WSL and PATH troubleshooting |
| Install OpenCode on Linux | opencode-on-linux | Ubuntu, Fedora and Arch packages |
| Find or resume a conversation | opencode-conversation-history | List sessions and reopen a specific conversation |
| Delegate a review | opencode-agent-swarm | Configure a reviewer and check its permissions |
| Run two independent sessions | run-multiple-opencode-sessions | Separate Git worktrees and review both branches |
| Compare T3 Code, OpenCode and CodeAgentSwarm | t3-code-vs-codeagentswarm | Review the same two changes in each app |

The Spanish guides cover the same tasks. Check the [OpenCode migration guide](https://opencode.ai/docs/migrate-v1/), [CLI reference](https://opencode.ai/docs/cli/) and [T3 Code provider documentation](https://github.com/pingdotgg/t3code/blob/main/docs/user/providers-opencode.md) when commands or compatibility change. Use `node scripts/competitor-refresh.mjs --check` to flag changes in the public repositories. Verify features and license terms against the project sources separately.

### Check the impact after deployment

Use the first complete UTC day after deployment as day one. Record the deployment time, releases, promotions and changes to download buttons. In Search Console, wait for the corresponding dates to be final. Keep the pre-deployment baseline alongside the adjacent periods, since the earlier one can include deployment day.

| When | Checks |
| --- | --- |
| First week | Inspect the canonical and indexed URL for each language. Check the source on the installer redirect for each button. Check desktop links, the archive and `mobile_email` separately. |
| Two weeks | Compare the same weekdays by country, device and page. Inspect impressions, average position and click-through rate. Separate brand searches from discovery searches. Look for overlap between agent roles, parallel sessions and history. |
| Four weeks | Compare Google guide download clicks, clicks per 100 views and server requests. Check Windows, macOS and Linux separately. Direct Linux downloads in guides became available on November 14. |
| Eight to twelve weeks | Check whether any gains last for two full windows. Where impressions rise at stable positions but click rates fall, test one title per intent. If clicks rise without more installer requests, inspect the platform chooser and package availability. |

Use the existing Umami credentials in the environment. These commands read aggregates and print JSON. Replace the date with the last completed UTC day of the period to compare. Keep the results outside the repository.

```sh
node scripts/seo-downloads.mjs 2026-12-12
node scripts/seo-downloads.mjs 2026-12-12 \
  /en/guides/opencode-on-windows /es/guias/opencode-en-windows \
  /en/guides/opencode-on-linux /es/guias/opencode-en-linux
```

Umami counts views on canonical article paths and direct download clicks with the exact `google.com` referrer. Search Console uses a different time zone and different attribution rules. The guide index header now uses the index event family. Previously, guide totals could also include index header clicks.

The first command also shows site-wide server requests by platform. The daily API reports a rolling 90-day window. Older periods display `null` if coverage is incomplete. A page filter returns only the Umami segment. Server totals include all channels, retries and automated requests. Neither clicks nor requests measure completed installs.

The source on a redirect identifies a button such as `guide_header` or `home_hero`. Use Umami for the guide and position, and Search Console for aggregate queries by landing page. There is no link from an individual search query to an installer request.

## December 9 review, macOS install guides and pricing date

Evidence: the December 9 Search Console export (91 days to December 7), Umami through December 8 and Supabase. Clicks were flat across matched 28-day windows (16,988 against 17,023) while impressions rose 6.7% and CTR fell from 0.66% to 0.62%. The pricing cluster now brings 6,104 of the 14,735 clicks in the top 1,000 queries, up from 1,197 the quarter before (`claude code pricing` moved from position 6.2 to 3.7), and it is the least valuable traffic: `claude-code-plans-and-pricing` recorded 45 direct download clicks from 4,789 pageviews in 28 days. Brand clicks did not grow (1,271 against 1,331). No query in the top 1,000 contains "mac", and macOS has no install guide, while macOS is 21% of installer requests; the Linux install guides published September 29 went from nothing to 602 query clicks in the quarter.

`claude-code-gui`, `codex-cli-on-windows` and `codex-cli-on-linux` lost visits in every search engine together (Codex on Windows, 28 days: Google 295 to 169, Bing 85 to 23, DuckDuckGo 34 to 11, Brave 25 to 6). That pattern points to lower demand, not a Google ranking loss, and their quarter positions are unchanged, so they were not rewritten. Codex YOLO queries improved position and lost clicks (`codex yolo` 3.1 to 1.9, 109 to 41 clicks): not pursued.

Changed:

- New guides, English and Spanish: `claude-code-on-mac` / `claude-code-en-mac` and `codex-cli-on-mac` / `codex-cli-en-mac`, registered in the guide index, the Codex family map and `llms.txt`, with reciprocal links from the Windows and Linux install guides of both agents. Facts come from code.claude.com (setup, troubleshoot-install, authentication), the openai/codex README and learn.chatgpt.com (CLI, auth, config, sandboxing, app), read December 9. Keyword evidence: `install claude code mac` difficulty 2 with a weak results page (a gist, a personal blog, a newsletter); SEO MCP failed for the Codex seeds, so that pair rests on first-party demand only. A separate writing review ran on the four files.
- `claude-code-plans-and-pricing` and `planes-y-precios-de-claude-code`: the plan lineup was checked against claude.com/pricing on December 9 and matches the published table, so only the four visible dates moved from October 31 to December 9, plus `updatedAt`. The page showed an October date while competing results show December in their titles.
- The weekly data session now also refreshes a visible verification date when it re-verifies a fact that did not change. Before, an unchanged price kept its old date indefinitely.

Not stated on purpose: the Codex install script's target folder and a minimum macOS version for Codex, which the first-party pages do not give.

Access: Search Console can now be read without a manual export through `seo-stats/gsc-pull.py` (local, untracked) once the read-only service account is accepted as a property user. Google currently rejects new service accounts in Search Console with "email not found", a known issue since April 2026; retry, or switch to owner OAuth.

Measure from December 23: clicks, impressions and position of the four macOS URLs, and CTR and position of the Claude pricing pair against the 28 days to December 7 (English page: 0.28% CTR, position 6.1 over the quarter).

## November 23 weekly data refresh

Competitors (GitHub API, READMEs and vendor sites, November 23): stars, last commits, releases and agent lists refreshed in the ranking and six comparison pairs, plus `scripts/competitor-facts.json`; visible verification dates moved from October 31 to November 23. Material changes: Paradev relicensed from Elastic 2.0 to MIT on November 4 (licence rows, pros and cons, FAQs rewritten); T3 Code went from about 33,800 to 72,800 stars, its README no longer says "very early" and now lists Kiro, Pi, Muse Code and fx; Paseo supports GitHub Copilot natively; Vibe Kanban shipped v0.1.46 on November 15, its first release since April; opcode had its first code change in almost a year on November 6; Claude Squad committed on November 13 (last release still August 20). The November 16 run left these changes uncommitted in its worktree and never pushed.

Pricing (first-party pages only): new Claude Fable 5.2 API row ($8/$40); GPT-6.2 Astra replaces GPT-6 Astra as OpenAI's top model in the Sol guide; Copilot Free has an unquantified AI credit allowance; Cursor Teams seats are not pooled (Enterprise is), the $0.25 Cursor Token Rate applies only to Teams and Enterprise, legacy list adds Start; OpenCode Go uses one shared allowance, Go Teams needs two members, GLM-5.3-Flash is no longer free; Antigravity removes the free Claude 4.6 and GPT-OSS models on November 30, not November 2; Moonshot's Claude Code example now routes Haiku to `kimi-k3[1m]`; Devin Teams has no per-member allowance; Cline adds ClinePass ($9.99). The shared cross-agent table is unchanged except its date, identical in all 14 files.

Not verified or left as published: x.ai/pricing and x.ai/cli return 403 (Grok facts confirmed through the x.ai news post, docs.x.ai and cursor.com); whether Codex CLI works on ChatGPT Free and Go (OpenAI's page names only the desktop app for those plans, so the table still says "Limited" and Go $8); Claude's 5 hour window "slides forward" (support article says it resets five hours after the first message, the costs page says rolling); Antigravity "unlimited command requests" (no longer on the plans page, not contradicted); Copilot effort levels (docs list five, CLI 1.0.114 accepts seven, guide kept). Muse Wonder Full plan prices still come only from Engadget.

Out of scope, needs a decision: `metaDescription` of the Superset pair still says "source available" and the ranking pair still says "Verified October 31, 2026"; Vibe Kanban and Claude Squad descriptions say "verified October 2026". The Sol guide presents GPT-6.1 Sol as the Codex pick while Codex now recommends GPT-6.2 Sol. Devin SWE-2 is free only through November 30, so the Devin guides go stale on December 1. Kimi Code CLI is at 2.7.2 (guide cites 2.4.1 as of October 30). The weekly-limit guide's "Cursor Agent: Monthly" row describes the app's quota window, while current Cursor plans are weekly.

## November 15 release 2.5.0 content published ahead of the app

Arturo asked to publish the 2.5.0 content before the app release, expected within a day, so the new pages start being crawled. Until 2.5.0 is downloadable the site describes Cline, GitHub Copilot CLI, Scheduled Conversations, Visual Replies and the phone app while the installer is still 2.4.3. If the release slips, revert the three merges or hold the homepage sections.

Merged PRs 30, 32 and 33 onto the November 15 master: 62 new guide pages in English and Spanish (13 Cline and Copilot CLI pairs, 13 scheduling pairs, 5 phone, screenshot and subagent pairs), the homepage sections for Scheduled Conversations, Visual Replies and the phone app, twelve agents across cards, comparison tables and `llms.txt`. The build now prerenders 345 pages.

Conflicts were limited to the guide family map, the homepage section list, `llms.txt` and an expected count; both sides were kept. `check-seo-editorial.mjs` now expects 54 editorial next steps: it had not been updated when the GPT-6.1 Sol and Muse Wonder guides were published on November 14.

Checked before publishing: type check, production build, the nine `scripts/check-*.mjs`, 27 node tests, `check-guide-downloads.cjs`, and the homepage in both languages on desktop and phone widths with no overflow or script errors. Spot-checked on November 15 against first-party pages: GitHub Copilot individual plans and AI credits (Pro $10 with 1,500, Pro+ $39 with 7,000, Max $100 with 20,000, $0.01 per extra credit) and the Cline CLI install command, Node.js requirement and `cline auth`. Every other third-party fact in these guides keeps its October verification date and is covered by the weekly data refresh.

A weekly scheduled session ("SEO landing: datos al día", Mondays 09:00) now refreshes competitor facts, agent pricing and verification dates and may push those data updates to master. Its scope excludes new guides, titles, slugs and design.

## November 15 internal links to the high-intent guides

Decision from the November 14 per-guide figures: `claude-code-gui` (11.3% download clicks per pageview), `codex-gui` (10.5%) and `claude-code-dashboard` (6.7%) convert five to ten times better than the guides that hold the traffic, yet they received 353, 191 and 331 pageviews in 30 days and few internal links. No new page was created; the existing pages already own these intents.

Ten source guides gained one sentence with a contextual link at the end of the section that already discusses the same need, in English and Spanish (24 links, 20 files). Titles, descriptions, slugs, anchors, `updatedAt` and every existing sentence are unchanged.

| Target | English guides linking to it, before | After | New sources |
| --- | ---: | ---: | --- |
| `claude-code-gui` | 3 | 6 | Claude pricing, Claude on Linux, Claude on Windows |
| `claude-code-dashboard` | 4 | 9 | Claude pricing, Claude on Linux, multiple chats, multiple accounts, multiple sessions |
| `codex-gui` | 5 | 9 | Codex on Windows, Codex on Linux, Codex pricing, GPT-6.1 Sol |

The nine existing sources held about 10,600 of the 43,237 guide pageviews in the last 30 days; the GPT-6.1 Sol guide is new. Each anchor names the target intent ("Claude Code GUI guide", "Claude Code dashboard guide", "Codex GUI guide") and each sentence says why the reader would go there.

Not done on purpose: no link from `codex-yolo-mode` or the history guides, which already link to these targets; no GUI page for OpenCode, Antigravity or Kimi, which needs keyword evidence first; no change to the Windows guides as targets, since their readers arrive from Windows queries and not from other guides.

Measure 28 complete days after deployment against the 28 before, per target and locale: Search Console position and clicks, Umami pageviews, and guide download clicks. Internal links move rankings slowly and the lift is not guaranteed; the direct effect to expect first is more pageviews on the three targets from readers who follow the link.

Open finding, not addressed here: `node scripts/competitor-refresh.mjs --check` now fails on star drift for one competitor (33,790 recorded on October 31, 60,658 on November 15). The comparison guides and `scripts/competitor-facts.json` need a refresh pass.

## November 14 measurement and Linux download fix

Umami, 30 days to November 14: 48,228 pageviews and 39,189 visitors, up 25% on the previous 30 days. Guide articles hold 43,237 pageviews (89.6%). The backend counted 2,476 installer requests in the same period.

Installer requests per visitor, by system (backend requests over Umami visitors, so directional: requests include retries and bots):

| System | Visitors | Share | Installer requests | Requests per visitor |
| --- | ---: | ---: | ---: | ---: |
| Windows | 18,015 | 46.0% | 1,459 | 8.1% |
| macOS | 8,388 | 21.4% | 667 | 8.0% |
| Linux | 7,109 | 18.1% | 350 | 4.9% |
| Android and iOS | 5,600 | 14.3% | 18, by email | 0.3% |

Linux was the gap. Downloads have been public since 2.4.1, but `detectDownloadTarget` returned no target for Linux, so every guide CTA sent Linux readers to the home download section instead of serving the installer, and "Other platforms" listed only macOS and Windows. Two thirds of the readers of the Linux setup guides use Linux (598 of 895 visitors on `opencode-on-linux`). No Umami event recorded a Linux download anywhere, so the per-guide rates of the Linux guides (0.0% to 0.6%) were a measurement gap, not a real rate.

Changed on `feat/linux-guide-downloads`:

- Guide, guide-index, home feature-video and demo CTAs detect Linux and serve the installer directly: `.deb` by default (chosen twice as often as AppImage on x64), AppImage when the browser names an RPM distribution, ARM64 when the browser reports it. "Other platforms" lists the visitor's own system first.
- New events `download_app_{home,guide,guides_index,demo}_linux_{x64,arm64}_{deb,appimage}`. The home Linux cards now send the home event too. The daily report already accepted these names.
- `scripts/check-guide-downloads.cjs` covers Linux x64 and ARM64, and no longer expects the Pi and Devin beta wording retired with 2.4.0.

Measure 14 complete days after deployment against the 14 days before: backend Linux installer requests per Linux visitor, target 6.5% or more. Do not compare Linux guide click rates across the deployment date; the event did not exist before.

Other findings from the same pull, not acted on:

- Intent decides conversion. Guide download clicks per pageview: `claude-code-gui` 11.3%, `codex-gui` 10.5%, `claude-code-on-windows` 9.2%, `claude-code-dashboard` 6.7%, against `claude-code-plans-and-pricing` 0.95% on 5,448 pageviews and `codex-yolo-mode` 0.28%. The high-intent pages hold under 1,600 pageviews together.
- Phones: 5,105 views of the email offer produced 42 submissions (0.8%) and 18 installer requests.
- Search Console has no export after October 1. The pricing snippet comparison and the October 31 pass still need a date-filtered export.

## October 31 freshness pass

Four parallel workers re-verified volatile facts against first-party sources fetched on October 31, 2026, then one integrated build was published. Slugs, alternates, section anchors and canonical URLs are unchanged; `updatedAt` moved only on materially changed guides, so sitemap `lastmod` marks exactly those pages.

- Pricing (14 guides + weekly-limit pair): Claude Max $100 (5x) and Ultra $200 (10x, no 5-hour limit for verified accounts) replace Max 5x/20x; ChatGPT Pro $100/$200/$500 with GPT-6.1 Sol/Terra and GPT-6 Luna; Kimi Plus/Pro (5-hour window, no weekly quota; Go has no coding quota); The X Subscription (Plus $8, Premium $30, Super $100, Ultra $200) for Grok and Cursor; Google AI Plus/Pro/Ultra for Antigravity; OpenCode Go plans. The shared cross-agent table is identical in all 14 files.
- Agent guides: Codex removed `--full-auto` (now `--approve-for-me`, `--yolo` still accepted in 0.159.0); OpenCode ships `--auto`; Claude auto mode is the default start mode; Kimi default model K2.8 Preview, `--yolo` vs `--auto`, endpoint api.kimi.ai/coding; Grok 4.7 and real permission modes; Antigravity free-tier Claude 4.6/GPT-OSS removal on 2026-11-02; Gemini CLI stopped serving personal accounts on 2026-06-18 but is not shut down; Pi 1.4.0; Devin SWE-2 free until 2026-11-30.
- Comparisons: Superset is now Paradev; Paseo moved to Apache 2.0 and supports more agents; Conductor shipped iOS; Vibe Kanban is sunsetting; stars refreshed. `competitor-refresh --check` now fails only on >10% star drift, a stalled repo or API errors.
- Technical: home `SoftwareApplication.operatingSystem` includes Linux; `llms.txt` titles resynced from metaTitles (51) and 16 missing guides added (Linux ES guides, coordinator, auto Kanban, weekly limit); guide tables no longer split words letter by letter on mobile.

Unverified and left as published: Grok Build "free to try" (x.ai/cli returns 403), per-tier ChatGPT Pro multipliers, whether Google AI Plus $4.99 is promotional, Kimi USD plans (only CNY published). Possible app follow-ups: Codex skills export path (~/.codex/skills is deprecated, still read), Kimi/Cursor quota labels (new plans have no weekly Kimi quota and a weekly Cursor pool), Muse driver never passes `--contributor-mode off`.

Measure 28 complete days after deployment against the 28 days before, per page and locale, before judging this pass.

## September 25 measurement

The [September 25 review](../diagnostics/seo-review-2026-09-25.md) uses the new Search Console export through September 22 and live Umami data through September 24.

- Google clicks increased from 8,422 to 12,725 across matched 28-day windows (+51.1%). Impressions increased 90.3%, while CTR fell from 0.972% to 0.772%.
- Across August 26–September 8 and September 9–22, direct guide download clicks increased from 115 to 260. Actual article pageviews increased from 13,775 to 15,144; click rate increased from 0.835% to 1.717%. These are download clicks, not installations or unique new users.
- The product block supplied 209 of 260 recent guide clicks. Keep it and review the complete September 13–26 window when available; September 5 and 12 changes prevent isolating the August 31 release.
- The inline CTA remains below target: 32/15,144 = 0.211%. The August 24–30 baseline was 6,581 actual pageviews, not 6,034: total baseline 71/6,581 = 1.079%, inline 18/6,581 = 0.274%, corrected +20% inline target 0.328%.
- Prioritize existing GUI, dashboard, Windows and parallel-session pages. Codex YOLO recorded 1 direct download click from 1,466 recent pageviews; Codex GUI recorded 12 from 154, with 12 observed sessions with a click.
- The exact before/after pricing CTR review still needs date-filtered page/query exports. The new Pages and Queries files contain only 92-day aggregates, not the required comparison.

The entries below preserve historical baselines and implementation context. Use the September 25 review for current conversion conclusions and priorities.

## September 25 implementation

Prepared on `seo/conversion-september-25`: bilingual corrections to Codex YOLO, GUI and history; contextual links from Claude history to dashboard/parallel sessions; an explicit product name on the inline download button. Existing slugs, alternates, anchors, platform destinations and event attribution are preserved. Product blocks and pricing snippets stay unchanged. See the review for the intent map and post-deployment measurement protocol.

## Historical baseline through September 8

Organic acquisition is growing quickly. The main constraint has moved from discovery to conversion, measurement and link quality.

| Signal | Current baseline |
| --- | ---: |
| Search Console clicks, 92 days | 9,098 |
| Search Console impressions, 92 days | 1,068,829 |
| CTR, 92 days | 0.85% |
| Average position, 92 days | 7.14 |
| Latest 30-day clicks vs previous 30 days | +173% |
| Latest 30-day impressions vs previous 30 days | +53% |
| Clean Umami pageviews, 90 days | 36,864 |
| Clean Umami visitors, 90 days | 29,308 |
| Visitors acquired by organic search | 22,226, or 75.84% |
| Guide share of clean pageviews | 30,552, or 82.92% |
| Home visitor to download click | 21.86% |
| Guide pageview to direct download click | 0.635% |
| Guide pageview to direct download click, Aug 24-30 | 71 / 6,034, or 1.177% |
| Sitemap URLs returning 200 in the production build | 182 / 182 |
| Guide First Load JS | 185 kB, down from about 746 kB |
| Static pages generated | 221, down from 382 |
| Domain Rating in SEO MCP | 5 |
| Referring domains in SEO MCP | 367 |
| Follow referring domains in SEO MCP | 17 |

The SEO MCP follow fields are percentages, not counts. The previous status incorrectly reported `4` dofollow referring domains. At 9%, the rounded estimate is about 43 follow referring domains, but only the percentage should be treated as measured.

The detailed evidence and decisions live in [the August 23 growth and conversion audit](../diagnostics/seo-growth-conversion-authority-2026-08-23.md). The earlier Search Console baseline remains in [the August Search Console review](../diagnostics/search-console-seo-2026-08.md).

## Completed in this worktree

- Repaired both Beta CTAs. They now reach the real download section instead of targeting a form that is not rendered.
- Moved the primary Beta CTA above the product image so it appears in the first desktop and mobile viewport.
- Stopped the Linux waitlist from showing and recording success after an HTTP or network failure.
- Corrected stale Beta claims in English and Spanish about required subscriptions, supported platforms and founder pricing.
- Removed the full 166-guide registry from the client bundle while preserving the same on-topic related-guide selection.
- Added self-canonical, localized, `noindex,follow` metadata to the survey pages.
- Added the six indexable legal pages to the sitemap.
- Updated the public GitHub repository descriptions, homepages and topics to use the same category language.
- Corrected stale Gemini wording in two open awesome-list PR descriptions without sending follow-up comments.
- Replaced stale outreach drafts with a reviewed, factual and manual-only outreach plan.
- Added privacy-safe real-user Core Web Vitals to the existing Umami tracker.
- Converted the seven largest and most reused guide screenshots to responsive Next.js image output.
- Removed 166 duplicate guide prerenders while preserving permanent wrong-language redirects.
- Added localized About pages, creator and organization structured data, footer links and sitemap entries.
- Corrected Mobile Connect access facts across sixteen English and Spanish comparison pages.
- Refreshed pricing and access facts across twenty-four English and Spanish guides using current xAI, Anthropic, Moonshot, Google, OpenAI and Cursor sources.
- Prepared five page-specific editorial pitches for explicit approval. Nothing has been sent.
- Confirmed that the separate aggregate installation funnel already measures download requests, fresh launches, first terminals and seven-day returns.
- Revalidated volatile pricing, plan, model and token facts in the English and Spanish Cursor, Kimi, OpenCode, Grok, Claude and Codex guides against first-party sources.
- Corrected the Grok Build `llms.txt` claim: it is available on every xAI plan, including Free; SuperGrok tiers raise limits.
- Refreshed public repository metrics and current product scope across the English and Spanish comparison guides, including major Conductor, Superset and T3 changes.
- Added `node scripts/competitor-refresh.mjs --check` plus a regression check for verification dates on volatile pricing and comparison content.
- Reused every guide's existing intent-specific `ctaText` once, in the inline download CTA, without changing event names, positions, URLs or snippets.
- Refreshed GitHub activity and star counts on August 31 across four bilingual comparisons and the bilingual category ranking. Product facts remain dated August 25 where they were not rechecked.
- Added responsive image output for the remaining reused `resume-conversation.png` screenshot.
- Replaced the obsolete 5.67 MB homepage showcase clip with the existing current 82 KB clip.
- Made below-fold instructional videos user-initiated with metadata-only preload; the early intent-matched product block is unchanged.
- Confirmed from current [Vercel Bot Management documentation](https://vercel.com/docs/bot-management) that Bot Protection and Attack Challenge Mode exclude verified bots. Recent Search Console crawling shows Google can reach the site, so no firewall weakening was justified. The current dashboard session cannot access the production project, so project traffic logs were not inspected.

## September 1 pricing and query-match pass

Arturo asked to push the pricing cluster now instead of waiting for the September 9 snippet review, so the snippet-stability guardrail was lifted for these pages only. Evidence from the September 1 Search Console export (92 days to August 29): every pricing query sat in positions 8 to 9 with CTR near 0.1% (`claude code pricing` 9,146 impressions, 13 clicks; `claude pricing` 7,628 / 8; `claude plans` 4,828 / 3; `kimi coding plan` 4,561 / 9), and the seven English pricing guides together held about 330,000 impressions for about 1,350 clicks. The AI Overview already answers the official price table, so the pages now lead with what it does not: which tier survives several sessions running together, and one cross-agent comparison table shared by all seven pricing guides, which also turns the cluster into a linked hub.

Changed, English and Spanish, 22 files, all `updatedAt: 2026-09-01`:

- Seven pricing guides: keyword-first `metaTitle` under 62 characters, `metaDescription` with prices first and the parallel-agent hook second, a new sessions table framed as a rule of thumb, the shared cross-agent table with links to the other six pricing guides, and FAQ entries that match the exact queries (`claude subscription`, `claude plans`, `codex plans`, `kimi coding plan`, `kimi token plan`, `kimi subscription`, `kimi moderato limits`, `antigravity plans`). No figure was added that the guides did not already carry; all facts keep the August 25, 2026 verification date.
- Antigravity how-to and YOLO guides, OpenCode YOLO and history guides: an H3 plus first-sentence answer and FAQ entries matching `agy install`, `agy --dangerously-skip-permissions`, `opencode bypass permissions` and `opencode resume session`, which already ranked in positions 3 to 6 without containing the words.
- `public/llms.txt` titles resynced for the 18 guides whose `metaTitle` changed. That file is maintained by hand and had drifted before this pass.

Authority actions the same day: the four listicle pitches were sent (see `listicle-outreach.md`) and reminders were posted on awesome-ai-devtools PR 759 and awesome-agent-orchestrators PR 142.

Measure from September 15 onward: pricing cluster CTR and position per page and per query against the figures above; `agy` and `opencode` query CTR; whether the cross links move the weakest pricing pages (Grok, position 9.8; Cursor, position 6.3 with 954 impressions).

## September 8 review and query-match pass

Evidence from the September 5 Search Console export (92 days to September 3) and Umami. Clicks per day flattened for the first time since May: 410 in the week of August 20 to 26, 385 the following week, while impressions per day kept climbing from 45,558 to 47,258 and reached 62,851 to 66,048 on September 2 and 3. Blended CTR fell from 0.90% to 0.78%. The new visibility arrives on data queries, mostly pricing, that the AI Overview answers without a click. Average position improved to 5.8, so this is not a ranking loss. The pricing pass from September 1 cannot show in this export; judge it from September 15 as planned.

Other findings: `claude-code-history-complete-guide` remains the largest single loss (339,502 impressions, 1,741 clicks, 0.51% CTR, position 5.55). Codex queries bring 1,523 clicks against 951 for Claude with half the impressions; `codex auto mode` is the first non-brand query with 271 clicks in position 3.7. The United States holds 27% of impressions with 0.46% CTR in position 8.1, while Germany, Spain, the United Kingdom and France convert about three times better in positions 5.5 to 6.3. SEO MCP now reports Domain Rating 5, 782 backlinks, 367 referring domains and 17 follow referring domains, counted this time rather than estimated from a percentage. The three awesome-list pull requests (759, 142, 2250) stay open without review and the four September 1 pitches have no reply. One follow-up between September 11 and 15 remains the limit.

Changed, without touching any metaTitle or metaDescription, so the September 9 snippet guardrail holds:

- `kimi-code-on-windows` and `kimi-code-en-windows`: the literal query `irm https://code.kimi.com/kimi-code/install.ps1` had 3,137 impressions in position 8 and one click. Both guides already contained the command inside longer blocks; they now carry an H3, a one-line code block and an FAQ entry whose question is the command itself, mirroring what was done for `agy install`.
- `modo-yolo-claude-code-explicado`: the one-word query `modoyolo` had 2,338 impressions in position 8.7 and one click, and no page contained the token. Added an FAQ entry that defines it and points to the safe alternatives.
- `updatedAt` set to 2026-09-08 on the three files so the sitemap `lastmod` reflects the change.

Not changed on purpose: `claude-code-yolo-mode-explained` (56,669 impressions, 0.40% CTR, position 8.2) and the history guides are high-impression non-pricing snippets and stay frozen until the September 9 review. `t3code` and `t3 code` (5,135 impressions, 0.1% CTR) are a competitor brand and are not pursued. The competitor star counts drift under 5% since August 31 and were not refreshed.

## Priorities recorded September 8 (historical)

1. Measure the inline guide CTA after 14 complete post-deployment days. Its Aug 24-30 baseline is 18 / 6,034 pageviews, or 0.298%; the initial success threshold is at least 0.358% without reducing total guide conversion below 1.177%.
2. Review the aggregate installation funnel after cohorts mature. Do not invent person-level acquisition attribution without a separate privacy decision.
3. Keep the high-impression non-pricing snippets stable until the full September 9 Search Console review. The pricing cluster was already rewritten on September 1; judge it from September 15. On September 9, start with `claude-code-yolo-mode-explained` (`claude yolo mode` 7,880 impressions, 0.29% CTR, position 4.1) and the `kimi` non-pricing pages (34,650 impressions, 0.6% CTR).
4. Export Search Console query-by-page data before consolidating similar guides.
5. The four editorial pitches and the two GitHub reminders went out on September 1. Record accepted links and their attributes; one follow-up between September 11 and 15 at most. Keep Zevyn and the AI-assisted DEV draft on hold.
6. Inspect production Vercel firewall logs with the owning account only if verified-bot crawling or indexing declines. Do not add a broad bypass based on generic curl challenges.
7. Revisit the remaining homepage video and lower-frequency screenshots only if real-user performance data shows they are still a bottleneck.
8. Design a localized lead capture for Spanish traffic, which currently converts better in guides but records no email leads.

## Guardrails

- Do not change a ranking URL, canonical or hreflang target without page-level Search Console evidence and a redirect plan.
- Do not bulk-rewrite titles because of character count alone.
- Do not publish another broad guide cluster while existing pages already cover the intent.
- Do not count an email event, download click or contact click as a lead unless delivery or activation is confirmed.
- Do not buy directory bundles or links. Revalidate each paid placement immediately before purchase.

## Next update

Review the complete September 13–26 conversion window when all days are available. Complete the pricing/snippet comparison with date-filtered page and query data; the September 25 aggregate export cannot isolate those changes.
