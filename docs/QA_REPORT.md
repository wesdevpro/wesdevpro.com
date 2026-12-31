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
- **Content schema:** a service with a malformed `faq` item fails the content build with a Zod error naming the file.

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

**Run 1 (production, before the fixes below).** Lighthouse 13 (latest via npx) with Chrome for Testing 158 in WSL, headless, "Mobile" preset with simulated throttling, against https://wesdevpro.com, 3 runs per page, median recorded. Executed 2026-12-07.

| Page | Theme | Perf | A11y | BP | SEO | LCP | CLS | TBT | Date |
|---|---|---|---|---|---|---|---|---|---|
| `/` | light | 99 | 94 | 100 | 100 | 1.60s | 0 | under 90ms | 2026-12-07 |
| `/services/web-development` | light | 99 | 93 | 100 | 100 | 1.54s | 0 | under 90ms | 2026-12-07 |
| `/work/buefy` | light | 99 | 93 | 100 | 100 | 1.53s | 0 | under 90ms | 2026-12-07 |
| `/contact` | light | 100 | 94 | 100 | 100 | 1.53s | 0 | under 90ms | 2026-12-07 |
| `/blog/buefy-migration` | light | 99 | 89 | 100 | 100 | 1.58s | 0 | under 90ms | 2026-12-07 |

TBT ranged from 34ms to 89ms across the five pages.

**Accessibility failures found in run 1, and the fix for each:**

| Audit | Where | Cause | Fix |
|---|---|---|---|
| color-contrast | Eyebrows, subtitles, meta text, contact labels and hints, footer | `--color-text-muted` `#6B6F75` was 4.32:1 on surface-2 and 3.56:1 on surface-3 | Light muted is now `#585C62` (4.74:1 on surface-3). Dark muted is now `#B8BCC0` (4.8:1 on dark surface-3, up from 4.06:1) |
| color-contrast | Teal band eyebrow and paragraphs, contact band secondary line | On-accent text dimmed to 75 to 88% opacity (3.66:1 and 4.42:1) | Full-strength `--color-on-accent` (5.23:1) |
| color-contrast (dark) | Links on dark surfaces | buefy.css loads after tokens.css, so Bulma's default link blue overrode `--color-link` site-wide (2.86:1 on dark surface-3) | The `a` rule moved to styles.css, after buefy.css. Dark `--color-link` is now `#5CC8DA` (4.69:1 on dark surface-3) |
| link-in-text-block | Links inside paragraphs and lists | Links had no underline and relied on color | Links inside `p`, `li`, `td`, `dd`, `blockquote` and `figcaption` are underlined, except buttons and nav items |
| target-size | AuthorCard name and GitHub links | 20px and 15px tall | `inline-flex` with a 24px minimum height |

**Run 2 (local build after the fixes, accessibility only).** Same Lighthouse and Chrome, against `dist/` served locally with `python3 -m http.server`, one run per page. The dark run forces `prefers-color-scheme: dark` with `--blink-settings=preferredColorScheme=0`. Executed 2026-12-07.

| Page | Light A11y | Dark A11y |
|---|---|---|
| `/` | 100 | 100 |
| `/services` | 100 | 100 |
| `/services/web-development` | 100 | 100 |
| `/work` | 100 | 100 |
| `/work/buefy` | 100 | 100 |
| `/about` | 100 | 100 |
| `/contact` | 100 | 100 |
| `/blog/buefy-migration` | 100 | 100 |

Performance, Best Practices and SEO were not re-measured in run 2. Run 3 below re-measures all four categories on production.

**Run 3 (final production audit, after every fix in section 4a).** Same Lighthouse and Chrome as run 1, against https://wesdevpro.com at commit `b2d407b`, 3 runs per page per mode, median recorded. Mobile is the default preset (simulated throttling); desktop is `--preset=desktop`; dark is accessibility only with `--blink-settings=preferredColorScheme=0`. 72 runs, all completed, each final URL equal to the requested URL (no redirects). Executed 2026-12-07.

