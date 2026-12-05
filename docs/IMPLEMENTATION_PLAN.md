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

### Phase 4: Growth (done)
- Global schema graph; Service, FAQPage and Breadcrumb schema on service pages; BlogPosting fixes.
- `site.name` and description, the analytics runtime config, and the prerender list.
- MCP manifest: offline filtering and services.
- `category` and `updated` blog frontmatter.
- SEO_STRATEGY.md (including the measurement plan), CONTENT_ROADMAP.md and BUSINESS_GROWTH_ROADMAP.md.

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

**Pre-deploy checklist**

- [ ] The Phase 5 commands all exit 0, and the results are recorded in QA_REPORT.md.
- [ ] Open a deploy preview (push a branch and let Netlify build it).
- [ ] In the preview, check `/_redirects` still contains the three `/projects` 301s, and that `/projects/buefy` lands on `/work/buefy`.
- [ ] `sitemap.xml` lists the three service pages and `/privacy`, and does not list `/work/bluebird-theatre`.
- [ ] Open the console on every page, and navigate client-side between the blog and work pages. Note any CSP Report-Only violations, adjust the policy, then rename the header to `Content-Security-Policy`.
- [ ] Set `NUXT_PUBLIC_CF_BEACON_TOKEN` in Netlify's environment variables, redeploy, and confirm the beacon loads and Cloudflare shows visits.
- [ ] Send yourself a test inquiry through `/contact` on desktop and phone.
- [ ] Get owner approval to publish to production. **Nothing is deployed without it.**

**Rollback**
- Netlify keeps every deploy. Under Deploys, pick the previous production deploy and choose "Publish deploy", which takes effect immediately.
- In git, `git revert` the merge commit and push, and Netlify rebuilds from the reverted main.
- No database or server state exists, so a rollback has no data migration to undo.
