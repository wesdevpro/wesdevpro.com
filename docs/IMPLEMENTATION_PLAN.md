# Implementation Plan

**Started:** 2026-12-05. **Status:** phases 1 to 4 are implemented in code. Phases 5 and 6 need the owner to run the commands and checks below.

The findings behind each item are in [WEBSITE_AUDIT.md](WEBSITE_AUDIT.md), and the file-by-file record is in [../CHANGELOG.md](../CHANGELOG.md).

## Owner decisions this plan is built on (2026-12-05)

- **Contact:** a mailto handoff for now. A Cloudflare Worker may follow, and Netlify Forms was declined.
- **Service pages:** custom software, systems integration and web development. No AI page and no maintenance page. AI is a capability inside the other services, plus an illustrative-examples section.
- **Analytics:** Cloudflare Web Analytics, active only when `NUXT_PUBLIC_CF_BEACON_TOKEN` is set.
- **Voice:** first person.
- **Stack:** unchanged. No new dependencies and no test framework.

## Priority order

Ranked by business impact, then conversion, UX, technical quality, maintainability and cost.

| Priority | Work | Phase | Status |
|---|---|---|---|
| 1 | Stop losing inquiries (mailto contact flow) | 3 | Done |
| 2 | Correct the Buefy statistic and add its measurement date | 1 | Done |
| 3 | Service landing pages, plus homepage restructure | 3 | Done |
| 4 | Nav CTA and service-specific contact links | 2, 3 | Done |
| 5 | Structured data, absolute OG URLs, titles and descriptions | 4 | Done |
| 6 | Security headers, CSP Report-Only, privacy notice | 5 | Done (CSP needs enforcing later) |
| 7 | CI lint, generate and page checks | 5 | Done (unverified until the first run) |
| 8 | Brand, SEO, content and growth documentation | 1, 4 | Done |
| 9 | Imagine Land Works content and screenshots | 3 | **Blocked on owner** |
| 10 | Per-page OG images, self-hosted fonts, image optimization | 5 | Not started |
| 6a | Resolve Dependabot security alerts (dev and CI exposure first; then upgrades, overrides, documented dismissals) | 6 | **Done 2026-12-07: `npm audit` reports 0 vulnerabilities**, with no dismissals needed |
| 11 | Cloudflare Worker contact backend with Turnstile | future | Not started (owner decision pending) |

## Phases

### Phase 1: Discovery (done)
- Audited the repo and live site and wrote `WEBSITE_AUDIT.md`.
- Re-measured Buefy downloads from the npm API.
- Checked search intent for the target keywords (see SEO_STRATEGY.md).

### Phase 2: Foundation (done)
- Removed the duplicate font load and the dead `.reveal` CSS.
- Nav: Services, Work, About, Blog, plus a "Start a Project" button. The footer links each service page and `/privacy`.
- Rewrote `ContactHero` and `ProcessSection` (6 steps) as shared, configurable components.
- New shared components: `ProblemSolutionList` and `SystemsDiagram`. `CaseStudyCard` gained a `titleTag` prop.
- Wrote BRAND_GUIDELINES.md and updated the writing and seo skills.
- **Second foundation pass (consolidation):**
  - a global `.label` class
  - a `Breadcrumbs` component that generates its own schema
  - `app/utils/site.ts` (site URL, `absoluteUrl`, `formatDate`)
  - `app/composables/useContent.ts` (`useServices`, `useVisibleWork`)
  - a `SectionHeader` `titleId` prop

  This removed the duplicated label CSS, date formatters, domain strings, breadcrumb JSON-LD and collection queries.

### Phase 3: Conversion (done, except Imagine Land Works content)
- `services` schema: `headline`, `summary`, `seoTitle`, `problems`, `useCases`, `faq`, `relatedWork`.
- Pages: `pages/services/index.vue` and `pages/services/[slug].vue`.
- Homepage: hero, credentials, problems, services, automation examples, featured work, why work with me, founder, process, CTA.
- Contact: new fields, validation, mailto handoff and copy fallback.
- Case studies: Buefy rewritten to the template (about 780 words). Imagine Land Works restructured with TODO prompts.

**Second conversion pass:**
- mobile nav CTA outside the burger
- `NextStepPanel` on case studies and blog posts
- closing CTA bands on `/work` and `/blog`
- a prompt under the automation examples
- corrected the Imagine Land Works service mapping