| Page | Mobile Perf | A11y | BP | SEO | LCP | TBT | Desktop Perf | A11y | BP | SEO | LCP | Dark A11y |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `/` | 99 | 100 | 100 | 100 | 1.77s | 56ms | 100 | 100 | 100 | 100 | 0.65s | 100 |
| `/services` | 99 | 100 | 100 | 100 | 1.70s | 0ms | 100 | 100 | 100 | 100 | 0.64s | 100 |
| `/services/web-development` | 99 | 100 | 100 | 100 | 1.71s | 0ms | 100 | 100 | 100 | 100 | 0.66s | 100 |
| `/work` | 99 | 100 | 100 | 100 | 1.62s | 0ms | 100 | 100 | 100 | 100 | 0.72s | 100 |
| `/work/buefy` | 99 | 100 | 100 | 100 | 1.63s | 0ms | 100 | 100 | 100 | 100 | 0.66s | 100 |
| `/about` | 99 | 100 | 100 | 100 | 1.55s | 0ms | 100 | 100 | 100 | 100 | 0.60s | 100 |
| `/contact` | 96 | 100 | 100 | 100 | 1.56s | 215ms | 100 | 100 | 100 | 100 | 0.63s | 100 |
| `/blog/buefy-migration` | 99 | 100 | 100 | 100 | 1.57s | 14ms | 100 | 100 | 100 | 100 | 0.62s | 100 |

CLS is 0.000 on mobile and 0.002 on desktop for every page. No weighted Accessibility, Best Practices or SEO audit failed in any of the 72 runs.

**Against the run 1 baseline (mobile medians, the five pages measured in both):**

| Page | Perf | A11y | BP | SEO | LCP |
|---|---|---|---|---|---|
| `/` | 99 -> 99 | 94 -> 100 | 100 -> 100 | 100 -> 100 | 1.60s -> 1.77s |
| `/services/web-development` | 99 -> 99 | 93 -> 100 | 100 -> 100 | 100 -> 100 | 1.54s -> 1.71s |
| `/work/buefy` | 99 -> 99 | 93 -> 100 | 100 -> 100 | 100 -> 100 | 1.53s -> 1.63s |
| `/contact` | 100 -> 96 | 94 -> 100 | 100 -> 100 | 100 -> 100 | 1.53s -> 1.56s |
| `/blog/buefy-migration` | 99 -> 99 | 89 -> 100 | 100 -> 100 | 100 -> 100 | 1.58s -> 1.57s |

Accessibility reached the target on every page. LCP is 0.1 to 0.2s higher on three pages, and `/contact` Performance dropped from 100 to 96 (TBT 215ms median); every page is still above the 95 target. Not verified: whether that comes from the analytics beacon, which now loads on every page, or from run-to-run variance. Run 1 measured `/contact` before the beacon existed. Lighthouse's remaining opportunities are the same as before: unused CSS (about 73 KiB, mostly Buefy) and unused JavaScript (about 160 KiB).

**Expected risks to Performance:**
- The Buefy CSS size.

## 4a. Final production audit (2026-12-07)

Everything in this section was executed against https://wesdevpro.com on 2026-12-07. Results are split into verified, assumed and outstanding.

**Defects found and fixed during the audit (all deployed and re-verified):**

| Defect | Evidence | Fix | Commit |
|---|---|---|---|
| Every page except `/` answered with a 301 to a trailing-slash copy (`/about` -> `/about/`). Every canonical, sitemap entry and internal link went through a redirect. | `curl -I` on production and on the `.netlify.app` URL; `check:preview` had passed because it followed redirects | Nitro `autoSubfolderIndex: false`: pages are written as `about.html`, so `/about` is a 200 and `/about/` redirects to `/about` | `9787f16` |
| `/blog/introduction-post` returned 404 instead of redirecting to `/about` | `curl -I` | Moved from `netlify.toml` to routeRules. Netlify reads `_redirects` first, and its `/* /404.html 404` catch-all matched before the toml rule | `9787f16` |
| Contact form fields had no focus ring, only a 1px border color change | Keyboard probe: 9 of 30 focus stops on `/contact` had no outline or shadow | Restored the 2px ring on `.input`, `.textarea` and `.select select`. Bulma's `outline: none` had outranked the global rule | `b2d407b` |
| `check:preview` couldn't catch the first two defects | It followed redirects | It now requires a direct 200 per page and checks `/blog/introduction-post` and `/about/` | `9787f16` |

**Verified:**

