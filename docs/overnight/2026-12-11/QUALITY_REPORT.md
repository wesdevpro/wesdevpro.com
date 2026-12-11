# Quality report, overnight run 2026-12-11

Evidence for the branch `overnight/production-readiness-cms` (from
`ccabce8`). Tools: Lighthouse 13.7.0, Chrome for Testing 159 (headless),
axe-core 4.14.1, puppeteer-core 25.19.0, Node 22.23.5 in WSL. Every number
below was measured; nothing is estimated.

## Gates

| Gate | Result |
|---|---|
| `npm run lint` | 0 errors, 11 warnings (same 11 as `ccabce8`) |
| `npm run generate` | exit 0 |
| `npm run check` | 14 pages checked, 0 problems (13 public + `/admin/`) |
| `npm run check:preview` (production) | 41 of 41 pass. Not run on the branch: nothing was deployed |
| `package.json`, `package-lock.json`, `buefy.css` | byte-identical to `ccabce8` |
| Public CSP (`netlify.toml` `/*` block) | unchanged; the only addition is an `/admin/*` `X-Robots-Tag` rule |
| Protected files (`.claude/`, `.github/`, `docs/compliance/`, `AGENTS.md`, `CLAUDE.md`) | not touched by any commit |
| Sitemap | 13 public routes; `/admin` not listed; `robots.txt` does not disallow it |

## Lighthouse

Three runs per route and preset, median shown (Performance / Accessibility /
Best practices / SEO). Every run is in the scratchpad TSVs listed at the end.

### Production, quiet window (2026-12-11, 07:15–07:50 UTC, nothing else running)

This is the live site, i.e. `ccabce8` without this branch.

| Route | Mobile | Desktop |
|---|---|---|
| `/` | 98 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/about` | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/blog` | 96 / 100 / 100 / 100 (93, 96, 96) | 99 / 100 / 100 / 100 |
| `/contact` | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/privacy` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/services` | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/work` | 99 / 100 / 100 / 100 | 99 / 100 / 100 / 100 |
| `/blog/buefy-migration` | 98 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/services/custom-software` | 97 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/services/systems-integration` | 98 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/services/web-development` | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/work/buefy` | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/work/imagine-land-works` | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |

Every production median is 95 or more, in every category, mobile and desktop.

### Branch build, local

Final branch build (after the revert and review fixes), served by the
scratchpad static server (netlify.toml headers, gzip) from the Linux
filesystem. Mobile runs in brackets.

| Route | Mobile | Desktop |
|---|---|---|
| `/` | 98 / 100 / 96 / 100 (98, 98, 98) | 100 / 100 / 96 / 100 |
| `/about` | 99 / 100 / 96 / 100 (99, 99, 99) | 100 / 100 / 96 / 100 |
| `/blog` | **94** / 100 / 96 / 100 (95, 94, 94) | 100 / 100 / 96 / 100 |
| `/contact` | 98 / 100 / 96 / 100 (98, 99, 98) | 100 / 100 / 96 / 100 |
| `/privacy` | 99 / 100 / 96 / 100 (99, 99, 99) | 100 / 100 / 96 / 100 |
| `/services` | 98 / 100 / 96 / 100 (98, 99, 98) | 100 / 100 / 96 / 100 |
| `/work` | 98 / 100 / 96 / 100 (98, 98, 98) | 100 / 100 / 96 / 100 |
| `/blog/buefy-migration` | 98 / 100 / 96 / 100 (98, 98, 98) | 100 / 100 / 96 / 100 |
| `/services/custom-software` | 98 / 100 / 96 / 100 (98, 98, 98) | 100 / 100 / 96 / 100 |
| `/services/systems-integration` | 98 / 100 / 96 / 100 (98, 98, 98) | 100 / 100 / 96 / 100 |
| `/services/web-development` | 98 / 100 / 96 / 100 (98, 98, 98) | 100 / 100 / 96 / 100 |
| `/work/buefy` | 96 / 100 / 96 / 100 (97, 96, 96) | 100 / 100 / 96 / 100 |
| `/work/imagine-land-works` | 98 / 100 / 96 / 100 (98, 98, 98) | 100 / 100 / 96 / 100 |

Against the 95 floor: Performance passes on every route except `/blog`
mobile (94), which is pre-existing (below). Accessibility and SEO are 100
everywhere. Best practices is 96 everywhere locally, for the reason below.

**Best practices 96 locally is not a site defect.** The only failing audit
is `errors-in-console`: the Cloudflare beacon's RUM request is refused by
CORS because the origin is `http://127.0.0.1`. Production scores 100.

