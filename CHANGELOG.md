# Changelog

## Unreleased: final production audit (2026-12-07)

Results are in `docs/QA_REPORT.md`, sections 4 (run 3) and 4a.

- **Lighthouse on production, 8 pages, median of 3:**
  - Mobile: Performance 96 to 99, Accessibility, Best Practices and SEO 100.
  - Desktop: 100 in every category.
  - Dark theme: Accessibility 100 on every page.
- **Pages answer 200 at their canonical URL.** Before this, every page except `/` sent a 301 to a trailing-slash copy, because Netlify redirects `folder/index.html`. Pages are now prerendered as `name.html` (`autoSubfolderIndex: false`).
- **`/blog/introduction-post` redirects to `/about` again.** The rule moved from `netlify.toml` to routeRules: `_redirects`' 404 catch-all had matched first. The redundant `netlify.toml` redirects are gone.
- **The contact form's fields show the focus ring.** Bulma's `outline: none` had hidden it.
- **`check:preview`** now fails a page that redirects instead of answering 200, and checks the two redirects above.
- **Verified:**
  - On all 13 pages, the analytics beacon loads once and posts RUM data (204).
  - No console errors, failed requests or CSP violations.
  - Security headers, canonicals, sitemap, robots.txt, JSON-LD, redirects, social tags and internal links.

## Unreleased: accessibility fixes and analytics (2026-12-07)

- **Lighthouse accessibility is 100 on 8 pages in both themes** (local build). Production scored 89 to 94 before these fixes; details in `docs/QA_REPORT.md` section 4.
  - Muted text darkened (light `#585C62`, dark `#B8BCC0`) to reach 4.5:1 on every surface.
  - Teal band text is no longer dimmed.
  - Links use the brand link color again. Bulma's `a` rule loaded later and had been overriding it with its default blue. The dark link token is now `#5CC8DA`.
  - Links inside running text are underlined.
  - AuthorCard links meet the 24px target size.
- **Cloudflare Web Analytics is on.** The public site token is the `cfBeaconToken` default in `nuxt.config.ts`, so the beacon renders on every page. Cloudflare must stay on "Enable with JS Snippet installation" to avoid double counting.

## Unreleased: launch checks (2026-12-07)

- **CSP enforced.** `netlify.toml` now sends `Content-Security-Policy` instead of `-Report-Only`. A headless-Chrome probe found zero violations, on production (report-only) and on a local build served with the enforced header. It covered every page and client-side navigation between the blog, work and service pages, which loads Nuxt Content's SQLite WASM.
- **The contact form now renders on the server.** Inside Nuxt's server render, Buefy's `b-field`, `b-input` and `b-select` came out as empty comments, so the prerendered `/contact` had no fields (only the submit button), and production logged "Hydration completed but contains mismatches".
  - The form now uses the same Bulma markup natively. The IDs, names, `autocomplete`, ARIA wiring and `?service=` prefill are unchanged.
  - The needs hint states the 1,500-character limit, since Buefy's counter is gone.
  - Verified: 9 controls in the prerendered HTML, no hydration warnings.

## Unreleased: dependency security, final pass (2026-12-07)

- **`npm audit` reports 0 vulnerabilities.** The last two alerts are fixed with overrides instead of dismissed:
  - `zod` `^4.6.6`: `@nuxt/content` 3.17 supports zod 4 natively.
  - `@mapbox/node-pre-gyp` > `tar` `^8.0.2`: the build never loads `tar`.
