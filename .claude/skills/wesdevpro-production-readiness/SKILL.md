---
name: wesdevpro-production-readiness
description: The verification gate for wesdevpro.com — which checks a change must pass before it is called done, merged, or deployed, and the performance, accessibility, SEO, CSP and analytics baselines it must not regress. Use before claiming work is complete, before a PR or deploy, after a deploy, and when touching performance, accessibility, headers, redirects, third-party scripts, or dependencies.
---

# Production readiness

A change is done when evidence says so. Every gate below is either **run** (with its output),
or **not run** (with the reason and the risk). "Should pass" is not a result.

The site's measured baseline (production, 2026-12-07, `docs/QA_REPORT.md` section 4) is the
thing being protected: Lighthouse Performance 96 to 100, Accessibility 100 in both themes, Best
Practices 100, SEO 100, CLS 0.000 to 0.002, zero console errors and zero CSP violations on every
page. Targets: Performance 95 or more, the other three 100.

## Running commands

All commands run from `src/`. CI and Netlify use Node 26; "Local machine" in `AGENTS.md` covers
Wesley's desktop, including what to do when `npm` isn't found.
`npm install`, `npm ci`, `npm update` and anything else that touches `node_modules` or the
lockfile are the owner's to run. Run the gates yourself when the session
allows it; otherwise give the owner the exact list and mark the gates not run.

## Gates

Pick by what the change touched. Gates 1 to 3 are also what CI runs
(`.github/workflows/build-test.yml`).

| # | Gate | Needed when | Pass |
|---|---|---|---|
| 1 | `npm run lint` | Any `.vue`, `.ts`, `.mjs` change | 0 errors; no new warnings |
| 2 | `npm run generate` | Anything under `src/` | Exit 0; route count unchanged unless routes were added or removed on purpose |
| 3 | `npm run check` | After every generate | `0 problems` (title, description ≤ 170, canonical, one `<h1>`, alt text, no em dash, no third-party host outside the allowlist, no broken link or anchor, no repeated title or description, valid JSON-LD, share images exist, `/privacy` link) |
| 3b | `npm run test:build`, then `npm run test:e2e -- --project=chromium --project=phone-chromium --project=firefox` | Any template, style or script change | All pass. WebKit runs only in CI. Never point these tests at a normal build |
| 4 | Browser pass, `wesdevpro-visual-qa` | Any template, style, or copy change | Its acceptance list |
| 5 | Lighthouse, mobile and desktop, median of 3 | Changes to fonts, images, CSS or JS weight, head tags, third-party scripts, or layout above the fold | At or above target on each touched page, and no category below the baseline table without a stated cause |
| 6 | `npm run check:preview -- <url>` | A deploy preview or production deploy exists | All checks pass: headers, CSP enforced, direct 200 per page, 301s, cache headers |
| 7 | Post-deploy probe | After a production deploy that changed scripts, headers, or analytics | Beacon loads once per page and its RUM POST returns 204; 0 console errors; 0 CSP violations |

Scores are evidence, not the goal. A change that raises a score by hiding content from the
audit (`aria-hidden` on failing nodes, removing content for the tool only, user-agent branches,
throttling tweaks) is a defect. Report a real regression as a regression.

## Change triggers

| Change | Also required |
|---|---|
| New third-party script, font, image host, embed, or API | Add the origin to the CSP in `netlify.toml`, to `ALLOWED_THIRD_PARTY_HOSTS` in `scripts/check-dist.mjs`, to `docs/compliance/COOKIE_INVENTORY.md`, and to `/privacy`; re-check whether consent is now needed (`docs/compliance/MAINTENANCE_CHECKLIST.md`) |
| New route not linked from a page | Add it to `nitro.prerender.routes` |
| Redirect | A `routeRules` entry with `prerender: false`; never `[[redirects]]` in `netlify.toml` |
| New dependency or major upgrade | Owner sign-off; `npm audit` result recorded; a `manualChunks` branch if it is large |
| Content schema field | `content.config.ts`, every consumer, and the content files in the same change |
| Contact flow, analytics, testimonials, payments | Stop and re-read `docs/compliance/MAINTENANCE_CHECKLIST.md` first |

## Invariants by area

Read the one that matches the change:

- [references/performance.md](references/performance.md): what keeps LCP, CLS and TBT where
  they are.
- [references/accessibility.md](references/accessibility.md): the WCAG 2.2 AA fixes already
  made, and how to keep them.

## Report

End every task with: gates run and their output lines, gates not run with reason and risk, and
any trigger from the table that fired. Record a Lighthouse or post-deploy run in
`docs/QA_REPORT.md` with its date, tool versions, and commit.
