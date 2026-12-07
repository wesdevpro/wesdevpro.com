# Business Profile

**Audit date:** 2026-12-07 · **Repository commit:** `08fd575` (plus uncommitted audit changes)

This lists what the repository and the live configuration establish, and what they don't. Nothing here was invented. Anything not proven by the code or by the owner is marked **UNKNOWN** or **OWNER CONFIRMATION REQUIRED**.

## 1. Established from the repository

| Fact | Value | Evidence |
|---|---|---|
| Website name | wesdevpro | `src/nuxt.config.ts:69`, `src/app/app.config.ts:3` |
| Production domain | https://wesdevpro.com | `src/nuxt.config.ts:68`, `src/app/utils/site.ts:4` |
| Person behind the site | Wesley Ford, who is both owner and developer | `src/app/pages/about.vue:6` |
| Public contact email | wes@wesdevpro.com | `src/app/app.config.ts:4` |
| Stated location | South Carolina, US. No street address is published. | `src/app/app.vue:66-74`, `about.vue:36` |
| Offering | Custom software, systems integration, and web development for small businesses | `src/content/services/*.md` |
| Revenue model | Client project work, scoped and quoted after a first call. No prices are published, and nothing is sold on the site. | `content/services/custom-software.md:38` |
| Advertising, affiliates, sponsorship | None found | Full source search |
| Accounts, logins, payments, subscriptions | None | No auth, no checkout, no backend (`src/server/` is prerendered JSON only) |
| User-generated content | None. No comments or uploads. | Source search |
| Data collection on the site | No server-side collection. The contact form opens the visitor's own email app (`mailto:`). | `src/app/pages/contact.vue:312-348` |
| Hosting | Netlify static hosting, auto-deploying `main` | `netlify.toml`, project memory |
| Analytics | Cloudflare Web Analytics, rendered only when `NUXT_PUBLIC_CF_BEACON_TOKEN` is set at build time | `src/app/app.vue:99-110` |
| Existing legal documents | `/privacy` (Privacy Notice, updated 2026-12-05). There are no Terms, accessibility statement, or credits page. | `src/app/pages/privacy.vue` |
| Source repository | `github.com/wesdevpro/wesdevpro.com`, **public**, no LICENSE file | `gh repo view` |
| Target audience | US small businesses, with an emphasis on South Carolina | `app.vue:66-69` (areaServed) |
| Age restriction | None stated. The content is aimed at business owners, not children. | Content review |
| Planned entity | **wesdevpro will be a South Carolina LLC, to be formed "very soon".** The exact registered name is not yet known. | Owner, 2026-12-07 |
| Client: community theater | **The Orangeburg Part-time Players**, Orangeburg, SC. A 501(c)(3) with tax exemption issued Oct. 1984; files Form 990-EZ; tax year 2025 revenue $55,360. wesdevpro is building their website. Assumed to be the "BlueBird Theatre" entry in `content/work/bluebird-theatre.md` (OWNER CONFIRMATION REQUIRED). | Owner, 2026-12-07; [ProPublica Nonprofit Explorer](https://projects.propublica.org/nonprofits/organizations/570779352), read 2026-12-07 |

## 2. Owner questionnaire

Answer these in one pass. Each answer unblocks the findings listed with it in [AUDIT_REPORT.md](AUDIT_REPORT.md).

### Identity and liability
1. ~~**Legal entity.**~~ **Answered 2026-12-07:** a South Carolina LLC is planned soon. Still open: the exact registered name (for example "wesdevpro LLC") and the formation date. (LC-01)
2. **Copyright holder.** Until the LLC is formed, should the footer read "© Wesley Ford"? After formation it becomes the LLC's exact name. (LC-01)
2a. **Orangeburg Part-time Players engagement.** Is it paid, discounted, or donated work? Is there a written agreement yet, and in whose name: you personally, or the LLC once formed? Is "BlueBird Theatre" their name for the venue or the project, or a placeholder? (LC-07, LC-22)
3. **Local business license.** Do you hold a business license from your SC city or county? (LC-01, informational)
4. **Employment.** Does your full-time employment agreement have an IP-assignment, moonlighting, or outside-activity clause? Has your employer approved your client work in writing? (LC-02)

### Client work
5. **Contracts.** Do you use a written agreement (an MSA or development agreement, plus a scope of work) with every client? Does it say who owns the code, and does it cover warranties, liability caps, and data handling? (LC-03)
6. **Ownership promise.** `about.vue:25` says clients get "the source code and every account, which means full ownership." Do your contracts deliver exactly that, including how third-party licenses and your reusable code are handled? (LC-03)
7. **Insurance.** Do you carry professional liability (E&O) or cyber insurance? (LC-03)
8. **Portfolio permission.** Do you have the Imagine Land Works owner's permission to name the business and describe the project? Can you back up the claim that they are "licensed and insured"? (LC-07)
9. **AI data claims.** Which AI providers do you use for client work? Have you confirmed their terms say they don't train on customer data? `custom-software.md:42` makes that promise. (LC-11)

### Privacy facts
10. **Analytics.** Is `NUXT_PUBLIC_CF_BEACON_TOKEN` set in Netlify's production environment? The local `dist/` build has no beacon. `/privacy` says "I use Cloudflare Web Analytics." (LC-04)
11. **Email provider.** Which service hosts wes@wesdevpro.com (Microsoft 365, Google Workspace, other)? It belongs in the privacy notice as a recipient. (LC-04)
12. **Email retention.** How long do you keep inquiry emails from people who don't become clients? Pick a period you will actually follow, such as 24 months. (LC-04)
13. **Netlify plan and log retention.** Free tier? Check what Netlify says it retains. (LC-04)

### Assets
14. **Image origins.** Where did `hero-image.jpg`, `future.jpg`, `tower.png`, `background.svg`, `hero-desk.svg`, and `LinkedIn-Banner.jpg` come from? None ships on the site, but all of them are published in the public repo. (LC-06)
15. **Certification.** Who issued the "Software Architecture Foundations" certification, and when? (LC-08)
16. **Repo license intent.** Should the public repo stay "all rights reserved" (the default with no LICENSE file), or should the code be open source while the content stays reserved? (LC-16)

### Scope
17. **Markets.** Do you serve or market to clients outside the US (EU, UK, Canada)? The answer changes the GDPR and CASL rows in [LEGAL_REQUIREMENTS.md](LEGAL_REQUIREMENTS.md).
18. **Upcoming features.** Is the Cloudflare Worker contact backend, a newsletter, or anything else that collects data planned in the next 6 months? Each one triggers a re-audit ([MAINTENANCE_CHECKLIST.md](MAINTENANCE_CHECKLIST.md)).
