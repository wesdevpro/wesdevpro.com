# Business Growth Roadmap

This separates what wesdevpro **offers today** from what it **could offer later**, and records what the site already does to make those later steps cheap. Nothing in the "future" column should appear on the public site until it is real.

## Today (December 2026)

| Offer | Status | Where it lives |
|---|---|---|
| Custom software | Offered | /services/custom-software |
| Systems integration and workflow automation (AI inside, with human review) | Offered | /services/systems-integration |
| Website design and development | Offered | /services/web-development |
| Ongoing maintenance | **Published as optional**, agreed in writing for each client (decided 2026-12-24). No plan, price or response time. | `/services` questions |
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
| **Contact backend** (Cloudflare Worker with Turnstile) | When mailto friction shows up (visitors without a mail app, lost inquiries), or when inquiry volume justifies it | Replace `openMail()` in `contact.vue` with a POST; the TODO marks the spot. Update `/privacy` and the CSP `connect-src`. |

## Architecture hooks already in place

- **Services are content-driven.** A new markdown file in `content/services/` creates a page, a card on `/services` and the homepage, an MCP manifest entry, and Service schema, all without code changes.
- **Work entries** support `concept`, `offline`, `testimonial`, `screenshots`, `stat` (with `asOf` and `source`), and `stack`, so a new case study is a single file. Follow `docs/CASE_STUDY_TEMPLATE.md`.
- **Blog categories** are schema-enforced, so new content stays organized.
- **Design tokens** carry both themes, so new sections inherit the brand.
- **The static hosting cost is zero** at current scale. A Worker or form backend can be added without leaving the static model.

## Measuring growth

See the measurement plan in [SEO_STRATEGY.md](SEO_STRATEGY.md#5-measurement-plan). The headline metric is **qualified inquiries per month**, then the inquiry-to-project rate.
