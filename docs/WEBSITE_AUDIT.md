# wesdevpro.com Website Audit

**Date:** 2026-12-05
**Scope:** the repository at commit `61622d3`, plus the live site at https://wesdevpro.com (desktop text review).
**Author:** Claude Code, for Wesley Ford.

This audit records what the site looked like **before** the December 2026 transformation work, why each issue matters, and what was done about it. For the order of the work and the remaining steps, see [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md).

Severity scale:
- **Critical:** loses business or misleads visitors today.
- **High:** materially limits conversions or search visibility.
- **Medium:** quality, consistency, or maintainability.
- **Low:** polish.

## 1. Stack and architecture (baseline)

| Area | Finding |
|---|---|
| Framework | Nuxt 4.4, Vue 3.5, vue-router 5. Everything lives under `src/`: app code in `src/app/`, config in `src/`. |
| UI | Buefy 3 and Bulma 1, with a custom token layer (`tokens.css`, 550 lines) and a recipe layer (`styles.css`, 760 lines). The `wesdevpro-style` skill documents the system. |
| Content | Nuxt Content v3 collections for `blog` (2 posts), `work` (3 entries, 1 offline), `services` (3 entries) and `authors`. |
| Build and deploy | `nuxt generate` with the `netlify-static` preset, on Netlify's free tier. `routeRules` redirects are emitted as real `_redirects` 301s. |
| Server | Prerendered JSON endpoints for an agent-discovery manifest (`/.well-known/mcp.json`, `/api/mcp/*`). There is no runtime backend. |
| CI | GitHub Actions runs `npm ci` and `npm run build` only. It runs no lint, no generate and no tests. (Now: lint, generate and `npm run check`.) |
| Tests | None. No test framework is installed. |
| Analytics | None. |
| Security headers | None. |

**Verdict:** the stack fits the business: static, cheap to host, fast, and maintainable by one person. There is no compelling reason to migrate. All changes stay inside it.

## 2. Findings

### Conversion

| # | Finding | Severity | Change made | Expected benefit |
|---|---|---|---|---|
| C1 | **The contact form discarded every inquiry.** It validated in the browser, showed "Thanks", and sent nothing (`contact.vue`). | Critical | The form now composes a labelled email and opens the visitor's email app, with a copy-to-clipboard fallback and an honest confirmation screen. A future Cloudflare Worker is marked with a TODO. | No more silently lost leads. |
| C2 | No email-format validation. Missing optional fields: website, service, timeline. | High | Added an email check, an optional website field, service (prefilled from `?service=`), and timeline. Only name, email and description are required. | Better-qualified inquiries without extra friction. |
| C3 | There were no service landing pages. `/services` was one page of anchored cards, and the homepage linked to fragments. | High | Added `/services/custom-software`, `/services/systems-integration` and `/services/web-development`, each with problems, deliverables, use cases, process, FAQ, related work and a service-specific CTA. | A page per buyer intent, and a page per search query. |
| C4 | The nav had no primary CTA, and Blog was only linked from the footer. | Medium | Added a "Start a Project" button to the nav and added Blog. Service pages are linked from the footer. | The CTA is one tap away on every page. |
| C5 | The homepage was thin: no problem framing, no "why me", no founder section, no hero visual. The process stopped at launch. | High | Restructured the homepage: hero with systems diagram, credentials, problems, services, illustrative automation examples, featured work, why work with me, founder, a 6-step process, and the closing CTA. | Answers a buyer's questions in the order they ask them. |
| C6 | `/about` had no CTA. | Medium | Added "Start a Project". | Captures visitors who were persuaded by the founder story. |

### Credibility and claims

