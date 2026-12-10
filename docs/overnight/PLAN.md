# Plan and Route Status

Branch `feature/wesdevpro-full-site-transformation`, from `17ced0f`.

## Baseline (before changes)
lint: 0 errors, 15 warnings. generate: pass. check: 13 pages, 0 problems. check:preview (production): 41 checks, 0 failed.

## Findings, by priority
1. Every section sits in a 960px column; desktop pages read as one narrow template.
2. Homepage is eleven sections (16,700px tall at 375px) and routes problem to service three separate ways.
3. Services render as three identical cards; problems, credentials and process repeat the same two-column list.
4. The automation demo explains the shape of the work but not what it would mean for the visitor's own week.
5. Strong, verifiable proof (Buefy maintainership, dated figures) is present but sits below the fold in a stacked column.

## Route matrix
Status: not started · in progress · implemented · verified · blocked. "Verified" means rendered at 375, 390, 768, 1024, 1440 and 1920px in light and dark with no horizontal overflow and no console errors, plus `npm run check`.

| Route | Status | What changed |
|---|---|---|
| `/` | verified | Seven sections on the wide grid; workflow bench; proof band; service rows; keyboard, validation and reset tested |
| `/services` | verified | Service rows with deliverables; fit guide, AI section and FAQ on the grid |
| `/services/custom-software` | verified | Recomposed template (shared); bench filtered to its workflows |
| `/services/systems-integration` | verified | Recomposed template (shared); bench filtered to its workflows |
| `/services/web-development` | verified | Recomposed template (shared); no bench (no workflows) |
| `/work` | verified | Wide grid; empty image placeholder removed |
| `/work/buefy` | verified | Case layout with facts column and dated figures; Vue 3 comparison |
| `/work/imagine-land-works` | verified | Case layout (shared). Screenshots still TODO(wesley) |
| `/work/bluebird-theatre` | verified | Unlisted concept entry; returns 404 by design, unchanged |
| `/about` | verified | Wide grid; paragraph spacing fixed. Copy unchanged |
| `/contact` | verified | Two columns, next steps, grouped optional fields; flow tested |
| `/blog` | verified | Wide grid |
| `/blog/buefy-migration` | verified | Flat header; Vue 3 comparison embedded |
| `/privacy` | verified | Spacing only. Copy unchanged |
| 404 / error | verified | Rebuilt as a split layout with real destinations |

## Remaining
- Lighthouse run locally against the starting commit, built and served the same way: no regression beyond run-to-run noise (see HANDOFF). Still to run on a deploy preview.
- Imagine Land Works screenshots and cover image: TODO(wesley).
- Deploy preview: not created; the branch is held locally (see HANDOFF).

## Acceptance criteria (every route)
Renders in light and dark at 375 and 1440 without overflow or console errors; headings in order; keyboard reachable; copy passes the brand voice rules; metadata unchanged or improved; `npm run check` passes.
