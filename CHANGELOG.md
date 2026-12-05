# Changelog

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