### Phase 4: Growth (done)
- Global schema graph; Service, FAQPage and Breadcrumb schema on service pages; BlogPosting fixes.
- `site.name` and description, the analytics runtime config, and the prerender list.
- MCP manifest: offline filtering and services.
- `category` and `updated` blog frontmatter.
- SEO_STRATEGY.md (including the measurement plan), CONTENT_ROADMAP.md and BUSINESS_GROWTH_ROADMAP.md.

**Second growth pass:**
- contact attribution (an optional source field and a "Came from" line)
- an inquiry log template
- an env-driven Search Console tag
- a raster Organization logo
- default `og:type` and `og:locale`
- categories on the existing posts
- a repositioned blog index

### Phase 5: Quality assurance (owner to run)
Follow [QA_REPORT.md](QA_REPORT.md). In short:

```bash
cd src
rm -rf dist .output          # clear the stale August build
npm run lint
npm run generate
npm run check                # title, description, canonical, one h1, alt, no em dashes
npm run preview              # then walk through the manual checklist
```

### Phase 6: Deployment readiness

Phase 6 has two parts. **Part A (dependency security) must be finished before Part B (deploy).**

#### Part A: Dependency security (Dependabot alerts, 2026-12-05)

GitHub Dependabot reports alerts against `src/package-lock.json`: 4 critical, about 25 high, and the rest moderate or low. **Every one is transitive except `nuxt`**, the only direct dependency flagged. Goal: every alert is either fixed by an upgrade, or dismissed in GitHub with a written reason recorded in the table below. "Ignore it" is not an option.

**Exposure model.** The production site is static HTML, CSS and JS on Netlify. No Node server runs in production. That means:
- **Production runtime:** server-side Nuxt and Nitro issues (route-rule bypasses, server islands, SSR error exposure, `useHeadSafe` in islands) have nothing to act on, because nothing is rendered on request. The only code from these packages that reaches visitors' browsers is the Vue and Nuxt client bundle.
- **Developer machine and CI:** this is where the real risk is. Several issues are command or argument injection **on Windows** (cross-spawn, launch-editor, shell-quote), or dev-server problems (Vite `server.fs`, Nuxt devtools, simple-git, the Nitro dev bundle). Development happens on Windows and WSL, so these are fixed first even though they never reach visitors.

**Alert inventory, grouped by what pulls them in**

The lockfile's `prod` flag only means "not under devDependencies". Nuxt's build tooling counts as `prod` even though it never ships to visitors.

| Package (installed) | Severity | Pulled in by | Exposure | Planned fix |
|---|---|---|---|---|
| cross-spawn 7.0.6 | critical, high | eslint, execa, foreground-child, MCP client | Dev or CI on Windows | Upgrade the parents; override to the patched release if it is still 7.x |
| shell-quote 1.10.0 | critical | launch-editor (Nuxt devtools) | Dev | Override to the patched release |
| simple-git 3.36.0, @simple-git/argv-parser 1.1.1 | critical, high | @nuxt/devtools | Dev | Upgrade nuxt (which brings devtools); otherwise override |
| launch-editor 2.14.1 | high, moderate | @nuxt/devtools, vite | Dev on Windows | Same as above |
| vite 8.3.0 | moderate, low | @nuxt/vite-builder | Dev server | Upgrade nuxt; never expose the dev server (`dev:local` binds `0.0.0.0`, so only use it on a trusted network) |
| nuxt, @nuxt/nitro-server, @nuxt/vite-builder, @nuxt/schema 4.5.2 | moderate, low | **direct** | Mostly server-only (n/a for static); dev-server config exposure | Upgrade `nuxt` to the latest 4.x |
| devalue 5.9.2 | high, moderate, low | nuxt | Build-time serialization; client payload parsing | Upgrade nuxt; otherwise override |
| seroval 1.6.7 | high, moderate | @nuxt/vite-builder | Build or dev | Upgrade nuxt; otherwise override |
| undici 8.10.2 | high, moderate | nuxt | Build or dev (HTTP client) | Upgrade nuxt; otherwise override |
| ws 8.21.3 | high | @nuxt/devtools, engine.io-client | Dev | Override to the patched 8.x |
| node-forge 1.4.0 | high, moderate, low | listhen (Nuxt CLI and Nitro dev HTTPS) | Dev | Override to the patched 1.x |
| tar 7.5.22 | high, moderate | @mapbox/node-pre-gyp via @vercel/nft | Build | Override to the patched 7.x |
| source-map-js 1.2.1 | high | postcss, Vue compiler, css-tree | Build | Override to the patched 1.x |
| zod 3.25.76 (prod), 4.6.5 (dev) | high | @nuxt/content, robots, sitemap (3.x); MCP SDK (4.x) | Build-time content validation of our own files | Upgrade the parents; override within each major |
| @modelcontextprotocol/server and client 2.0.0 | high, moderate | @devframes/agentic via @eslint/config-inspector (@nuxt/eslint) | **Dev only**, never run as a server | Upgrade @nuxt/eslint; otherwise dismiss as "not used" (it's the ESLint config inspector's tooling) |
| minimatch 5.1.9, 9.0.9, 10.2.6; glob 10.5.0, 13.0.6 | moderate | eslint, @nuxt/content, @vercel/nft, archiver | Build or lint, with our own patterns only | Override within each major |
| fast-xml-parser 5.11.1 | moderate, low | sitemapd (@nuxtjs/sitemap) | Build, parsing our own sitemap | Upgrade @nuxtjs/sitemap; otherwise override |
| terser 5.51.2, serialize-javascript 7.1.1 | moderate, low | vite, @rollup/plugin-terser (nitropack) | Build | Override within the major |