| # | Finding | Severity | Change made | Expected benefit |
|---|---|---|---|---|
| T1 | **The Buefy statistic was wrong and stale.** "2.8M downloads, all-time" was dated Sep 7, 2025, and the npm API caps a single query at 18 months, so it was one window, not the total. The 28-day figure had no date. | Critical | Re-measured from the npm downloads API by summing 18-month windows: **19.7M all-time and 1.97M in the past 12 months, as of 2026-12-04**. The measurement date and source are now stored in frontmatter (`stat.asOf`, `stat.source`) and always shown. A caveat explains that installs are not developers. | An accurate, checkable claim with a date. |
| T2 | The Buefy "Stack" row showed topic tags (`open-source, migration`) as technologies. | Low | Added a `stack` field, verified against `buefy/buefy` `package.json`: Vue 3, TypeScript, Bulma, Sass, Rollup, Vitest. | Accurate case-study metadata. |
| T3 | The "Software Architecture Foundations certified" claim names no issuer or date. | Medium | Left as is, with a `TODO(wesley)` to add the issuer. Not repeated on the homepage. | Avoids amplifying an unverifiable claim. |
| T4 | The Imagine Land Works case study is about 150 words, with no screenshots, date or outcomes. | High | Restructured to the case-study template. Missing facts are listed as hidden TODO prompts, and nothing was invented. | Ready to fill in. It is still the biggest content gap (see section 4). |

### SEO

| # | Finding | Severity | Change made | Expected benefit |
|---|---|---|---|---|
| S1 | There was no WebSite or Organization schema, and `site.name` was unset. | High | Added a global `@graph` in `app.vue` (WebSite plus Organization/ProfessionalService) and set `site.name` and `site.description`. Person, Service, BlogPosting and Breadcrumb schema now reference it by `@id`. | Consistent entity data for search engines. |
| S2 | `og:image` values were site-relative paths, which social scrapers ignore. | High | Made every `og:image` absolute and added `og:url` and `og:site_name` globally. | Correct link previews on LinkedIn, Slack and other sites. |
| S3 | BlogPosting used a relative image and had no `dateModified` or publisher. | Medium | Fixed. Added optional `updated` and `category` frontmatter. | Eligible for article rich results. |
| S4 | The MCP manifest listed the offline BlueBird page and omitted services. | Medium | It now filters `offline` entries and includes services. | No dead URLs advertised to agents. |
| S5 | Titles were generic or long, for example "AI Tools and Automation for Small Businesses". | Medium | Wrote unique titles of about 60 characters or fewer, and descriptions of 170 characters or fewer, per page. | Better snippets and relevance. |
| S6 | Every page uses one shared OG image. | Low | Open. Needs per-page social images (see section 4). | |

### Performance

| # | Finding | Severity | Change made | Expected benefit |
|---|---|---|---|---|
| P1 | Google Fonts loaded twice: via `<link>` and via a render-blocking `@import` in `tokens.css`. | High | Removed the `@import`. | One fewer blocking request on every page. |
| P2 | Fonts are third-party (Google). | Medium | Self-hosted (2026-12-05): one variable Latin WOFF2 per family in `public/fonts/` (about 105 KB total), with OFL texts included, preloaded, and `@font-face` in `tokens.css`. Google origins removed from the CSP and the privacy notice. | Two fewer third-party connections per page, and one less data disclosure. |
| P3 | The headshot is a 408×408 PNG of 270 KB, used on `/about` and now on `/`. | Medium | Removed from the site entirely at the owner's request (2026-12-07). The founder section and `/about` are text only. | About 270 KB less on `/` and `/about`. |
| P4 | `_nuxt` assets had no long-cache header. | Low | Added `Cache-Control: immutable` for `/_nuxt/*`. | Faster repeat visits. |

### Accessibility

| # | Finding | Severity | Change made |
|---|---|---|---|
| A1 | Case-study cards had two links to the same page (image and title), so screen readers and keyboard users hit each one twice. | Medium | The image link is now out of the tab order and hidden from assistive technology. |
| A2 | The contact form's errors were already accessible (`aria-invalid` and a focused summary). | n/a | Preserved and extended to the new email-format error. Added a hint for the description field. |
| A3 | The new tabs component needs keyboard support. | n/a | Built to the WAI-ARIA tabs pattern: roving tabindex, arrow keys, and Home/End. |
| A4 | The nav CTA and tabs needed touch targets. | n/a | Both have a minimum height of 44px. |

