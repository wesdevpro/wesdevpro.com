# Business Growth Roadmap

This separates what wesdevpro **offers today** from what it **could offer later**, and records what the site already does to make those later steps cheap. Nothing in the "future" column should appear on the public site until it is real.

## Today (December 2026)

| Offer | Status | Where it lives |
|---|---|---|
| Custom software | Offered | /services/custom-software |
| Systems integration and workflow automation (AI inside, with human review) | Offered | /services/systems-integration |
| Website design and development | Offered | /services/web-development |
| Ongoing maintenance | **Published as optional**, agreed in writing for each client (decided 2026-12-24). No plan, price or response time. | `/services` questions |
| Direct contact form | **Live since 2026-12-25** ([#58](https://github.com/wesdevpro/wesdevpro.com/pull/58)). The form posts to a Cloudflare Worker with Turnstile spam protection. The Worker is in a separate private repository. | `/contact` |
| Pricing | **Not published** until five projects are finished (decided 2026-12-24). The site explains what changes the price. | `startingPrice` field, unset |

**Capacity reality:** one engineer, working alongside full-time employment. The site says "a small number of client projects" and that should stay true. Growth means better-fit projects first, not more projects.

## Future opportunities, with triggers

| Opportunity | Trigger to pursue it | What the site needs then |
|---|---|---|
| **Maintenance and support plans** (recurring revenue) | Two or more past clients asking for ongoing help, and a decided scope, response time and monthly price | Add `content/services/maintenance.md`; it renders automatically at `/services/maintenance`. Update the maintenance answer in `pages/services/index.vue`. |
| **Published starting prices or ranges** | Five or more completed projects to price from | Set `startingPrice` in each service file; `ServiceRows` already renders it. Add the pricing FAQ. |
| **Automation packages** (fixed scope and price, such as "Form to CRM setup") | The same integration built three or more times | A `packages` collection or a section on the systems-integration page. Package copy needs fixed deliverables. |
| **Reusable software or SaaS** | A repeated client problem that one product could solve | A `/products` route and a new collection. Keep it separate from services so the consultancy doesn't look like a product company. |
| **Strategic partnerships** (designers, marketers, bookkeepers) | A real referral relationship with written terms | A partners mention on /about. Never use logos without permission. |
| **Additional team members** | Consistent demand beyond one person's capacity | Switch the voice from "I" to "we" deliberately, everywhere, at once. Add a team section to /about and `Person` schema per member. Until then, "I" stays. |

## Planned research: small-business-first positioning and workflow solutions

**Status: future research, not started.** Recorded 2026-12-30. It changes no page, copy, navigation or metadata.

**Goal:** learn which everyday operational problems small businesses will pay to solve, and whether wesdevpro should lead with those problems instead of its three service types.

| Workstream | Output |
|---|---|
| Market research | Shortlist of business types and industries, with sources |
| Customer pain points | Ranked problems in owners' own words, from inquiries and agreed conversations |
| Competitor analysis | Dated comparison of offers, proof and published prices, including off-the-shelf tools |
| SEO keyword opportunities | Problem-based searches matched to existing pages, with the gaps |
| Service positioning | Each topic below marked keep, reword, add or reject, with one recommendation |
| Content strategy | Changes to the content calendar, a case study plan, and a way to measure before and after |

**Topics to examine:**

- Workflow automation
- Business process improvement
- Eliminating repetitive administrative work
- Custom internal business applications
- Customer onboarding and intake
- Integration of existing business software
- Scheduling and operational efficiency
- Reporting and dashboards
- Administrative cost reduction
- Industry-specific technology solutions
- Websites and lead generation
- Evidence-based case studies
- Demonstrable business value

**Evidence rules:**

- Give a source and a date for every outside claim.
- Keep observations, estimates and measured results separate.
- Never use the calculator's results as proof.
- A client result needs a measured starting point and written permission.
- Keep client names, interview notes and pricing out of this public repository.

**Starts when** the interaction work of December 2026 is merged, Search Console has data, and Wesley sets the time for it.

**Ends when** Wesley accepts, changes or rejects the recommendation. Any website work after that is a separate plan.

**Already covered elsewhere:** the target customer in [BRAND_GUIDELINES.md](BRAND_GUIDELINES.md), pricing and package triggers in the table above, page keywords in [SEO_STRATEGY.md](SEO_STRATEGY.md), and planned articles in [CONTENT_ROADMAP.md](CONTENT_ROADMAP.md).

### Completed before it: the business-first site

Finished 2026-12-25. It put the business and its services ahead of the person, on every page. The research above builds on it and doesn't reopen it.

| Pull requests | What they did |
|---|---|
| [#54](https://github.com/wesdevpro/wesdevpro.com/pull/54) | Brought the guides in line with the site |
| [#55](https://github.com/wesdevpro/wesdevpro.com/pull/55) | Led the homepage with the business |
| [#56](https://github.com/wesdevpro/wesdevpro.com/pull/56) | Put the business first on every other page |
| [#57](https://github.com/wesdevpro/wesdevpro.com/pull/57) | Updated the robots and sitemap modules |
| [#58](https://github.com/wesdevpro/wesdevpro.com/pull/58) | Added the contact form that sends directly |
| [#59](https://github.com/wesdevpro/wesdevpro.com/pull/59), [#60](https://github.com/wesdevpro/wesdevpro.com/pull/60) | Documented the inquiry record and how long it is kept |
| [#61](https://github.com/wesdevpro/wesdevpro.com/pull/61), [#62](https://github.com/wesdevpro/wesdevpro.com/pull/62), [#63](https://github.com/wesdevpro/wesdevpro.com/pull/63), [#64](https://github.com/wesdevpro/wesdevpro.com/pull/64), [#65](https://github.com/wesdevpro/wesdevpro.com/pull/65), [#66](https://github.com/wesdevpro/wesdevpro.com/pull/66), [#69](https://github.com/wesdevpro/wesdevpro.com/pull/69), [#73](https://github.com/wesdevpro/wesdevpro.com/pull/73), [#74](https://github.com/wesdevpro/wesdevpro.com/pull/74) | Follow-ups: clearer wording, price factors, what AI work changes for a team, a homepage example that the logo later replaced, and cleanup |
| [#70](https://github.com/wesdevpro/wesdevpro.com/pull/70) | Updated Buefy to 3.4.0 |

## Architecture hooks already in place

- **Services are content-driven.** A new markdown file in `content/services/` creates a page, a card on `/services` and the homepage, an MCP manifest entry, and Service schema, all without code changes.
- **Work entries** support `concept`, `offline`, `testimonial`, `screenshots`, `stat` (with `asOf` and `source`), and `stack`, so a new case study is a single file. Follow `docs/CASE_STUDY_TEMPLATE.md`.
- **Blog categories** are schema-enforced, so new content stays organized.
- **Design tokens** carry both themes, so new sections inherit the brand.
- **The static hosting cost is zero** at current scale. The contact form's Worker is separate, so the site stays static.

## Measuring growth

See the measurement plan in [SEO_STRATEGY.md](SEO_STRATEGY.md#5-measurement-plan). The headline metric is **qualified inquiries per month**, then the inquiry-to-project rate.