| Check | Method | Result |
|---|---|---|
| Lighthouse, 8 pages, mobile and desktop, 3 runs each | Section 4, run 3 | All four categories at or above target; Accessibility 100 everywhere |
| Accessibility in both themes | Lighthouse, dark forced, 3 runs per page | 100 on all 8 pages in light and dark |
| Analytics beacon loads exactly once | Headless Chrome with the Network domain on all 13 sitemap pages, cache disabled | One `<script>` tag in the HTML, one `beacon.min.js` request (200) per page, no second injected copy |
| Beacon submits RUM data | Same probe | `POST https://cloudflareinsights.com/cdn-cgi/rum` returned 204 on all 13 pages (after a 200 preflight) |
| Console errors, failed requests, CSP violations | Same probe | 0 on all 13 pages |
| Security headers | `curl -I /` | HSTS (1 year, subdomains), enforced CSP, `nosniff`, `DENY`, `strict-origin-when-cross-origin`, Permissions-Policy, COOP `same-origin` |
| Canonical URLs | HTML of all 13 pages | One canonical each, absolute, slashless, equal to the URL served |
| Sitemap and robots.txt | Fetched | 13 URLs, all answer 200 directly; robots allows all and points to the sitemap |
| Structured data | Parsed every JSON-LD block on 13 pages | All valid JSON. WebSite plus Organization/ProfessionalService on every page; Person on `/about`; Service, FAQPage and BreadcrumbList on service pages; BlogPosting and BreadcrumbList on the post; BreadcrumbList on case studies. Not run through Google's Rich Results Test |
| Redirects | `curl -I` | `/projects`, `/projects/wesdevpro.com`, `/projects/buefy`, `/blog/introduction-post` and trailing-slash URLs all 301 to the right target; `http://` 301s to `https://`; unknown paths 404 |
| Social metadata | HTML of all 13 pages | `og:title`, `og:description`, `og:image` (absolute https), `og:url` (matches canonical), `og:type`, `twitter:card` and `description` present once each. No `twitter:title`, `twitter:description` or `twitter:image`; X falls back to the `og:` tags, so this isn't a defect |
| Broken internal links | Crawled every `href` on 13 pages, no redirect following | 18 internal URLs, all 200. Plus all 36 same-origin and avatar assets 200 |
| Keyboard navigation and focus | Headless Chrome, Tab key events: 45 stops on `/`, 30 on `/contact` | Skip link is the first stop and moves focus to `#main-content`. After the fix, every stop has a visible indicator |
| Reduced motion | Emulated `prefers-reduced-motion: reduce`, computed styles on `/`, `/contact`, `/work/buefy` | No CSS animations in either mode, `scroll-behavior: auto`. Transforms (card lift, button press, nav underline) are turned off. Color and border fades of 140 to 240ms remain; they aren't motion |
| Production runtime config | Rendered page config | `cfBeaconToken` is the expected token; no `google-site-verification` meta (expected if Search Console is verified by DNS) |

**Assumptions (not verified):**

- Netlify environment variables. The Netlify CLI isn't installed and the dashboard wasn't accessed. The rendered config only shows that `NUXT_PUBLIC_CF_BEACON_TOKEN` is unset or equal to the default.
- That Cloudflare is set to "Enable with JS Snippet installation". The probe saw no automatically injected second beacon, which is consistent with that setting.
- The automated crawler saw Cloudflare's email obfuscation link (`/cdn-cgi/l/email-protection`) on some pages. Chrome got plain `mailto:` links and no decode script. Real visitors appear to get plain links, but that wasn't tested on other browsers.

**Outstanding manual tasks (owner):**

- `www.wesdevpro.com` serves the full site with a 200 instead of redirecting to the apex. Every page's canonical points to the apex, so search impact is limited. Add a 301 in Netlify domain settings or a Cloudflare redirect rule.
- Confirm in the Cloudflare dashboard that visits appear, and that the setting is "Enable with JS Snippet installation".
- Check the Netlify environment variables in the UI: leave `NUXT_PUBLIC_CF_BEACON_TOKEN` unset, and set `NUXT_PUBLIC_GOOGLE_SITE_VERIFICATION` only if you verify by meta tag.
- Google Search Console: verify, submit the sitemap, and check that the former 301 pages get re-crawled.
- Rich Results Test, LinkedIn Post Inspector and a screen reader pass (NVDA). These need a person or a Google account.
- The manual matrix in section 3 (real devices, 320 to 1440px, touch, mail app on phone and desktop).

## 4b. Interaction, motion and touch series (2026-12-30)

Compares production at `6306de7` with the finished local branches. Everything ran on one Linux computer, before any deploy.

**Browser tests:** Chromium, Firefox and a phone-size Chromium pass. WebKit can't start on this computer, so its first run is in CI.