### Security and privacy

| # | Finding | Severity | Change made |
|---|---|---|---|
| X1 | There were no security headers. | High | Added HSTS, nosniff, `X-Frame-Options: DENY`, Referrer-Policy, Permissions-Policy and COOP in `netlify.toml`. |
| X2 | There was no CSP. | Medium | Shipped Report-Only first, then **enforced on 2026-12-07** after a headless-Chrome probe of every page and client-side navigation found zero violations. |
| X3 | There was no privacy notice, and analytics are now planned. | Medium | Added `/privacy`, which describes Cloudflare Web Analytics (cookieless), Netlify logs, Google Fonts and the mailto form. |
| X4 | Secrets: none are in the repo. The analytics token is read from an env var at build time. | n/a | n/a |
| X5 | Dependabot reports critical, high, moderate and low alerts in transitive npm dependencies, plus `nuxt` itself. The production exposure is minimal (static site, no server), but Windows command-injection issues affect the dev machine. | High | **Resolved locally (2026-12-05):** 41 findings down to 3 through in-major upgrades (Nuxt 4.7.1), two scoped overrides and removing `better-sqlite3`. The remaining 3 (`zod`, `tar`) are dismissed with evidence in IMPLEMENTATION_PLAN.md, Phase 6 Part A. |

### Consistency and maintainability

| # | Finding | Severity | Change made |
|---|---|---|---|
| M1 | `.reveal` CSS was never triggered (dead code). | Low | Removed. |
| M2 | `HomeOpenSource` duplicated content now covered by credentials and featured work. | Low | Removed. |
| M3 | Em dashes appeared in visitor-facing copy, against the brief's house style. | Low | Removed from rendered copy, and `npm run check` now fails on them. |
| M4 | The two docs disagree on banned words (`voice.md` allows "clear" and "dependable"; the docs prompt bans them). | Low | Reconciled in BRAND_GUIDELINES.md: the stricter list wins. |
| M5 | The writing skill referenced deleted files and paths. | Low | Updated, and the "no em dashes, no invented commitments" rule was added. |
| M6 | CI didn't lint or generate. | Medium | Added lint, generate and `npm run check` steps. |
| M7 | `src/dist/` holds a stale August build, including old `projects/*` HTML. | Low | Resolved: `dist/` was regenerated on 2026-12-05 (Nuxt 4.7.1). |

## 3. Features preserved

These still work as before:
- The token design system and both themes.
- The color-mode toggle.
- The `/projects` 301 redirects.
- The offline-entry mechanism.
- The case-study "next" navigation.
- Blog author cards.
- The MCP manifest.
- Accessible form errors.
- The Buefy theming pipeline.
- The netlify-static preset.

## 4. Open issues

Ordered by business impact.

1. **Imagine Land Works case study content.** It needs screenshots, a date, the stack, the approach and implementation, and any measured outcome (owner).
2. **Contact delivery.** Mailto depends on the visitor having an email app. The Cloudflare Worker with Turnstile is the planned upgrade (owner decision, already noted).
3. **Pricing.** Starting prices or ranges are still undecided, and the pricing FAQ is held back (owner).
4. **Per-page OG images,** at least for the home, service and case-study pages.
5. ~~Self-host fonts and fix the headshot weight.~~ Done 2026-12-07 (fonts self-hosted, headshot removed).
6. **Enforce the CSP** after the Report-Only check. Script hashes aren't practical, because Nuxt writes page-specific inline scripts, so `'unsafe-inline'` stays (see QA_REPORT.md, section 2a).
7. **Lighthouse and Core Web Vitals baselines.** Not yet run; see QA_REPORT.md.
9. **Check the `/projects` redirect on the deploy preview.** A prerendered stub may shadow the `_redirects` 301 (QA_REPORT.md, section 2a).
8. **Google Business Profile and directory listings** (Clutch, BBB). These are off-site, but they dominate local results (see SEO_STRATEGY.md).