- **`/projects` redirects, actually fixed:** production still returned `301 -> /projects/` and then a 200 meta-refresh stub, even with forced rules, because the prerendered `dist/projects/` folder triggered Netlify's trailing-slash handling first. Their routeRules now set `prerender: false`, so no stub is generated and `_redirects` serves the 301 to `/work`.
- **CI:** `actions/checkout` and `actions/setup-node` moved from v4 to v7 (the closed Dependabot PRs #34 and #35).

## Unreleased: compliance and privacy audit (2026-12-07)

The audit, the owner questionnaire and the unpublished legal drafts are in `docs/compliance/` (start with `AUDIT_REPORT.md`).
- **Guard against trackers:** `npm run check` now fails a page that does any of these:
  - loads from a third-party host other than the Cloudflare analytics beacon or GitHub avatars
  - contains a known tracking or advertising script
  - has no link to `/privacy`
  
  The site needs no cookie banner only while this holds.
- **License notices:** the Font Awesome license now ships with its webfonts in `public/fonts/licenses/`. `/third-party-notices.txt` lists the open-source software sent to browsers, because minification strips the license comments.
- **Contact form:** the submit hint links to the privacy notice.

## Unreleased: deployment-readiness prep (2026-12-05)

### Security
- **The npm audit dropped from 41 vulnerabilities (4 critical) to 3 high, each dismissed with evidence** in `docs/IMPLEMENTATION_PLAN.md`, Phase 6 Part A.
- **Upgrades within the current major versions:**
  - `nuxt` 4.7.1, `@nuxt/content` 3.17.0, `vue` 3.5.47, `vue-router` 5.6.1
  - `@nuxtjs/color-mode` 4.2.0, `@nuxtjs/robots` 6.2.4, `@nuxtjs/sitemap` 8.6.2
  - `eslint` 10.16.0, `sass` 1.108.2
  - plus `npm update`
- **Overrides:** `engine.io-client` uses `ws` `^8.23.0`; `readdir-glob` uses `minimatch` `^11.0.10`.
- **Native SQLite:** removed `better-sqlite3` in favor of Nuxt Content's native connector (`node:sqlite`).

### Performance and privacy
- **Headshot removed:** the photo is gone from the homepage founder section and `/about`, at the owner's request. Both are now text only. This saves about 270 KB.
- **Self-hosted fonts:** Space Grotesk, Inter and Inconsolata, one variable Latin WOFF2 each (about 105 KB total), preloaded, with OFL license texts in `public/fonts/licenses/`.
  - The Google Fonts `<link>` and preconnects are gone.
  - `fonts.googleapis.com` and `fonts.gstatic.com` were removed from the CSP.
  - `/privacy` now says fonts are served from this site, and names the GitHub avatar images on blog posts.

### Content
- **Removed the "Life and Mission of wesdevpro" post.** It duplicated `/about`, described the day job in detail and hardcoded an email address. `/blog/introduction-post` now 301s to `/about`.
- **Rewrote "Migrating Buefy from Vue 2 to Vue 3"** to the writing skill's rules, and corrected it against the Buefy repository:
  - The components still use the Options API inside `defineComponent`; they were not refactored to the Composition API.
  - Testing is Vitest only, not Playwright.
  - The unsourced "about 30% faster" claim was removed, with a `TODO(wesley)` in the frontmatter.
  - It now opens with Vue 2's end-of-life date and cites the dated npm install figure.
  - It ends with links to the custom software service and the Buefy case study.

### Fixed
- **`/projects` redirects:** in production, `/projects`, `/projects/buefy` and `/projects/wesdevpro.com` served the meta-refresh stub pages instead of 301s, because Netlify doesn't apply an unforced redirect when a file exists at the path. `netlify.toml` now has `force = true` redirects for them.
- **`Permissions-Policy`:** removed `interest-cohort` (Google's retired FLoC proposal), which Chrome logs as an unrecognized feature.

### Added
- **`npm run check:preview -- <url>`** (`scripts/check-preview.mjs`): a zero-dependency, read-only check of a deployed site.
- **`.github/dependabot.yml`:**
  - weekly npm updates for `/src`, with minor and patch updates grouped into one PR
  - monthly GitHub Actions updates

### Changed
- `ProblemItem` moved from `ProblemSolutionList.vue` to `app/types/problem.ts`, so no file imports a type from a `.vue` file.

## Unreleased: growth pass (2026-12-05)

The brief's Phase 4: measurement and SEO gaps that need no accounts or npm.

### Added
- **Contact attribution:** an optional "How did you hear about me?" field, plus a `Came from:` line in the composed email (the previous in-site page, the external referrer host, or `utm_source`). The visitor sees both before sending. `/privacy` was updated to say so.
- **`docs/inquiry-log-template.csv`**, for the monthly measurement review.
- **Google Search Console tag verification**, rendered only when `NUXT_PUBLIC_GOOGLE_SITE_VERIFICATION` is set. DNS verification is still preferred.
- **`public/images/logo.png`:** an unmodified copy of the approved diamond mark, now used as the Organization schema logo. Google ignores SVG logos there.
- **Global `og:type: website` and `og:locale`.** Blog posts still override `og:type` with `article`.
- **Blog categories:** `buefy-migration` is "Open source", `introduction-post` is "Behind the build".

### Changed
- The blog post header shows the category instead of a "N topics" count.
- The blog index intro and meta description now address small business readers as well as developers.

## Unreleased: conversion pass (2026-12-05)

The brief's Phase 3: removing dead ends from the visitor journey.

### Added
- **Mobile nav CTA:** on touch screens, "Start a Project" now sits in the always-visible brand bar next to the burger, instead of hidden inside the collapsed menu (`NavBar.vue`, plus a burger-margin rule in `styles.css`).
- **`NextStepPanel.vue`:** a closing call to action with related service links and a contact link that preselects the service when exactly one applies.
  - **Case studies:** replaces the one-line "Get in touch". Related services come from each service's `relatedWork` list.
  - **Blog posts:** previously had no CTA. Related services come from the post's `category`.
- **Closing `ContactHero` band** on `/work` and `/blog`, which previously ended with no next step.
- **Prompt under the homepage automation examples**, linking to systems integration and to the contact form with that service preselected.

### Changed
- Removed Imagine Land Works from systems integration's `relatedWork`. It's a website project, and listing it there implied integration work the case study doesn't show.

## Unreleased: foundation pass (2026-12-05)

The brief's Phase 2: consolidating the design system and shared code. No visual redesign; the pages should look the same, except for the new visible breadcrumbs.

### Added
- **`.label` and `.label--accent`:** a global mono metadata label class in `styles.css`. It replaces 9 scoped copies of the same rule (ProblemSolutionList, HomeProof, HomeFeaturedWork, HomeAutomationDemos, ServiceCard, ProofStat, contact).
- **`Breadcrumbs.vue`:** a visible breadcrumb trail plus generated `BreadcrumbList` schema. Now on service pages and, for the first time visibly, on case studies and blog posts.
- **`app/utils/site.ts`:** `SITE_URL`, `DEFAULT_OG_IMAGE`, `absoluteUrl()`, `formatDate()`. It replaces 5 local date formatters and about 20 hardcoded domain strings.
- **`app/composables/useContent.ts`:** `useServices()` and `useVisibleWork()`. They replace 7 separate query-filter-sort blocks.
- **`SectionHeader`:** a `titleId` prop.

### Changed
- `HomeProof` uses `SectionHeader` instead of hand-rolled eyebrow and heading markup.
- Hand-written `BreadcrumbList` JSON-LD was removed from the services index, service, work and blog pages. Each detail page now gets it from `Breadcrumbs`; the services index has no breadcrumb schema, since it's a single level.
- The `ServiceCard` label is now "Scoped Separately", in Title Case to match the other labels.
- `nuxt` skill and BRAND_GUIDELINES.md: document the shared utils, composables, `.label` and `Breadcrumbs`.

## Unreleased: website transformation (2026-12-05)

The full rationale is in `docs/WEBSITE_AUDIT.md`, and the status and the steps left for the owner are in `docs/IMPLEMENTATION_PLAN.md`.

### Added
- **Service landing pages:** `/services/custom-software`, `/services/systems-integration` and `/services/web-development` (`src/app/pages/services/[slug].vue`). Each has problems, deliverables, use cases, process, FAQ, related work, and Service, FAQPage and Breadcrumb schema.
- **Homepage sections:**
  - Credentials (`HomeProof`, rewritten)
  - Problems (`HomeProblems`)
  - Illustrative automation examples (`HomeAutomationDemos`, accessible tabs, simulated data)
  - Why work with me (`HomeWhyMe`)
  - Founder (`HomeFounder`)
  - Hero systems diagram (`SystemsDiagram`)
- **Shared component:** `ProblemSolutionList`.
- **`/privacy` page**, linked from the footer.
- **Contact form:** website, service (prefilled from `?service=`) and timeline fields; email-format validation; mailto handoff with a copy-to-clipboard fallback.
- **Cloudflare Web Analytics:** wired in, rendered only when `NUXT_PUBLIC_CF_BEACON_TOKEN` is set.
- **Global structured data** (`WebSite` and `Organization`/`ProfessionalService`) in `app.vue`; `og:url` and `og:site_name`.
- **Security headers** and a Report-Only CSP in `netlify.toml`, plus a long-cache rule for `/_nuxt/*`.
- **`npm run check`** (`src/scripts/check-dist.mjs`): zero-dependency checks on the generated HTML.
- **CI:** lint, generate and check steps.
- **Docs:** `docs/WEBSITE_AUDIT.md`, `IMPLEMENTATION_PLAN.md`, `BRAND_GUIDELINES.md`, `SEO_STRATEGY.md`, `CONTENT_ROADMAP.md`, `BUSINESS_GROWTH_ROADMAP.md`, `QA_REPORT.md`, `CASE_STUDY_TEMPLATE.md`.
- **Content schema:**
  - services: `headline`, `summary`, `seoTitle`, `problems`, `useCases`, `faq`, `relatedWork`
  - work: `stack`, `stat.asOf`, `stat.source`, `secondaryStat`
  - blog: `category`, `updated`

### Changed
- **Homepage hero:** leads with software and automation, with "Start a Project" and "Explore My Work" CTAs.
- **Buefy statistics:** re-measured as 19.7M all-time and 1.97M in the past 12 months, as of 2026-12-04, from the npm registry. The old "2.8M all-time" was a single 18-month window.
- **Buefy case study:** rewritten to the template, with a verified stack.
- **Imagine Land Works case study:** restructured, with TODO prompts for the missing facts.
- **Services content:** `website-design-and-build.md` is now `web-development.md`, and `cloud-and-systems-integration.md` is now `systems-integration.md`. Added `custom-software.md`. `/services` is now an overview page with a "Where AI Fits" section.
- **Process:** 4 steps became 6 (discovery through handover).
- **Navigation:**
  - Nav: Blog added, and a "Start a Project" button replaces the Contact link.
  - Footer: links to each service page.
- **`ContactHero`:** title, subtitle and link are now props.
- **`CaseStudyCard`:** a `titleTag` prop, and the duplicate image link is removed from the tab order and the accessibility tree.
- **Page metadata:**
  - Titles and descriptions rewritten per page.
  - All `og:image` URLs are now absolute.
  - BlogPosting schema now has an absolute image, `dateModified` and a publisher.
- **MCP manifest:** excludes offline work entries and includes services.
- **`/about`:** subtitle aligned with the new positioning, a CTA added, Person schema given an `@id`, and a certification-issuer TODO.
- **Skills:**
  - `writing`: no em dashes, no invented commitments, and fixed paths.
  - `seo`: absolute OG images and the schema map.

### Removed
- `content/services/ai-tooling-integration.md`. AI is now part of the other services.
- `HomeOpenSource.vue`, now covered by the credentials and featured-work sections.
- The duplicate Google Fonts `@import` in `tokens.css`.
- The dead `.reveal` CSS.
- Em dashes from visitor-facing copy.