**Steps (owner runs all npm commands; I prepare and review the changes)**

1. **Baseline.** Start after the lockfile fix (`npm ci` passes). In WSL, from `src/`, run `npm audit --json > ../docs/security/audit-before.json` and `npm ls --all > ../docs/security/tree-before.txt`. Record the alert counts here.
   - **Done 2026-12-05.** 41 vulnerabilities: 4 critical, 16 high, 20 moderate, 1 low. Files: `docs/security/audit-before.json`, `outdated-before.txt` and `tree-before.txt`.
   - **Fixed by the Nuxt upgrade (4.5.2 to 4.7.1):** `nuxt`, `@nuxt/nitro-server`, `@nuxt/schema` and `@nuxt/vite-builder`. All advisories are patched at 4.6.4 or below.
   - **Transitive, with a fix inside the existing ranges** (`fixAvailable: true`), expected to clear with `npm update`:
     - Critical: `cross-spawn`, `shell-quote`, `simple-git`, `@simple-git/argv-parser`.
     - Others: `vite`, `launch-editor`, `devalue`, `seroval`, `undici`, `node-forge`, `tar`, `source-map-js`, `terser`, `serialize-javascript`, `fast-xml-parser`, `glob`, `archiver` and family, `@modelcontextprotocol/*`, the `@typescript-eslint/*` chain and `eslint`.
   - **npm suggests `@nuxt/content@2.13.4`, a downgrade. Rejected.** Affected: `zod` (patched in 4.6.6), `ws` (8.23.0), `minimatch`, `socket.io-client` and `engine.io-client`. Re-check after `@nuxt/content` 3.17.0. If any remain, use same-major overrides only: `zod` `^4.6.6`, `ws` `^8.23.0`.
   - **`npm ls` reports `invalid: cac@7.0.0` and `commander@11.1.0`.** Harmless. Both are *optional* peer dependencies of `@bomb.sh/tab`, the Nuxt CLI's shell-completion helper. It uses `citty`, which matches. No action.
2. **Shrink the surface first** (each item is a reviewable, reversible change):
   - [ ] **Replace `better-sqlite3` with Node's built-in SQLite.** Nuxt Content v3 supports `content: { experimental: { sqliteConnector: 'native' } }` on Node 22.5 or newer, and Netlify already pins Node 22. This drops a native addon, and with it the Windows/WSL native-module mismatch seen in August. Verify the option against the installed `@nuxt/content` version before relying on it, then `npm uninstall better-sqlite3`. (2026-12-05: confirmed in `@nuxt/content` 3.16.0 `module.d.mts`, and set in `nuxt.config.ts`. npm 11 also blocked `better-sqlite3`'s install script. Remaining step: the owner runs `npm uninstall better-sqlite3`.)
   - [ ] Confirm that `@nuxt/devtools`, `@nuxt/eslint`'s config inspector and `listhen` are only exercised by `nuxt dev` and `eslint`. They can't be removed, because Nuxt and ESLint depend on them, but this justifies dismissing any residual dev-only alert that has no patch.
3. **Upgrade direct dependencies** to the latest release within their current major (no major bumps without a separate decision): `nuxt`, `@nuxt/content`, `@nuxtjs/sitemap`, `@nuxtjs/robots`, `@nuxtjs/color-mode`, `@nuxt/eslint`, `eslint`, `vue`, `vue-router`, `buefy`, `sass`.
   - Run `npm install <pkg>@^<current-major> ...`, then `npm update` to re-resolve transitive packages within their ranges. This alone should clear most alerts, since the majority are patch releases inside existing ranges.
