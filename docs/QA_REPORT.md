# QA Report

**Date:** 2026-12-05. **Status:** build, lint and browser testing have **not been run yet**. Node runs in WSL on this machine, and by agreement the owner runs npm commands. Nothing below is marked as passed unless it was actually executed.

## 1. Checks executed during implementation

| Check | How | Result |
|---|---|---|
| Banned vocabulary in new and edited copy | `grep` across services content, case studies, homepage components, service, contact, privacy and about pages | 1 hit ("clear" on /about), fixed. 0 remaining. |
| Em dashes in visitor-facing text | `grep` across components, pages and content, ignoring code comments | 5 found (about, error page, blog post, BlueBird description), all fixed. |
| Stale links to old service anchors and slugs | `grep` for `services#`, `ai-tooling`, `website-design-and-build`, `cloud-and-systems` | 0 hits |
| Meta description length (170 or fewer) | Python scan of page `description` and service `summary` | All within the limit (longest: home, 169) |
| Title length | Manual review after shortening | All 63 characters or fewer including " · wesdevpro" |
| Buefy statistics | npm downloads API, summed 18-month windows, 2016-01-01 to 2026-12-04 | 19,687,428 all-time, 1,965,302 for 2025-12-05 to 2026-12-04 |
| Buefy stack claim | `buefy/buefy` `package.json` and `packages/buefy/package.json` on GitHub | Vue 3, TypeScript (vue-tsc), Bulma, Sass, Rollup, Vitest confirmed |
| `npm run check` against the old `dist/` (baseline) | Not run: Node isn't available on the Windows side. The August `dist/` is stale anyway. | **Not executed** |

## 2. Owner to run (record results here)

```bash
cd src
rm -rf dist .output
npm run lint        # expect exit 0
npm run generate    # expect exit 0
npm run check       # expect "0 problems"
npm run preview
```

| Command | Date | Result | Notes |
|---|---|---|---|
| `npm ci` | 2026-12-05 | Pass | 1050 packages. No EBADPLATFORM, so the lockfile fix works. npm audit: 41 vulnerabilities (4 critical, 16 high, 20 moderate, 1 low), handled in Phase 6 Part A. Install scripts blocked for `@parcel/watcher`, `better-sqlite3`, `esbuild` and `unrs-resolver`. |
| `npm run lint` (first run) | 2026-12-05 | Fail: 7 errors, 17 warnings | Errors fixed: `Breadcrumbs` renamed to `SiteBreadcrumbs`; MDC components `Figure`, `Sidenote` and `Standfirst` exempted from the multi-word rule; layout wrapped in a single root; redundant `/* global */` removed from `check-dist.mjs`. Warnings were there before this work and are left as is. |
| `npm run lint` | 2026-12-05 | Pass | 0 errors. 17 warnings, all there before this work. |
| `npm run generate` | 2026-12-05 | Pass | Native SQLite connector. 44 routes prerendered, including the 3 service pages and `/privacy`. |
| `npm run check` (first run) | 2026-12-05 | Fail: 28 problems, a checker bug | It flagged the decorative logo `<img alt>`, because Vue renders `alt=""` as a bare `alt`, which is valid empty alt. The regex was fixed. Re-run pending. |
| `npm run check` | 2026-12-05 | Pass | 17 pages checked, 0 problems. |
| Generate and check after the overrides | 2026-12-05 | Pass | 44 routes, 0 problems. `npm audit`: 3 high, all documented dismissals. |
| Lint, generate, check after the dependency upgrade (Nuxt 4.7.1, Vite 8.4.1, Vue 3.5.47) | 2026-12-05 | Pass | 0 errors. 44 routes. 0 problems. Two new build warnings, neither from site code: a `css.devSourcemap` deprecation from a module's config (not set in `nuxt.config.ts`), and PostCSS flagging `var(--bulma-$steps-divider-height)` in the compiled Buefy steps CSS. That's an upstream Buefy Sass bug (an unescaped variable name) and harmless, since this site doesn't use `b-steps`. |

