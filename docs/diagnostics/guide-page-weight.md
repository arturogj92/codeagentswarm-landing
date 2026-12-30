---
title: Guide visitors downloaded the marketing site before following a link
summary: How to keep the translated URL, mobile download and demos functional while shipping fewer bytes.
kind: diagnostic
area: telemetry
status: current
updated: 2026-12-30
symptoms: ["guide HTML contains the marketing catalog", "switching languages redirects through a mixed slug", "navigation fetches extra pages", "video starts on mobile"]
files: ["app/[locale]/layout.tsx", "i18n/PageMessages.tsx", "components/guides/GuidesHeader.tsx", "components/guides/GuideProductBlock.tsx", "scripts/check-guide-downloads.cjs", "scripts/check-seo-editorial.mjs"]
related: ["search-intent-2026-12.md"]
---

## Symptom

Each static article included the locale’s entire marketing catalog. On a cold Chromium visit at 390 × 844 to the Codex history guide, the client also requested three additional page payloads before any interaction. The local responses for the homepage, directory and author page totalled 39,917 encoded bytes even after reducing the catalog. A history preview started fetching its movie while the reader was still near the intro.

## Cause and change

The outer locale provider now carries shared navigation. The two guide layouts supply just the labels their clients and embedded release demos need. The homepage, beta and survey continue to use their full localized catalog. Each layout sets its own request locale, so building a segment independently still yields static pages. Pages own their main landmark. The parent wrapper previously produced a second main on the homepage, about, beta and legal pages.

A link to the alternate language needs both the translated directory and the translated slug. The prior switcher asked for the original path with a different locale, reaching a redirect designed for stale links. A direct next-intl link preserves locale preference on a client navigation and works in plain HTML. A native mobile menu removes the need to ship the motion library with every article. The breadcrumbs, logo and byline retain crawlable links with prefetch disabled. The same Chromium visit now requests only the guide’s page.

Feature clips have native controls, a local poster, and no video preload. Automatic playback only starts on first visibility on a wider screen, with motion permitted and Save-Data off. Large screenshots mount only when opened. These media changes leave the choice of installer and download attribution intact.

## Measure

Compared local production builds using the swarm homepage, Node 22.14.0 on Windows, before and after the navigation change alone. Baseline commit `6ada061`. For each of 294 guide pages, compress each file separately with Node zlib gzip level 6 and average across pages. For JS sum each unique external script file in that HTML once, including legacy scripts. Shared browser caches, actual transfer sizes and field vitals will differ.

| Mean compressed bytes per article | Before | After | Saved |
| --- | ---: | ---: | ---: |
| HTML | 31,654 | 19,098 | 39.7% |
| RSC | 21,741 | 9,372 | 56.9% |
| Referenced JavaScript | 234,561 | 197,377 | 15.9% |

RSC measures the separate route response. Do not add it to HTML. These weights alone cannot establish changes in LCP or rankings. Compare the existing web vitals by device and guide path after deployment.

## Repeat the checks

Build, then run `node scripts/check-seo-editorial.mjs`. Verify that both non-guide variants of the homepage keep their translations with the opt-in split check. On a loopback production server run `node scripts/check-guide-downloads.cjs` with `GUIDE_TEST_URL`, `PLAYWRIGHT_MODULE` and `GUIDE_EVIDENCE_DIR` set to local paths as appropriate. The test intercepts the installer, mail and analytics requests. Eight installer choices, EN/ES contact links and the translated trip out and back are covered. A closed native details element can still report geometry for its children in Chromium. The mobile check now hit-tests the actual email field.

Also verified both language directions at 320, 375, 390 and 1440 pixels in headless Chromium and WebKit, including JavaScript disabled on the two narrowest screens. Four types of clip were checked with playback intercepted on mobile and desktop, including reduced motion and a simulated Save-Data preference. Local posters decoded and all four video URLs answered a HEAD request. Media playback on physical devices was not tested.
