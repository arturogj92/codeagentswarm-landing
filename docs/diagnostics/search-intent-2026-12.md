---
title: Guide traffic, task completion and download clicks in December 2026
summary: Why search traffic and download clicks moved in opposite directions and how to verify the two bilingual examples.
kind: diagnostic
area: telemetry
status: current
updated: 2026-12-29
symptoms: ["Google referrals to guides fell in December", "Cursor CLI install impressions without clicks", "Codex guides give the same answer", "Google Search AI is missing from the report"]
files: ["content/guides/directory.ts", "components/guides/ShippingLab.tsx", "components/guides/quota-share.ts", "components/guides/QuotaCalculator.tsx", "scripts/ai-traffic-report.mjs", "scripts/check-seo-editorial.mjs", "scripts/indexnow-ping.mjs"]
related: ["seo-review-2026-09-25.md"]
---

## What changed in search

Google rolled out its [December core update](https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X) on December 2–18, including relevance for longer questions and personalized results where enabled. A [global spam update](https://status.search.google.com/incidents/heo3hA3QQ3rnMjqxFW5z) overlapped on December 8–9. Google [preannounced January’s update](https://status.search.google.com/incidents/fU879N8NogSGvAqh2dqp) on December 16, mentioning freshness and complex queries. Its effect cannot be measured in December.

Search Console’s last project export ends December 26. The whole site fell from 9,085 clicks on November 26–December 10 to 5,939 on December 12–26, while average position improved from 6.4 to 5.6. A separate Umami check found that Google, DuckDuckGo and Bing all sent fewer visits in the Christmas week than in the week before December 2. A new guide header button on December 11 also changed the opportunity to click. The evidence cannot distinguish an update effect from holidays, demand, query mix and interface changes. There was no live Search Console login on this host.

## Which pages help a visitor take action?

These are complete 28-day UTC windows in Umami, with the exact referrer `google.com`. Each cell gives guide download clicks divided by canonical guide pageviews, in both languages. These are pre-publication observations. One visitor can generate several views and clicks.

| Pages | Nov 3–30 | Dec 1–28 | Dec clicks per 100 views |
| --- | ---: | ---: | ---: |
| Claude Code GUI, Codex GUI and Claude Code dashboard | 38 / 348 | 37 / 217 | 17.05 |
| Claude Code pricing | 40 / 4,684 | 35 / 3,193 | 1.10 |
| Eight tool comparisons | 14 / 976 | 15 / 637 | 2.35 |
| All 68 edited pages | 181 / 8,216 | 158 / 6,236 | 2.53 |
| All guides | 527 / 25,454 | 559 / 19,215 | 2.91 |

The first two groups brought similar numbers of clicks at very different volumes. A visitor comparing subscriptions can now estimate a daily share. A visitor looking for a GUI can follow a concrete review, then try it in the app. Neither the difference between topics nor an individual click proves an installation.

Reproduce the first row with the existing read-only report. Use the same command with the two pricing paths for the second row. The full catalog report also shows all-channel installer requests separately.

```sh
node scripts/seo-downloads.mjs 2026-12-28 \
  /en/guides/claude-code-gui /es/guias/interfaz-grafica-claude-code \
  /en/guides/codex-gui /es/guias/interfaz-grafica-codex \
  /en/guides/claude-code-dashboard /es/guias/panel-de-control-claude-code
node scripts/seo-downloads.mjs 2026-12-28 \
  /en/guides/claude-code-plans-and-pricing /es/guias/planes-y-precios-de-claude-code
```

[Google’s UK parameter](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic) identified 151 sessions on the site in December 1–28. Eight included a subsequent download click. This partial signal can overlap referrer counts. See [acquisition semantics](../seo/ai-visibility.md#acquisition-semantics).

## Why reuse existing URLs?

- [Yardsort](https://www.yardsort.sh/tutorials/claude-code-codex-parallel-worktrees/) already shows parallel worktrees. The example in `ai-cli-agent-swarm#shipping-lab` separates ownership of a shipping fee and its tests. The test branch alone must fail at 5,000 cents. Both changes together must pass three assertions. Readers can compare the states in the initial HTML and repeat the exercise in a temporary repository.
- [Paradev](https://paradev.com/compare/monitor-coding-agents-from-iphone) also offers phone access. The comparison guide now asks the reader to try a common task, inspect an approval and review a combined change. Product availability follows the [App Store listing](https://apps.apple.com/es/app/codeagentswarm/id6801180696), Android beta and web client. Avoid a claim that mobile access is exclusive.
- The two Codex pages used to repeat the same three tools. One now walks through [subagent delegation](https://learn.chatgpt.com/docs/agent-configuration/subagents) and integration. The other answers how to open, identify and resume parallel sessions. Codex CLI 0.177.4 help confirmed `--worktree`, `-C`, `agents`, `fork` and `resume --all`. Check [terminal alerts](https://learn.chatgpt.com/docs/config-file/config-advanced) before blaming tmux.
- [Agent View](https://antigravity.google/docs/cli/agent-view/) needs Antigravity CLI 1.6.0 or later. Windows 1.5.29 help has the conversation flags but lacks that command. Its absence is version-specific. The current [notification setting](https://antigravity.google/docs/cli/reference/) is off by default.
- [Cursor became Grok Build](https://grok.com/news/cursor-is-now-grok-build). A new [unified installation](https://docs.grok.com/build/overview#install) can expose a compatibility name. Check the resolved command and its help. Desktop 2.6.0 still starts `cursor-agent acp` for Cursor Chat. Keep this distinction until the desktop integration changes. The installers were inspected without running them.

This follows [Google’s guidance for AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) by adding work a reader can check. The directory filter runs in the browser without query URLs. The initial HTML keeps every guide link, both exercise shortcuts and native topic navigation.

## Product checks worth repeating

- In desktop tag `v2.6.0`, compare `src/application/services/daily-budget-service.js`, method `_todayAllowance`. Use the first reading of the day and subtract the reserve before dividing by fractional days. Cap the result at the available balance, then round to a tenth. Every combination of remaining 0–100, time 0.1–7 days and six reserves agreed with the 42,420 desktop outputs. The displayed share precedes the enforcement minimum, extensions, account restrictions and other provider windows.
- The desktop renderer calls the quota section **Settings → Usage**. The Claude-only rule editor lives under **Settings → Permissions**. In the 2.6.0 preset preview, “Block selected Git commands” includes branch listing. [Claude rules](https://code.claude.com/docs/en/permissions) and [Codex options](https://learn.chatgpt.com/docs/cli/reference) behave differently. Terminal Turbo can skip approvals and, in Codex, sandboxing. Keep it separate from automated review.
- Keep the 147 guide cards per language small. Local builds before and after the directory changes measured about 86 to 50 kB in English and 89 to 51 kB in Spanish for gzip level 6 HTML. No field speed measurement follows from byte counts. All 1,058 image occurrences on the 294 rendered guides have dimensions. The prior rendering had 178 unsized occurrences across 102 URLs.
- The guide list in `public/llms.txt` mirrors editorial updates. Changing it alone used to notify IndexNow of every URL. A guide edit now selects its own URL and locale directory. A directory-only edit selects the two indexes. Shared components still notify all affected pages. Production deployment remains the trigger.

## Validation and follow-up

With Node 22.14.0 on Windows, build the website, run `node scripts/check-seo-editorial.mjs`, `node --test content/guides/parallel-lab.test.mjs components/guides/quota-share.test.mjs` and `node public/examples/worktree-isolation.mjs`. The catalog check covers sitemap membership, reciprocal languages, internal references, copyable examples, image sizes, FAQ data and the two example states. Check mobile interactions in both languages with and without JavaScript.

After publication, record the deployment date and allow a full week for the first index check. Inspect the worktree pages and Spanish coordinator URL in Search Console. Follow [Google’s comparison procedure](https://developers.google.com/search/docs/appearance/core-updates). After 28 complete days compare the same queries, countries, devices, languages and paths with the preceding period and pages with unchanged editorial copy. Watch whether two pages trade the same clicks. Keep January rollout dates, site changes and holidays in the comparison.
