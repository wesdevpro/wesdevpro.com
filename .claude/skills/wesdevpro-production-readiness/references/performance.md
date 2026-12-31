# Performance invariants

Baseline (production, mobile preset, median of 3, 2026-12-07): LCP 1.55 to 1.77s, CLS 0.000,
TBT 0 to 56ms (215ms on `/contact`), Performance 96 to 100. Known remaining weight: about
73 KiB unused CSS (mostly Buefy) and about 160 KiB unused JS. The generic method is in the
`performance` and `core-web-vitals` skills; this file is what holds the numbers here.

## What keeps the numbers

| Mechanism | Where | Keep it by |
|---|---|---|
| Fully static HTML from `nuxt generate` | `nitro.preset: "netlify-static"` | No runtime server, no client-only rendering of above-the-fold content |
| Three self-hosted variable fonts, latin subset, `font-display: swap`, the two used above the fold preloaded | `public/fonts/`, `@font-face` in `tokens.css`, `app.head.link` in `nuxt.config.ts` | No fourth font file, no Google Fonts link (the CSP blocks it), preload list equal to the faces used above the fold |
| Size-matched stand-ins for Inter from fonts the device has, and text widths in `em` | `Inter Fallback` in `tokens.css`, `--font-*`, `--measure-prose`, `--measure-lede` | Text blocks keep their lines when Inter arrives. A `ch` width changes with the font. `tests/fonts.spec.ts` guards this |
| Explicit `width`/`height` on every image; `loading="lazy"` below the fold, eager only for the LCP image | `MediaFrame.vue` (`eager` prop), `WorkItem.vue`, `NavBrand.vue` | Any new `<img>` gets both dimensions; at most one eager image per page |
| Immutable one-year cache on hashed assets | `/_nuxt/*` header in `netlify.toml` | Don't move assets out of `_nuxt` or weaken the header |
| Named vendor chunks | `manualChunks` in `nuxt.config.ts` | A large new dependency gets its own branch. Buefy stays out: import its components one file at a time |
| One third-party script, deferred | Cloudflare beacon in `app.vue` | Any second script is a compliance and performance decision, not a code change |
| Direct 200 on every canonical URL | `autoSubfolderIndex: false` | Internal links and canonicals stay slashless |
| `inlineStyles: false`, `cssMinify: "esbuild"` | `nuxt.config.ts` | Both work around upstream build failures; read the comments before touching |

## Budgets for a change

- No new render-blocking resource in `<head>`.
- No layout shift: reserve space for anything that loads late (images, the mounted-only tag
  filter, search results).
- Client JS added to every page needs a reason; page-specific code stays in that page's chunk.
- Motion uses `transform` and `opacity` only, 140 to 180ms, and is off under
  `prefers-reduced-motion`.
- Images in `public/images/` are sized for their rendered box; a share card is 1200x630.

## Measuring

Lighthouse 13 or later against the generated `dist/` served statically, or against production:
mobile preset and `--preset=desktop`, three runs per page, record the median. Field data comes
from Cloudflare Web Analytics (real-user LCP, INP, CLS). Lab numbers after a change are compared
with the baseline table in `docs/QA_REPORT.md`, same tool version where possible, and a
difference inside run-to-run variance is reported as such rather than as a win or a loss.
