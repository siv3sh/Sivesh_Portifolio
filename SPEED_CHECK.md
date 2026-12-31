# Speed and polish check: Portfolio

Checked 31 December 2026, production builds.

## Before and after

Lab test: 390 px phone profile, 4x CPU slowdown, 1.6 Mbps and 150 ms delay, Brotli, cold cache, median of 3 runs on a local server.

| Measure | Before | After |
|---|---|---|
| First paint | 1.50 s | 1.38 s |
| Largest paint (LCP) | 4.95 s | 1.47 s |
| Portrait downloaded | 4.92 s | 0.62 s |
| Total blocking time | 274 ms | 275 ms (no change) |
| Layout shift (CLS) | 0 | 0 |
| Download | 825 kB | 220 kB |
| JavaScript | 142 kB | 99 kB |

Blocking time uses software graphics here, so it is not a real-phone figure. INP needs real visitors and was not measured.

## What helped most

1. The portrait: 566 kB down to about 24 kB on a phone.
2. 43 kB less JavaScript to download.
3. Fonts come from the site, trimmed, with no Google Fonts request.

## All 48 items

| # | Item | Status |
|---|---|---|
| 1 | Skeleton screens | Fixed. The resume preview shows a loading panel. |
| 2 | Optimistic updates | Not needed. No such actions. |
| 3 | Stream AI answers | Not needed. No AI answers on the site. |
| 4 | Debounce search | Not needed. The command palette filters a short local list. |
| 5 | Virtualize long lists | Not needed. No long lists. |
| 6 | Cut re-renders | Already OK. Ten older lint errors remain, down from 12; they are style warnings about effects, not measured slowness. |
| 7 | WebP or AVIF images | Fixed. The 566 kB portrait is now 14 to 37 kB AVIF, with WebP fallback, in three sizes, `Portrait.jsx`. The original is kept. |
| 8 | Lazy load lower images | Already OK. The main portrait has priority; the second is lazy. |
| 9 | Split JavaScript | Fixed. The resume preview loads on demand. GSAP replaced by anime.js, which the page already used (script 155 to 109 kB gzip). |
| 10 | Unused dependencies | Partly fixed. Removed `lenis`. See approvals for the rest. |
| 11 | Third-party scripts late | Already OK. No third-party scripts. |
| 12 | Self-host fonts | Fixed. All three fonts served from the site and trimmed (DM Sans 62 to 35 kB). |
| 13 | Duplicate API calls | Already OK. Double submit sends once, tested. |
| 14 | Independent requests together | Not needed. No parallel requests. |
| 15 | Paginate results | Not needed. No result lists. |
| 16 | Timeouts on outside calls | Recommended. The contact form has no time limit. |
| 17 | Background queue | Not needed. No backend. |
| 18 | Compression | Not checked. The live site is blocked from this session. |
| 19 | N+1 queries | Not needed. No database. |
| 20 | Indexes | Not needed. No database. |
| 21 | Select needed columns | Not needed. No database. |
| 22 | Pool connections | Not needed. No database. |
| 23 | Redis cache | Not needed. No database. |
| 24 | CDN | Not checked. Same reason. |
| 25 | Browser caching | Fixed for Vercel through `vercel.json`. The host could not be confirmed. |
| 26 | Server or build-time render | Recommended. The page is empty until JavaScript runs. See approvals. |
| 27 | Servers near database | Not needed. No database. |
| 28 | Load balancing | Not needed. Static site. |
| 29 | OpenTelemetry | Not needed. No backend. |
| 30 | Real user monitoring | Recommended. No analytics found in the code. Needs a tool choice and a privacy note. |
| 31 | Slow phone and network test | Fixed baseline and after with an emulated phone. Not tested on a real low-end Android. |
| 32 | Shared edges | Already OK. One container width; phone side padding differs slightly between the hero and later sections. |
| 33 | Title and preview picture | Fixed. New 1200x630 `og-card.jpg`; the square one was cropped through the hair on social cards. |
| 34 | Smooth animation | Fixed. The big text wall kept animating while off screen; it now rests. |
| 35 | One gray family | Already OK. Cool grays from one scale. |
| 36 | One-line buttons | Fixed. Buttons wrapped on phones and in the trust card. The form button now says "Send message"; the reply time is in the text above. |
| 37 | Smooth gradients | Already OK by eye. |
| 38 | Slashed zeros | Already OK. JetBrains Mono marks its zeros. |
| 39 | Overlaps fade together | Already OK. |
| 40 | Readable contrast | Fixed. Marquee words 3.1:1, job dates 2.6:1 and one caption 3.8:1 now pass. Pale step numbers and diamonds stay as decoration. |
| 41 | Existing colours | Already OK. Fixes use existing colours. |
| 42 | Tab outline | Fixed. Contact form fields had their outline removed. |
| 43 | No sideways scroll | Fixed. The contact cards ran 11 px past the edge at 320 px. |
| 44 | No thin small text | Fixed for form fields, now 16 px, which also stops iPhone zoom. Many labels are still 9 to 11 px; see approvals. |
| 45 | Errors in words | Already OK. Errors are in words, announced, with an email link. |
| 46 | No page jumping | Already OK. CLS 0. |
| 47 | Tinted shadows | Already OK. |
| 48 | Hanging quotes | Not needed. No quotations. |

## Waiting for approval

- Drop the start-up animation and build the page as ready HTML. The animation covers the page for up to about a second on a first visit. Free; removes a feature. Bigger gain than anything left.
- Delete the unused 3D effect files and then `three`, `@react-three/*` and `gsap`. Visitors never download them; this only tidies the project.
- Raise the 9 and 10 px labels to 11 or 12 px. Free; small visual change.
- Add real-visitor speed monitoring. Possible cost, and a privacy note is needed.

## Not checked

- The live site, `sivesh-pb.com`: this session's network blocks it. All results come from building the repository.
- Screenshots were compared at 320, 360, 768 and 1440 px, but are not stored in the repository.
- Real phones, real-visitor data and Safari or Firefox.
- Desktop load times. Only the phone profile was timed.

## Next bottleneck

The page waits for JavaScript before showing anything. Check again after that change, or in three months.