**Serve from the Linux filesystem.** The first local pass served `dist/`
from `/mnt/d` and measured LCP about 120 ms worse on every route. The same
pre-branch build served from WSL's own filesystem showed no such gap. The
numbers above are from the Linux filesystem.

### What the branch costs: interleaved A/B

Same machine, same server, both builds on the Linux filesystem, runs
alternating between the pre-branch build and the branch build, 5 mobile runs
each:

| Route | Pre-branch | Branch | Change |
|---|---|---|---|
| `/` | 98 (LCP 1.81 s) | 98 (1.81 s) | none |
| `/blog` | 94 (2.93 s) | 94 (2.93 s) | none |
| `/blog/buefy-migration` | 98 (1.80 s) | 98 (1.80 s) | none |
| `/privacy` | 99 (1.65 s) | 99 (1.65 s) | none |
| `/services/custom-software` | 98 (1.80 s) | 98 (1.80 s) | none |
| `/work/buefy` | 98 (1.80 s, TBT 57 ms) | 96 (1.95 s, TBT 161 ms) | **−2**: the live Buefy demo |

The only measurable cost is the Buefy demo on its own page: it mounts real
Buefy form components at load (runs: 96, 95, 96, 96, 96). It stays above
95, with little margin. If it needs to come back, the demo's preview could
mount when it scrolls near the viewport: its height is already reserved, so
nothing would move. Not done, because 95 holds and it adds code.

### `/blog` mobile is below 95 locally, and was before this branch

`/blog` measures 94 locally on both builds and 96 (93, 96, 96) in
production. Its LCP element is the first card's cover image (20 KB).
Lighthouse's simulated LCP of 2.9 s comes from bandwidth contention, not
from discovering the image late:

- Every page `modulepreload`s Nuxt Content's SQLite worker (211 KB raw,
  62 KB transferred) and its OPFS proxy from the HTML `<head>`, and the
  entry script then fetches `sqlite3.wasm` (393 KB). Production does the
  same on every page.
- The run tried an eager, `fetchpriority="high"` first card image. The A/B
  showed no change (LCP 2.93 s both ways), so it was reverted
  (`revert: eager first blog card image`).

**Follow-up, done (`perf: keep in-browser SQLite out of the entry`).** The
cause was this repo's own `manualChunks`: its catch-all named
`@sqlite.org/sqlite-wasm` into `vendor`, which became the entry chunk, so
Nuxt Content's lazy import was not lazy. The package is now left unnamed.

| Every page | Before | After |
|---|---|---|
| Entry script | 340 KB | 128 KB |
| Preloaded JS (/blog) | 1.11 MB | 0.65 MB |
| SQLite worker, proxy, wasm fetched on load | yes | no |

With route payloads blocked, a client-side navigation to /blog and to a
post still queries the database through the lazy chunk and renders the
same headings on both builds.

Interleaved A/B, mobile, 5 runs each, both builds served from the WSL
filesystem (`lh/ab3.tsv`). This session's machine ran slower than the
earlier A/B, so compare the columns with each other, not with the tables
above.

| Route | Before (median, runs) | After (median, runs) | LCP before → after |
|---|---|---|---|
| `/` | 98 (96–98) | 98 (97–98) | 1.81 → 1.80 s |
| `/blog` | 92 (92–93) | 93 (91–94) | 2.93 → 2.78 s |
| `/blog/buefy-migration` | 98 (95–98) | 95 (94–97) | 1.80 → 1.80 s |
| `/work/buefy` | 92 (91–95) | 95 (93–97) | 1.95 → 1.95 s |

The post page's lower score is TBT (84 → 199 ms median, simulated). In
the last run of each side, its total main-thread work fell (1.96 → 1.68 s,
script evaluation 652 → 557 ms) and time to interactive came earlier
(5.5 → 4.9 s), so the same long tasks now fall inside the simulated
blocking window. Kept, because visitors download about 455 KB less on
every page. `/blog` mobile still measures below 95 locally.

## Browser checks (puppeteer-core + axe-core)

Viewports 320, 375, 768, 1024 and 1440, light and dark, plus reduced
motion at 320 and 1440, on `/`, `/work/buefy`, `/blog/buefy-migration`,
`/services/web-development`, `/contact` and `/admin/`. Smoke test (one
viewport) on the other 8 routes.

- **Public pages:** 0 axe violations, 0 console errors (after filtering
  the local-only beacon CORS error), no horizontal overflow, no broken
  images, no CSP violations.
- **CLS:** 0 to 0.0035 on every page. One `/blog` run at 390 px light
  measured 0.026. Four repeats measured 0, 0, 0, 0 locally and 0.0006, 0, 0,
  0 in production, so it does not reproduce and is not a regression.
