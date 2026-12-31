# SEO Strategy and Measurement Plan

**Date:** 2026-12-05. This is a working document: revisit it each quarter against real Search Console data.

## 1. Search intent research

I checked live US search results on 2026-12-05. No keyword-volume tool was used, so treat these as intent observations, not volume estimates.

| Query family | What ranks today | What it means for wesdevpro |
|---|---|---|
| "web design Orangeburg SC" and similar town queries | BBB directory pages for many nearby towns, and an agency's templated city page ("A Website Design Agency for Small Businesses in Orangeburg, South Carolina") | Local results are won by **Google Business Profile, directory listings and reviews**, not by city doorway pages. One honest service page with real local details beats ten templated city pages. |
| "custom software development South Carolina" | Clutch, GoodFirms and DesignRush directories, plus a few small firms with Clutch profiles | Buyers in this space browse **directories**. A Clutch profile is worth more than on-page tweaks here. |
| "AI automation for small businesses" | Long guides from Salesforce, ClickUp and FreshBooks; freelance listings on Contra (fixed packages from $500 to $1,500) | The intent is mostly **informational**, and the transactional intent goes to marketplaces. The opportunity is **helpful articles** that rank for long-tail questions and lead to a service page, not a head-term landing page. |
| "systems integration services" and "business workflow automation" | Enterprise integrators and SaaS vendors | The head terms are out of reach. Target long-tail, tool-specific phrasing ("connect website form to CRM", "automate invoice entry"). |