Likely first-run issues to watch for:
- **Lint needs `.nuxt/`:** `eslint.config.mjs` imports `.nuxt/eslint.config.mjs`, which `npm ci` creates via Nuxt's `prepare` postinstall. If lint says the file is missing, run `npx nuxt prepare` first. (`ProblemItem` was moved to `app/types/problem.ts` so no file imports a type from a `.vue` file.)
- **`scripts/check-dist.mjs` globals:** a `/* global */` comment is included in case the Nuxt ESLint config flags `process`.
- **Content schema:** a service with a malformed `problems` or `faq` item fails the content build with a Zod error naming the file.

## 3. Manual test matrix

Run against `npm run preview` or a Netlify deploy preview. Mark each cell pass, fail, or n/a, with notes.

| Area | What to check | `/` | `/services` | `/services/web-development` | `/work/buefy` | `/contact` | `/blog/buefy-migration` |
|---|---|---|---|---|---|---|---|
| Keyboard | Tab through everything in order. Focus ring visible. Skip link works. Nav burger operable. | | | | | | |
| Tabs (home) | Arrow keys, Home and End switch the examples. Only the active tab is in the tab order. | | n/a | n/a | n/a | n/a | n/a |
| Screen reader (NVDA and Firefox) | Landmarks, one h1, heading order, diagram description read, tab roles announced | | | | | | |
| Forms | Empty submit shows errors and focuses the summary. A bad email shows the format error. A valid submit opens the mail app and shows the copy screen. `?service=` preselects the service. After navigating from a service page, the composed email shows `Came from: page /services/...`, and the "How did you hear" answer appears when chosen. | n/a | n/a | n/a | n/a | | n/a |
| Contrast | Both themes. Teal band text, diagram labels, muted text | | | | | | |
| Reduced motion | OS setting on: no transitions | | | | | | |
| Responsive | 320, 375, 768, 1024 and 1440px. No horizontal scroll. Diagram legible. | | | | | | |
| Touch targets | Nav CTA, tabs and buttons are 44px or larger | | | | | | |
| Mobile nav (375px) | "Start a Project" is visible in the bar without opening the menu, sits next to the burger, and isn't duplicated inside the open menu | | | | | | |
| Closing CTA | Case study and blog post end with the "Next Step" panel; related service links are correct; the contact link preselects the service where one applies | n/a | n/a | n/a | | n/a | |
| Images | Meaningful alt text. Decorative images hidden. | | | | | | |
| Console | No errors. Record any CSP Report-Only violations. | | | | | | |

## 4. Lighthouse

**Targets:** Performance 95 or more, Accessibility 100, Best Practices 100, SEO 100. These are targets; a perfect score doesn't prove full WCAG 2.2 AA compliance, so the manual matrix still matters.

**Conditions:** Chrome stable, incognito, Lighthouse "Mobile" preset (simulated throttling), the production build via a deploy preview, 3 runs, median recorded.

| Page | Theme | Perf | A11y | BP | SEO | LCP | CLS | TBT | Date |
|---|---|---|---|---|---|---|---|---|---|
| `/` | light | | | | | | | | |
| `/` | dark | | | | | | | | |
| `/services/web-development` | light | | | | | | | | |
| `/work/buefy` | light | | | | | | | | |
| `/contact` | light | | | | | | | | |
| `/blog/buefy-migration` | light | | | | | | | | |

**Expected risks to Performance:**
- Google Fonts, a third-party request (self-hosting is an open item).
- The 270 KB PNG headshot, lazy-loaded on `/` but eager on `/about`.
- The Buefy CSS size.

## 5. Structured data and headers

| Check | Tool | Result |
|---|---|---|
| JSON-LD on `/`, `/about`, a service page, `/work/buefy`, a blog post | [Rich Results Test](https://search.google.com/test/rich-results) and [Schema validator](https://validator.schema.org/) | |
| Security headers | [securityheaders.com](https://securityheaders.com) on the deploy preview | |
| CSP Report-Only violations | Browser console on every page | |
| Social preview | LinkedIn Post Inspector on `/` | |

## 6. Known gaps

- No automated tests. That was a deliberate choice (no new dependencies); `npm run check` covers the structural rules.
- Real-user Core Web Vitals need Cloudflare analytics enabled and enough traffic.