**Lighthouse 13, both builds in turn, five phone and three desktop runs per page.** The computer was busy (median load 9.4, median benchmark 1,795), so only 1 of 112 runs met the usual limits of load 8 and benchmark 2,200. The two builds had the same conditions, which makes the comparison fair, but repeat the absolute numbers on a quiet computer.

| Page | Phone performance | Phone LCP | Desktop performance |
|---|---|---|---|
| `/` | 100 → 100 | 1.50s → 1.50s | 100 → 100 |
| `/about` | 100 → 100 | 1.35s → 1.35s | 100 → 100 |
| `/contact` | 100 → 100 | 1.35s → 1.35s | 100 → 100 |
| `/services` | 100 → 100 | 1.50s → 1.50s | 100 → 100 |
| `/services/systems-integration` | 100 → 100 | 1.50s → 1.50s | 100 → 100 |
| `/work/buefy` | 97 → 96 | 2.40s → 2.48s | 100 → 100 |
| `/blog/buefy-migration` | 99 → 99 | 1.50s → 1.50s | 100 → 100 |

Accessibility, Best Practices and SEO were 100 in every run. CLS was 0.003 or less.

**Other measurements:**

| What | Before | After |
|---|---|---|
| Layout shift with fonts 1.2 seconds late, Buefy article at 1440px | 0.100 | 0.005 |
| Longest pause while changing page, processor slowed 4 times, median of 5 | 283ms | 117ms |
| JavaScript, compressed | 311,433 bytes | 312,901 bytes (+0.47%) |
| CSS, compressed | 56,467 bytes | 57,186 bytes (+1.27%) |

The CSS growth is the Inter stand-ins, the touch sizes, the large-text rules and the phone footer.

**Still to check:** WebKit in CI, a real iPhone and Android phone, the real spam check, field INP once Cloudflare has enough visits, and the manual tasks in section 4a.

## 4c. Design and wording series (2026-12-30)

Branches `docs/omarchy-agents` to `docs/design-system`, measured against production (`6306de7`).

| Check | Result |
|---|---|
| Lint, generate, `npm run check` | Pass, 14 pages, 0 problems |
| Browser tests: Chromium, Firefox, phone-size Chromium | 411 passed, 12 skipped because they don't apply to that browser, 0 failed |
| Sideways scroll | None at 16 widths from 320 to 3440px and three landscape phones |
| Browser text at 200% | Fits at 820 and 1440px. At 390px some pages are still wider than the screen |
| JavaScript, compressed | 311,433 to 317,141 bytes (+1.8%), of which Buefy 3.5.0 is about 1,700 |
| CSS, compressed | 56,467 to 57,777 bytes (+2.3%) |

Lighthouse, median of three runs per page and device. Another project was using the computer, so compare the columns and don't quote the absolute numbers.

| Page, phone | Performance | LCP |
|---|---|---|
| `/` | 100 to 100 | 1.50s to 1.50s |
| `/services` | 100 to 100 | 1.50s to 1.50s |
| `/services/web-development` | 99 to 99 | 1.65s to 1.65s |
| `/work/buefy` | 97 to 97 | 2.40s to 2.48s |
| `/work/imagine-land-works` | 98 to 97 | 2.33s to 2.40s |
| `/contact` | 100 to 100 | 1.35s to 1.35s |
| `/blog/buefy-migration` | 100 to 100 | 1.50s to 1.50s |

Desktop performance was 100 on every page. Accessibility, Best Practices and SEO were 100 in every run. CLS was 0.003 or less.

**Watch:** the two case studies load their main picture about 0.07s later on a phone. `/work/buefy` is close to the 2.5s limit.

## 5. Structured data and headers

| Check | Tool | Result |
|---|---|---|
| JSON-LD on `/`, `/about`, a service page, `/work/buefy`, a blog post | [Rich Results Test](https://search.google.com/test/rich-results) and [Schema validator](https://validator.schema.org/) | Owner to run. JSON validity and types verified in 4a |
| Security headers | [securityheaders.com](https://securityheaders.com) | Owner to run. Headers verified with `curl` in 4a |
| CSP violations (enforced) | Headless Chrome on all 13 pages | 0 (section 4a) |
| Social preview | LinkedIn Post Inspector on `/` | Owner to run. Tags verified in 4a |

## 6. Known gaps

- No unit tests. Browser tests cover behavior (`npm run test:e2e`), and `npm run check` covers the structural rules.
- Real-user Core Web Vitals need Cloudflare analytics enabled and enough traffic.
