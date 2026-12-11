# Progress, overnight run 2026-12-11

Branch `overnight/production-readiness-cms` in the worktree
`D:\Sources\wesdevpro\wesdevpro.com-overnight`, cut from `ccabce8`. Commits
are local only and unsigned (owner signs before pushing). Nothing is pushed.

## State

| Item | Status | Commit / evidence |
|---|---|---|
| Worktree and branch | done | |
| `npm ci` in worktree | done | 960 packages, 0 vulnerabilities, lockfile unchanged |
| Production baseline | done; first pass partly contaminated, quiet re-run clean | BASELINE.md; re-run in a quiet window, see QUALITY_REPORT.md |
| I1 hero word → bench | done, browser-verified | `8692993` |
| I3 copy code | done, browser-verified | `bb90097` |
| I4 heading links | done, browser-verified | `12bf00c` |
| I5 process steps | done, browser-verified | `fcc6c6f` |
| I2 Buefy demo | done, browser-verified | `5237821` |
| /blog LCP fix | tried, no effect in A/B, reverted | `2128e27`, `62c485c` |
| check-dist noindex rule | done | `bae92a7` |
| Decap files and config | done; round-trip tested | `c6aa755` |
| Decap normalization patch | prepared, not applied | `decap-normalize.patch` |
| Visual matrix | done | QUALITY_REPORT.md |
| Proposals | done | INTERACTION_PROPOSALS.md |
| Independent review | done; 0 P0, 2 P1 (docs, committed), 11 of 12 others fixed | QUALITY_REPORT.md |

## Decisions recorded during the run

- **Hero words with no bench example:** "repetitive" scrolls to the bench without choosing an example, because it describes all five.
- **Workflows with no hero word:** `inquiry` and `knowledge`. They stay reachable from the bench tabs and the diagram chips, and no words were added for them.
- **Selection:** the hero and the diagram now share `useSelectDemo()`, which sets the bench's own `activeDemo` state. There is no new state.
- **Copy controls:** one CopyButton serves code samples, prose code fences and heading links.
- **Code fences:** no content file has one today. ProsePre is ready for the first, and CodeSample gets its first consumer in the Buefy demo.
- **Heading overrides:** apply to every Nuxt Content page. Service bodies have no h2 or h3, so today the buttons only appear on blog and work pages.
- **Hover hold on the hero word:** mouse only (`pointerType === 'mouse'`). A tap fires `mouseenter` with no matching leave, which froze the word on touch screens.
- **Buefy demo height:** the settings render on the server (disabled until the preview is ready) and only the preview is client-only, with a measured `min-height`. The no-JS and live heights match at 320, 390, 768 and 1440.
- **Admin header policy:** a proposal only. The site-wide CSP blocks login on `/admin/` until the owner approves an admin policy (docs/CMS.md).
- **CMS optional objects:** the inner fields of `testimonial`, `stat` and `secondaryStat` are optional in `config.yml`. With them required, Decap refused to save any case study. A build with a half-filled object passes (tested), so the hints carry the rule.
- **CMS round trip:** run against a clone on the WSL filesystem; with the repo under `/mnt/` the proxy's Git calls timed out.

## Departures from the plan

- Browser checks used puppeteer-core in WSL with Chrome for Testing, not a Python CDP script (there is no Windows Python).
- `npm ci` was run by the agent after the owner said to.
- Phase 3 (deslop) was folded into the review pass, after the interactions were verified.