- **`/admin/`:** the remaining axe items are inside Decap's own UI (a
  contrast item and no `main` landmark or `h1`). The console shows the
  expected CSP block of the `localhost:8081` local-proxy probe.

### Interactions

| | Checked | Result |
|---|---|---|
| I1 hero word | Focus on the companion link holds the word; Enter opens the named example and focuses its tab (`demo-tab-crm`); mouse hover holds it; clicking the word opens it (`report`); "repetitive" goes to `#automation-examples` without choosing; the screen-reader text stays "repetitive"; reduced motion shows the generic link; the link keeps one width (241 px) across labels; touch does not freeze the word; CLS ≤ 0.0035 | pass |
| I2 Buefy demo | Size, type and disabled change the real classes and attributes; the shown template matches; ids and radio names unique (`useId`); the no-JS and live heights match at 320, 390, 768, 1440; no overflow at 390 | pass |
| I3 copy code | Copied text equals the code; "Copied" visible and announced; a repeat copy is announced again; rejection shows "Copy failed" and an instruction; under touch emulation the button is always shown and the first line starts below it (button ends at 36 px, code at 40 px) | pass |
| I4 heading links | Three buttons on the Buefy post, names "Copy link to section: …"; visible on hover and focus; Tab reaches them; copied URL is origin + path + `#id`; deep links land in view; the table of contents still works | pass |
| I5 process steps | Nothing pressed at load; a click marks one; pressing it again clears it; Tab moves between steps; arrow keys scroll the page and change nothing; list height unchanged | pass |

## CMS round trip

Run against a throwaway clone (on the WSL filesystem) with
`decap-server@3.12.0` in `MODE=git`, bound to loopback. Every entry was
saved as a draft through the real CMS in headless Chrome, then compared and
built. Details in `docs/CMS.md`, "Round-trip test".

| | Before the patch | After `decap-normalize.patch` |
|---|---|---|
| Bodies | byte-identical, all 11 | byte-identical, all 11 |
| Frontmatter values | all equal | all equal |
| YAML comments lost | 12 lines in 3 files | none |
| `generate` + `check` | pass | pass |
| Built site vs unsaved build | identical (41 of 42 files; sitemap differs only in its timestamp) | identical, same result |

Found and fixed: Decap would not save any case study, because it enforces
required inner fields of empty optional objects. A build with a half-filled
testimonial also passes (tested), so the CMS hints carry that rule.

## Independent review

A read-only review subagent went through `git diff ccabce8..HEAD`. It
found no P0. Its findings and what happened to each:

| # | Severity | Finding | Outcome |
|---|---|---|---|
| 1 | P1 | `decap-normalize.patch` referenced but uncommitted | committed with the docs |
| 2 | P1 | CHANGELOG entry uncommitted | committed with the docs |
| 3 | P2 | Hero companion link's text changes under a screen reader's browse cursor | fixed after the run: the link now has a fixed label (`fix: give the hero examples link a fixed label`), see HANDOFF "Decisions made after the run" |
| 4 | P2 | Arrow keys on process steps marked steps and blocked scrolling | fixed: plain toggles |
| 5 | P2 | New authors could be created without the field used as the file name | fixed: required in the CMS |
| 6 | P2 | `check-dist` skipped search checks on any noindex page | fixed: `/admin` only, by path |
| 7 | P3 | Copy button covers the first code line on touch screens | fixed, verified under touch emulation |
| 8 | P3 | Demo's danger message contradicted the filled field | fixed |
| 9 | P3 | `fetchpriority` also reached case-study covers | moot: the change was reverted |
| 10 | P3 | Fixed ids and radio names in the demo | fixed: `useId()` |
| 11 | P3 | Hero word could stay held after a cancelled press | fixed: `pointercancel` releases it |
| 12 | P3 | Copy button border bypassed the hairline token | fixed |
| 13 | P3 | Repeat copies not re-announced | fixed, verified |
| 14 | P3 | Small `docs/CMS.md` and `config.yml` inaccuracies | fixed |

## Raw data

All in the run's temporary scratchpad folder on the machine that ran it
(not in the repository; a reboot may clear it):

- `lh/q-prod-*.tsv`, `lh/q-local-*.tsv`: the quiet-window runs (JSON reports in `lh/q-prod/`, `lh/q-local/`)
- `lh/f-local-*.tsv`: the final local runs
- `lh/ab2.tsv`: the A/B on the Linux filesystem (`lh/ab.tsv` is the confounded first attempt)
- `qa/cms-compare.jsonl`, `qa/cms-compare-patched.jsonl`: the per-entry CMS comparison
- `qa/shots-matrix/`: the browser-matrix screenshots