4. **Re-audit.** For each remaining alert, open the advisory on GitHub and read its **"Patched versions"** field. Don't guess versions. Then:
   - If the patch is semver-compatible with the parent's declared range, add a scoped entry to `overrides` in `src/package.json`, for example `"overrides": { "node-forge": "^1.x.y" }`. Prefer nesting (`"listhen": { "node-forge": "..." }`) when only one parent needs it.
   - If the patch needs a major bump the parent doesn't allow, don't force it. Check whether a newer parent has adopted it. If none has and the exposure is dev-only or server-only, dismiss the alert in GitHub with the reason "Vulnerable code is not actually used" or "Risk is tolerable", and record it in the table below.
5. **Verify** with a clean install: `rm -rf node_modules && npm ci && npm run lint && npm run generate && npm run check && npm run preview`, then click through the QA matrix smoke rows.
   - Compare `dist/` against the pre-upgrade build: page count, `_redirects`, and `sitemap.xml`.
   - Run `npm audit` again, and save the output as `docs/security/audit-after.json`.
6. **Commit** the lockfile and `package.json` changes as one reviewable commit, `fix(deps): resolve Dependabot security alerts`. Its body lists the overrides and each one's advisory link. Push it, confirm CI is green, and confirm GitHub shows 0 open alerts or only documented dismissals.
7. **Keep it from recurring.** (Done 2026-12-05: `.github/dependabot.yml` added.) `.github/dependabot.yml` sets up weekly npm updates for `/src`, grouping minor and patch updates into one PR, plus monthly GitHub Actions updates. Remove each override once its parent ships the fix, so overrides don't silently pin old code.

**Steps 3 and 4 results (2026-12-05).**
- Direct upgrades plus `npm update` took the audit from 41 to **15** (9 moderate, 6 high, 0 critical). File: `docs/security/audit-after-upgrade.json`.
- Lint, generate and check all passed after the upgrade.
- The 15 come from four root packages.

**Overrides** in `src/package.json`. npm doesn't allow comments there, so the rationale lives here:

