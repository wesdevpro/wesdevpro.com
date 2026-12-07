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
| Lint, generate and check after the `zod` 4 and `tar` 8 overrides (run by Claude in WSL) | 2026-12-07 | Pass | `npm audit`: 0 vulnerabilities. 0 lint errors, 42 routes, 16 pages with 0 problems. Content re-parsed under zod 4. FAQ schema, the Buefy stat and the stack row all render. |
| Generate and check after the overrides | 2026-12-05 | Pass | 44 routes, 0 problems. `npm audit`: 3 high, all documented dismissals. |
| Lint, generate and check after self-hosting fonts (run by Claude in WSL) | 2026-12-07 | Pass | 0 errors, 44 routes, 0 problems. No Google Fonts URL anywhere in `dist/`. Three `<link rel="preload">` tags for the WOFF2 files. Compiled `@font-face` rules resolve to the same `/fonts/` URLs. A visual check in `npm run preview` is still to do. |
| Lint, generate, check after the dependency upgrade (Nuxt 4.7.1, Vite 8.4.1, Vue 3.5.47) | 2026-12-05 | Pass | 0 errors. 44 routes. 0 problems. Two new build warnings, neither from site code: a `css.devSourcemap` deprecation from a module's config (not set in `nuxt.config.ts`), and PostCSS flagging `var(--bulma-$steps-divider-height)` in the compiled Buefy steps CSS. That's an upstream Buefy Sass bug (an unescaped variable name) and harmless, since this site doesn't use `b-steps`. |

Likely first-run issues to watch for:
- **Lint needs `.nuxt/`:** `eslint.config.mjs` imports `.nuxt/eslint.config.mjs`, which `npm ci` creates via Nuxt's `prepare` postinstall. If lint says the file is missing, run `npx nuxt prepare` first. (`ProblemItem` was moved to `app/types/problem.ts` so no file imports a type from a `.vue` file.)
- **`scripts/check-dist.mjs` globals:** a `/* global */` comment is included in case the Nuxt ESLint config flags `process`.
- **Content schema:** a service with a malformed `problems` or `faq` item fails the content build with a Zod error naming the file.

## 2a. Static checks of the built `dist/` (executed 2026-12-05)

Claude ran these read-only scripts against the `dist/` from the owner's `npm run generate` (Nuxt 4.7.1).

| Check | Result |
|---|---|
| `_redirects` | Pass. 301s for `/projects`, `/projects/buefy` and `/projects/wesdevpro.com` (and their payloads), then `/* /404.html 404`. |
| `sitemap.xml` | Pass. 14 URLs, including the 3 service pages and `/privacy`. `bluebird-theatre` is absent. |
| `robots.txt` | Pass. Indexable, with the sitemap referenced. |
| `_headers` (generated) | Pass. `noindex` on `/work/bluebird-theatre` and `/__nuxt_content/*`, immutable cache on `/_nuxt/*`. |
| JSON-LD | Pass. Every block on 17 pages parses as JSON. No page has more than one `BreadcrumbList`. Types per page match SEO_STRATEGY.md. |
| Internal links | Pass. Every `href="/..."` resolves to a built page, a file or a redirect. |
| `og:image` | Pass. All absolute (`wesdevpro-banner.jpg` and `buefy-banner.png`). |
| CSP inventory | Consistent with the Report-Only policy. At the time of the check, external subresources were only `fonts.googleapis.com`, `fonts.gstatic.com` and `avatars.githubusercontent.com` (the fonts have since been self-hosted, leaving GitHub avatars); other external URLs are plain links. Inline scripts are the import map, the color-mode script, `__NUXT_SITE_CONFIG__` and the `__NUXT__` config. No inline event handlers. |

**CSP follow-up:** hash-based `script-src` isn't practical here. Nuxt writes page-specific inline config and payload scripts into every page, so the hashes would change with each page and build. Keep `'unsafe-inline'`, which is low risk on a static site that never renders visitor input. Drop the "replace with hashes" open item.

**To verify on the deploy preview:**
- **`/projects` redirect shadowing.** `dist/projects/index.html` (a meta-refresh stub) exists alongside the `_redirects` rule. Netlify doesn't apply an unforced redirect when a file exists at the path. Run `curl -sI <preview>/projects` and `<preview>/projects/buefy`.
  - **Expected:** `301`.
  - **If it's `200`:** visitors still reach `/work` through the meta refresh, but it isn't a true 301. The fix is to add `force = true` redirects for those three paths in `netlify.toml`.

## 2b. Checks against a deployed site (`npm run check:preview -- <url>`)

`src/scripts/check-preview.mjs` sends read-only GET requests and checks:
- the security headers and CSP mode
- the `/projects` 301s
- 200 for every main page, and 404 for BlueBird and an unknown path
- `sitemap.xml` and `robots.txt`
- the self-hosted fonts
- the immutable cache header on hashed assets

| Target | Date | Result | Notes |
|---|---|---|---|
| Production `https://wesdevpro.com` (commit `2de7709`, pushed to `main`, so Netlify published it) | 2026-12-07 | 30 of 39 pass | **Live as expected:** headers, CSP (Report-Only), all pages 200, BlueBird and unknown paths 404, sitemap, robots, asset caching. **Failures:** (1) The 3 `/projects` URLs return `301 -> /projects/` and then the meta-refresh stub, which confirms the shadowing suspected in 2a. Fixed by `force = true` redirects in `netlify.toml`, not yet deployed. (2) Six font and CSP checks fail because self-hosting isn't deployed yet. |

## 2c. Browser probe (headless Chrome over the DevTools protocol, 2026-12-07)

Claude drove headless Chrome with a throwaway profile. It loaded every page, clicked client-side links (`/blog` to the post, `/work` to `/work/buefy`, `/` to `/services/web-development`, `/work/buefy` to the post), and recorded CSP violations, console errors and exceptions.

| Target | Result |
|---|---|
| Production, CSP Report-Only | **0 CSP violations.** The only CSP message: `upgrade-insecure-requests` is ignored in report-only mode (expected). Found 2 issues: (1) `/contact` logged "Hydration completed but contains mismatches"; (2) the 404 page logs `NUXT_E1005` (Nuxt's not-found error, expected on a 404). |
| Diagnosis of (1) | A build with `__VUE_PROD_HYDRATION_MISMATCH_DETAILS__` showed 8 node mismatches (server `#comment`, client `div`). The prerendered form had 0 inputs, 0 selects and 0 labels: Buefy's form components rendered as empty comments in Nuxt's server render. In isolation, Vue's server renderer renders them correctly, so the cause is inside Nuxt's runtime. The fix was to replace them with native Bulma markup. |
| Local build after the fix, served with the **enforced** CSP header | **0 findings** on all pages and all client navigations. `/contact` has 9 controls in the prerendered HTML, and `?service=web-development` preselects the service. |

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