Sources:
- [BBB Orangeburg web design](https://bbb.org/us/sc/orangeburg/category/web-design)
- [EZMarketing Orangeburg page](https://www.ezmarketing.com/locations/web-design-orangeburg-south-carolina/)
- [Clutch SC developers](https://clutch.co/developers/south-carolina)
- [GoodFirms SC](https://www.goodfirms.co/directory/state/top-software-development-companies/south-carolina)
- [ClickUp AI guide](https://clickup.com/blog/ai-for-small-businesses-guide/)
- [Contra AI automation listing](https://contra.com/s/Nbc3e3MQ-ai-automation-setup-for-small-businesses)

## 2. Keyword targets by page

| Page | Primary target | Secondary | `<title>` (with " · wesdevpro" appended) |
|---|---|---|---|
| `/` | custom software for small businesses | small business automation, South Carolina software engineer | Custom Software and Websites for Small Businesses |
| `/services` | small business software services | integration, web development | Custom Software, Integrations, and Websites |
| `/services/custom-software` | custom business software | internal tools, custom software for small business | Custom Software for Small Businesses |
| `/services/systems-integration` | systems integration for small business | workflow automation, connect CRM to website, automate invoice entry | Systems Integration and Workflow Automation |
| `/services/web-development` | small business website design South Carolina | website developer Orangeburg SC, web development SC | Small Business Website Design in South Carolina |
| `/work/buefy` | Buefy | Vue 3 migration, Vue component library | Buefy · Work |
| `/about` | Wesley Ford software engineer | Buefy maintainer | About |
| Blog | long-tail questions (see CONTENT_ROADMAP.md) | | per post |

**Location rule:** say "based in South Carolina" where it is true and relevant. Mention Orangeburg only when Wesley confirms it is accurate and wants it public (`TODO(wesley)`). **Do not** create per-town pages, list fake service areas, or add a street address that isn't real.

## 3. Technical SEO (implemented)

- **Titles and descriptions:** unique per page, titles of about 60 characters or fewer, descriptions of 170 or fewer. `npm run check` enforces the description limit.
- **Canonical:** one global tag in `app.vue`, with no trailing slashes. `og:url` and `og:site_name` are global too.
- **Open Graph:** absolute `og:image` URLs. Service pages, About, case studies and posts have their own image, and other pages use `og-default.png`. `npm run check` confirms that each file exists and that any declared size is right.
- **Structured data:**
  - Global `@graph`: `WebSite` and `Organization`/`ProfessionalService`.
  - `Person` on `/about`.
  - `Service`, `FAQPage` and `BreadcrumbList` on service pages.
  - `BlogPosting` and `BreadcrumbList` on posts.
  - `BreadcrumbList` on case studies.
  - Index pages (`/services`, `/work`, `/blog`) carry only the global graph.
- **Sitemap:** `@nuxtjs/sitemap` auto-discovers routes. Offline work entries are excluded via `routeRules`. The service pages and `/privacy` are prerendered explicitly.
- **Robots:** permissive (`public/_robots.txt`), with the sitemap referenced.
- **Headings:** one `<h1>` per page (enforced by `npm run check`), in logical order. The `titleTag` props on cards keep the levels correct.
- **Internal linking:**
  - Home problems link to the matching service.
  - Services link to related case studies.
  - Case studies link to `/services` and `/contact`.
  - The footer links every service.
  - The Buefy case study links the migration post.
- **Breadcrumbs:** visible on service pages, and in schema on service, work and blog pages.
- **Redirects:** the old `/projects/*` URLs are 301s. Old `/services#anchor` links still land on `/services`.

## 4. Off-site priorities (owner actions)

These will move local and buyer-intent rankings more than further on-page work:

1. **Google Business Profile** as a service-area business, with no public address if you work from home. Use the same name, site and email as the schema.
2. **A Clutch profile.** Ask Imagine Land Works for a verified review there.
3. **BBB listing**, optional.
4. **Ask happy clients for Google reviews.** Never write or incentivize fake ones.
5. **Link from GitHub, LinkedIn and the Buefy docs** (where appropriate) to wesdevpro.com. These links already exist in part.

## 5. Measurement plan

### Tools

| Tool | Cost | What it measures |
|---|---|---|
| Cloudflare Web Analytics | Free | Page views, visits, referrers, countries, devices and Core Web Vitals (real-user LCP, INP, CLS). It is cookieless, so no consent banner is needed. Turn it on by setting `NUXT_PUBLIC_CF_BEACON_TOKEN` in Netlify. |
| Google Search Console | Free | Search queries, impressions, click-through rate, indexing and rich-result errors. **Owner to set up.** Verify via DNS (preferred), or set `NUXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in Netlify to use the HTML-tag method. |
| Your inbox | Free | **Qualified inquiries, the metric that matters.** Every inquiry from the form arrives with the subject "Project inquiry: ...". |

Cloudflare Web Analytics doesn't track custom events such as button clicks. Count conversions from the inbox, not from clicks. Tagging the subject line makes that easy to filter.

**Attribution without tracking.** Every inquiry email composed by the contact form carries two lines for this:
- `Heard about me via:` is the visitor's optional answer: search, recommendation, LinkedIn, GitHub/Buefy, directory, or other.
- `Came from:` is either the site page they were on before `/contact` (for example `page /services/web-development`), the external site that referred them, or a `utm_source` campaign tag.

Both are visible to the visitor before they send. Log each inquiry in a copy of [inquiry-log-template.csv](inquiry-log-template.csv). Its columns match the email fields, plus qualified, call booked, won and value.

### Metrics and targets

Establish baselines in the first 30 days after launch, then set targets. No historical figures exist, and none should be invented.

| Metric | Source | How |
|---|---|---|
| Qualified inquiries per month | Inbox | Count "Project inquiry" emails that fit the services. Keep a simple sheet: date, source page if mentioned, service, budget, outcome. |
| Inquiry to call rate, call to project rate | Your sheet | Track manually. |
| Visits to `/contact` divided by visits to the site | Cloudflare | A proxy for CTA effectiveness. |
| Service page visits | Cloudflare | Which offer gets the most interest. |
| Case study visits | Cloudflare | Whether proof pages are read. |
| Organic clicks and impressions by query | Search Console | Monthly. |
| Referral sources | Cloudflare | GitHub, LinkedIn, Clutch, Google Business Profile. |
| Core Web Vitals (p75 LCP 2.5s or less, INP 200ms or less, CLS 0.1 or less) | Cloudflare RUM | Once traffic is sufficient. |

### Monthly review (about 30 minutes)

1. Count qualified inquiries, and note where each came from.
2. Check the top pages and referrers in Cloudflare.
3. In Search Console, look for queries with high impressions and a low click-through rate, and adjust those titles and descriptions.
4. Check Search Console for indexing or structured-data errors.
5. Decide one change for next month, such as a post, a title test or a case-study update.

### Is the redesign working?

Compare inquiries per month for the 90 days after launch with any record you have of the 90 days before (even an informal count from your inbox). Treat inquiry quality (fit, budget) as seriously as quantity. Traffic alone is not success.