| Override | Advisory | Why it's safe | Remove when |
|---|---|---|---|
| `engine.io-client` > `ws` `^8.23.0` | [GHSA-37g9-w4hg-h9qr](https://github.com/advisories/GHSA-37g9-w4hg-h9qr), patched in 8.23.0 | Same major. `engine.io-client` pins `~8.21.0` even in its latest release (6.6.8). It reaches us via `socket.io-client`, which `@nuxt/content` uses for dev hot reload only. Clears `ws`, `engine.io-client` and `socket.io-client`. | `engine.io-client` allows `ws` 8.23 or newer |
| `readdir-glob` > `minimatch` `^11.0.10` | [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4) and GHSA-g3hv-75wg-m249, patched in 11.0.8 | Major bump for this one consumer. `readdir-glob` 4.0.0 itself moved to `minimatch` `^11.0.1`, so the API it uses works on 11. `archiver` 8 still pins `readdir-glob` `^3`. It clears the whole `nuxt`, `nitropack` and `archiver` chain (`archiver` zips deploy bundles for other presets, not `netlify-static`). | `archiver` depends on `readdir-glob` 4 |
| `zod` `^4.6.6` (global) | [GHSA-mrhx-c7xc-m3w5](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5), patched only in 4.6.6 | `@nuxt/content` declares `zod` `^3.25.76`, but 3.17 explicitly supports zod 4: it checks `schema.def ? "zod4" : "zod3"` and loads `zod/v4`. `content.config.ts` imports `z` from `zod` and uses only `object`, `string`, `array`, `enum`, `boolean`, `number`, `coerce` and `optional`, which are unchanged in v4. The sitemap and robots modules accept `zod >=3`. Generate re-parsed the content without errors. | `@nuxt/content` declares zod 4 |
| `@mapbox/node-pre-gyp` > `tar` `^8.0.2` | 22 node-tar advisories, patched in 8.0.0 and 8.0.2 | Major bump, but node-pre-gyp only loads `tar` inside its `install`, `package` and `testpackage` commands, which load only when one of them runs (`lib/node-pre-gyp.js`). `@vercel/nft` only calls its binary-locating `find`. So the build never loads `tar`. `tar` 8 needs Node 22 or later, which CI and Netlify already use. | node-pre-gyp depends on `tar` 8 |

Applying the overrides on 2026-12-05:
- `ws` resolved to 8.23.1.
- The `minimatch` override didn't apply at first: npm kept the existing nested lockfile entry `node_modules/readdir-glob/node_modules/minimatch` (10.2.6) and reported it as `invalid`. I removed that entry by hand, keeping CRLF line endings, so `npm install` can dedupe to the root `minimatch` 11.0.10.

**Update 2026-12-07:** with the `zod` and `tar` overrides, `npm audit` reports **0 vulnerabilities**. Lint, generate and check pass, and GitHub Actions moved to `checkout@v7` and `setup-node@v7`.

**Final audit, 2026-12-05** (`docs/security/audit-after.json`):
- **3 high, 0 critical, 0 moderate, 0 low**, down from 41: `zod`, `@nuxt/content` (flagged through `zod`) and `tar`. All three are in the dismissal table below.
- `npm audit` says `tar` has a non-breaking fix via `npm audit fix`, but `npm audit fix --dry-run` reported "up to date" and changed nothing. That confirms no compatible fix exists, so the dismissal stands.
- Generate and check passed after the overrides.

**Dismissal record.** Superseded on 2026-12-07: both rows below were resolved by the `zod` and `tar` overrides above, so nothing needs dismissing. They're kept for history.

| Alert | Package | Reason | Exposure evidence | Revisit when |
|---|---|---|---|---|
| [GHSA-mrhx-c7xc-m3w5](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5) | `zod` 3.25.76 (and `@nuxt/content`, flagged through it) | Risk is tolerable | It's only patched in zod 4.6.6, and `@nuxt/content` 3.x requires `zod` `^3.25.76`. Forcing v4 is a major change under the content schema. The advisory is memory exhaustion when validating oversized input. Here zod only validates the site's own Markdown frontmatter at build time (trusted, owner-written files). It isn't used on any request path, and the site has no server. | `@nuxt/content` supports zod 4, or zod backports a fix to 3.x |
| node-tar advisories (21, all patched in 8.0.2) | `tar` 7.5.24 | Vulnerable code is not actually used | The only consumer is `@mapbox/node-pre-gyp` (`^7.4.0`, unchanged in its latest release 2.0.3), pulled in by `@vercel/nft`. nft only uses it to *locate* native binaries (`@vercel/nft/out/analyze.js`). `tar` is loaded only by node-pre-gyp's `install`, `package` and `testpackage` commands, which never run here. No archive is ever extracted. | node-pre-gyp moves to tar 8 |

**Done when:** `npm ci`, lint, generate and check pass on a clean install; CI is green; and every Dependabot alert is either closed by the upgrade or dismissed with a matching row above.

#### Part B: Deploy


**Deployment status (2026-12-07):** Netlify publishes `main` straight to production, so pushing commit `2de7709` deployed phases 1 through 6A. From here on, push work to a branch and open a PR so Netlify builds a **deploy preview**. Run `npm run check:preview -- <preview URL>` on it, and merge to `main` only after approval.

**Pre-deploy checklist**

- [x] **Phase 6 Part A (dependency security) is done:** 0 open Dependabot alerts, or each dismissal is documented.
- [x] The Phase 5 commands all exit 0, and the results are recorded in QA_REPORT.md.
- [ ] Open a deploy preview (push a branch and let Netlify build it).
- [ ] Run `npm run check:preview -- <preview URL>`; every check passes. This covers the redirects (now forced in `netlify.toml`, because the prerendered stubs shadowed `_redirects` in production), headers, statuses, sitemap, fonts and caching.
- [ ] `sitemap.xml` lists the three service pages and `/privacy`, and does not list `/work/bluebird-theatre`.
- [x] (2026-12-07, headless-Chrome probe: zero violations; header now enforced) Open the console on every page, and navigate client-side between the blog and work pages. Note any CSP Report-Only violations, adjust the policy, then rename the header to `Content-Security-Policy`.
- [ ] Set `NUXT_PUBLIC_CF_BEACON_TOKEN` in Netlify's environment variables, redeploy, and confirm the beacon loads and Cloudflare shows visits.
- [ ] Verify the site in Google Search Console (DNS, or set `NUXT_PUBLIC_GOOGLE_SITE_VERIFICATION`) and submit `https://wesdevpro.com/sitemap.xml`.
- [ ] Send yourself a test inquiry through `/contact` on desktop and phone.
- [ ] Get owner approval to publish to production. **Nothing is deployed without it.**

**Rollback**
- Netlify keeps every deploy. Under Deploys, pick the previous production deploy and choose "Publish deploy", which takes effect immediately.
- In git, `git revert` the merge commit and push, and Netlify rebuilds from the reverted main.
- No database or server state exists, so a rollback has no data migration to undo.
