# Test Results

**Date:** 2026-12-07. Only tests actually run are marked as passed. Node isn't on the Windows PATH this session, and by standing preference the owner runs npm commands. So no npm script, build or browser test was executed *during the audit itself*. Results from CI and the browser probe that followed are under "Executed after commit".

## Executed

| # | Test | Method | Result |
|---|---|---|---|
| E1 | Source search for cookie and storage APIs (`document.cookie`, `useCookie`, `localStorage`, `sessionStorage`, `indexedDB`) | `grep` over `src/app`, `src/server`, `src/content` | **Pass**: no first-party use. Storage comes only from dependencies (E2). |
| E2 | Dependency storage behaviour | Read `@nuxtjs/color-mode` and `@nuxt/content` runtime code | Found `nuxt-color-mode` and `content_*` localStorage keys (COOKIE_INVENTORY.md) |
| E3 | Third-party resource hosts in the built HTML | `grep` of resource tags in `src/dist/**/*.html` (build from 2026-12-05 or later) | **Pass**: only `avatars.githubusercontent.com`. There's no Cloudflare beacon, because the token is unset locally. |
| E4 | Tracker signatures in the built HTML | `grep` with the same regex as `TRACKER_PATTERN` | **Pass**: none |
| E5 | Every page links to `/privacy` | `grep` with the same regex as the new rule | **Pass** for all real pages. The 3 `/projects*` redirect stubs lack it, and the script already skips meta-refresh stubs. |
| E6 | License attribution in production CSS and JS | `grep` for `fontawesome.com`, `@license`, `Copyright` in `src/dist/_nuxt/` | **Fail → fixed**: no notices shipped. Added the license files (LC-05, LC-19). |
| E7 | Dependency license census | PowerShell parse of `src/package-lock.json` | 1,150 packages, no binding copyleft (ASSET_LICENSES.md) |
| E8 | Secret scan of tracked files | `git ls-files` plus a credential-pattern `grep` | **Pass**: none |
| E9 | Repository visibility | `gh repo view` | Public, no LICENSE |

E3 to E5 tested the patterns before the script itself had run. C1 below covers the script.

## Executed after commit

| # | Test | Method | Result |
|---|---|---|---|
| C1 | `npm run lint`, `build`, `generate` and `check` (with the new rules) | GitHub Actions "Website Build Test" on `f69ff91` and `ce81c49` | **Pass** on both |
| C2 | CSP violations and console errors, every page plus client-side navigation, with the enforced CSP | Headless Chrome probe (docs/QA_REPORT.md, section 2c) | **Pass**: 0 findings after the contact-form fix |
| C3 | `/third-party-notices.txt` and `/fonts/licenses/FontAwesome-Free-LICENSE.txt` served in production | `curl -I` against https://wesdevpro.com, 2026-12-07 | **Pass**: 200, `text/plain; charset=UTF-8` |

## Still to run (owner)

| # | Test | Expected |
|---|---|---|
| O3 | Negative test of the guard: temporarily add `<script src="https://www.googletagmanager.com/gtag/js">` via `useHead` in `app.vue`, regenerate, run check | FAIL lines for the unregistered host and the tracker signature. Revert afterwards. |
| O4 | `/contact`: the submit hint shows the privacy link; keyboard focus order is unchanged. The form was rebuilt in `ce81c49`, so recheck. | Pass |
| O6 | Production storage check (COOKIE_INVENTORY.md, "Production verification") | No cookies; only the two localStorage key families |
| O7 | Production network check: third-party hosts | Only the Cloudflare beacon (if enabled) and GitHub avatars |
| O8 | Accessibility matrix and Lighthouse | Per docs/QA_REPORT.md, sections 3-4 |

## Not applicable (brief §17 scenarios)

There is no consent UI, so these scenarios have nothing to test:
- consent accept, reject, partial, change and withdraw
- refresh persistence
- expiry
- corrupted records
- GPC
- mobile consent sheet

The equivalent guarantee, that no optional tracking runs before consent, is that **no optional tracking exists at all**. That's checked by E3 and E4 now and by the guard in CI (O2) from here on.

Not applicable for other reasons:
- **Agreement-acceptance tests:** there are no contractual flows.
- **SSR tests:** the site is fully prerendered, so O2 covers it.
