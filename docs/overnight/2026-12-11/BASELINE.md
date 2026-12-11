# Baseline, overnight run 2026-12-11

What the site measured before this run's changes, from `ccabce8` and from
production (https://wesdevpro.com, read-only). This separates problems that
already existed from anything the run introduced.

## Tools

- Lighthouse 13.7.0 (exact version, run through a cached `npx` package),
  default mobile and `--preset=desktop`, 3 runs per route and preset.
- Chrome for Testing 159 (headless), Node 22.23.5 in WSL.
- axe-core 4.14.1 (the copy bundled with Lighthouse), injected with
  puppeteer-core 25.19.0 for the browser matrix.
- Repo gates: `npm run lint`, `npm run generate`, `npm run check`
  (`src/scripts/check-dist.mjs`). There is no test framework, by choice.

## Repo gates at `ccabce8`

| Gate | Result |
|---|---|
| `npm ci` | 960 packages, 0 vulnerabilities, lockfile unchanged |
| `npm run lint` | 0 errors, 11 warnings |
| `npm run generate` | passes; 13 public routes plus 404/200 shells |
| `npm run check` | 0 problems |
| `npm run check:preview` against production | 41 of 41 checks pass |

The sitemap lists the same 13 public routes.

## Production Lighthouse (before this run)

These numbers come from the first production pass, taken partly while `npm ci` and
`npm run generate` ran on the same machine. From `/work` onward the mobile
runs overlap that work: Total Blocking Time jumps from tens of milliseconds
to 0.5–2 s, and the desktop runs show smaller jumps. Only the rows marked
clean are trustworthy. The quiet-window re-run is in `QUALITY_REPORT.md`.

Mobile, median of 3 (Performance / Accessibility / Best practices / SEO):

| Route | Score | Clean? |
|---|---|---|
| `/` | 99 / 100 / 100 / 100 | yes |
| `/about` | 99 / 100 / 100 / 100 | yes |
| `/blog` | **92** / 100 / 100 / 100 (89, 92, 92) | yes: LCP 2.7–3.0 s |
| `/contact` | 96 / 100 / 100 / 100 | yes |
| `/privacy` | 98 / 100 / 100 / 100 | yes |
| `/services` | 99 / 100 / 100 / 100 | yes |
| `/work` and the 6 detail pages | 70–93 performance | **no**, overlapped the build |

Desktop, median of 3: every route 95–100 in all four categories. `/blog`
was the lowest at 95 (93, 95, 95).

One mobile run of `/work/imagine-land-works` scored SEO 92 (the other two
scored 100). It was during the contaminated window and did not repeat.

### Pre-existing failure found

- **`/blog` mobile performance below 95.** The largest element is the first
  card's cover image, and `MediaFrame` gave every card image
  `loading="lazy"`, so the browser waited for layout before fetching it.
  Fixed in this run (`perf: load the first blog card image eagerly`).

The earlier note in the plan that the homepage scored 79–85 on mobile after
PR #40 did not reproduce: the clean production runs scored 99.

## Browser baseline

Production `/work/buefy` showed no horizontal overflow at 390 px, which is
how the demo's overflow on the branch was caught before any commit. The
full browser matrix was run on the branch build (see `QUALITY_REPORT.md`).
