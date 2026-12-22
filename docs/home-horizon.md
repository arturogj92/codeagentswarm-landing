# Swarm home and Core · Horizon

## Preview and rollback

Both locales share a build-time switch. Leave `NEXT_PUBLIC_HOME_HERO` unset or set it to `classic` for the established home. Set it to `swarm` for the new home. Rebuild when changing the value. The switch leaves guides, pricing and the download service in place.

Only `split` enables an experiment. It makes the two localized home pages dynamic for the duration of the test. Each home request gets one randomly selected server-rendered version with equal probability. Neither campaign URLs nor language alternates change. Check the deployment cache headers and that repeated requests produce both versions. All other values use static rendering. Users returning to the home page can see both versions. The report attributes conversions to the first observed version, flags crossovers and never counts a session twice.

Keep the four 1080p H.264/AAC files outside Git. Only enable the new home on a public host once all four objects are available in the existing `landing-assets/videos` bucket. Names match `core-horizon-{es,en}-{horizontal,vertical}-v1.mp4`. Check content type, partial requests, 33.3 s duration and playback with the appropriate captions in each locale. Keep the 4K masters for future encodes.

## Two films, one button

The home test ended on 2026-12-20: production runs `NEXT_PUBLIC_HOME_HERO=swarm`. A second test compares the film behind "See it in action". `NEXT_PUBLIC_HOME_FILM` is `core` by default, `panel` for the hexagon wall film, or `split` to give each desktop page load one of the two with equal probability.

- The page stays static. An inline script picks the film while the HTML is parsed, before the thumbnail paints (`lib/homeFilm.ts`). Nothing is stored, so a returning visitor can see both. The report keeps the first one.
- Each film brings its own thumbnail, video and captions. The thumbnail is part of the test: most visitors only ever see that.
- Phones and tablets always get Core, because the panel film has no vertical cut. They send no exposure and are not compared.
- Upload `panel-{es,en}-horizontal-v1.mp4` to `landing-assets/videos` before turning it on. H.264 High, level 4.1 at most, 1080p at 30 fps.
- `home_film_v1_core` or `home_film_v1_panel` counts the exposure. Every `horizon_*` event carries `film`.
- Read it with `npm run report:horizon -- <first-complete-day> <last-complete-day> --film`. Compare first how many visitors play the film, then how many finish it. About 7% played it in December, so expect weeks, not days. Installer clicks will not settle this test.
- Check a `swarm` build made with `split`: `node scripts/check-home-film.cjs`.

## Browser checks

Use a local production build and an existing Playwright Chromium installation. Some Chromium distributions omit H.264 and time out while waiting for the first play event. The home check probes H.264 High 4.1 before opening the landing. If it fails, choose a compatible browser (Playwright 1.61.0 and Chromium 1228 were verified on Windows) via `PLAYWRIGHT_MODULE`. A simulated media failure also checks that the email and download options stay available. The home checks intercept outbound traffic, including analytics, email, installer requests and notifications. Set `HORIZON_MEDIA_DIR` to the folder containing the four original web deliveries to check the actual media. The full-media path serves byte ranges, plays the entire film and checks the 25%, 50%, 75% and end events. Allow time for all four 33.3 s films plus desktop repeats. Seeking a large local MP4 and waiting just 12 seconds was unreliable when the mock server ignored range requests. Without a media directory, a short local clip exercises loading, playback and actions. The fixture cannot certify delivery, quality or the soundtrack.

```sh
npm run test:horizon
NEXT_PUBLIC_HOME_HERO=swarm npm run build
npm run start -- -H 127.0.0.1 -p 3016
# In another shell
GUIDE_TEST_URL=http://127.0.0.1:3016 node scripts/check-home-horizon.cjs
GUIDE_TEST_URL=http://127.0.0.1:3016 node scripts/check-guide-downloads.cjs
```

Set `GUIDE_EVIDENCE_DIR` for screenshots and `PLAYWRIGHT_MODULE` for an external Playwright module. Check a classic build with `HORIZON_EXPECT=classic`.

For a `split` build, run `node scripts/check-home-split.mjs` against the local server. Then set `HORIZON_SPLIT=1` for `scripts/check-home-horizon.cjs` and check each `HORIZON_EXPECT` value. These switches only affect the local test scripts. Repeated browser navigation while selecting the matching version can interrupt installer requests during hydration. Select the matching raw HTML first. Each browser case must then open exactly one document and finish every installer-list request with a successful response.

## Measurement

Supply Umami credentials privately through the existing environment. Use complete UTC dates, inclusive, for up to 90 days.

```sh
npm run report:horizon -- 2026-11-17 2026-12-14 --baseline
npm run report:horizon -- <first-complete-day> <last-complete-day>
```

A baseline counts a session from its first home pageview. The new report starts at its first visible `home_horizon_v1_classic` or `home_horizon_v1_swarm` event. Both require production hosts and the exact localized home paths. Each session counts once per metric across languages. Check missing exposures and sessions that saw both versions. If both groups exist, differences are Swarm minus classic in percentage points with a 95% Newcombe interval. Only interpret these as treatment effects for a randomized simultaneous test. Historical comparisons can reflect channel, season and product changes.

- **Desktop and laptop** — share of sessions with a recognized home or simulator installer click. The report also shows each placement group separately. A click does not establish a successful download or install.
- **Phone and tablet** — share with `mobile_link_submit` after the API confirms `emailSent`. A failed request and an accepted but unsent request do not count.
- **Film diagnostics** — opens, playback starts, playback reaching the end (including seeks), playback errors, replay, and the download or email action on the end screen. Progress events are milestones, not verified time watched. The denominator for completion is sessions with playback. Feature demo selections stay separate.
- **Guardrails** — check delivery errors, web vitals by hero, demo selection, and exposure balance before acting on changes. Use 28 full days as the initial comparison window. If uncertainty is large, keep observing. A small mobile sample should not determine the desktop result.

No experiment identifier is stored in the browser. The report uses Umami session keys in memory and prints aggregates. Never include credentials, user addresses or raw event exports in Git.
