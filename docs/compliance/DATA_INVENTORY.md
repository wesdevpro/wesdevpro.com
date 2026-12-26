# Data Inventory

**Date:** 2026-12-07. Covers every place the site could collect, store, transmit or share personal information. Browser storage details are in [COOKIE_INVENTORY.md](COOKIE_INVENTORY.md).

## Collection points

| # | Mechanism | Data | Purpose | Where collected | Stored where | Recipients | Retention | Deletion | Notice / consent | Risk |
|---|---|---|---|---|---|---|---|---|---|---|
| D1 | Contact form (`/contact`), changed 2026-12-24 | Name, email, message. Optional: service, business name, "how did you hear." Plus "Came from" (previous on-site path, a `utm_source` value, or the referrer hostname). | Reply to the inquiry | `src/app/pages/contact.vue`, and the Worker in its own repository | **Not stored by the site or the Worker.** It arrives as an email, and the owner keeps a record of each inquiry in a private Microsoft 365 list. | Cloudflare (Worker); Microsoft 365 (the owner's mailbox and inquiry list) | 12 months after an inquiry closes without a project. Projects: UNKNOWN (Q12) | On request by email. Manual. | Hint under the button plus a link to `/privacy` | Low. "Came from" is disclosed beside the button and in `/privacy`. |
| D7 | Turnstile spam check, added 2026-12-24 | IP address, TLS fingerprint, user agent and other browser signals, per Cloudflare's [Turnstile privacy addendum](https://www.cloudflare.com/turnstile-privacy-policy/) | Block spam | `src/app/composables/useTurnstile.ts`, only once a visitor starts the form | Cloudflare | Cloudflare | Per Cloudflare | Not controllable by the owner | Hint under the button plus `/privacy` | Low |
| D2 | Direct email to wes@wesdevpro.com | Whatever the sender writes | Correspondence | Footer, contact page, CTA band | Owner's mailbox | Email provider | Inquiries: as D1. Other email: UNKNOWN (Q12) | Manual | `/privacy` | Low |
| D3 | Hosting logs (Netlify) | IP address, user agent, requested URL, timestamp, referrer | Security and operations | Every request | Netlify | Netlify (processor and independent controller under its own terms) | Per Netlify (UNVERIFIED, Q13) | Not controllable by the owner | `/privacy` mentions Netlify logs | Low |
| D4 | Cloudflare Web Analytics (only if the token is set) | Page URL, referrer, user agent, country derived from IP, performance timings. Per Cloudflare's docs: no cookies, no localStorage, no fingerprinting (UNVERIFIED; re-check the [Cloudflare docs](https://developers.cloudflare.com/web-analytics/)). | Aggregate traffic counts | `src/app/app.vue:99-110` | Cloudflare | Cloudflare | Per Cloudflare | n/a (aggregate) | `/privacy` | Low. **Not present in the local build.** Production status UNKNOWN (Q10). |
| D5 | GitHub avatar image | The visitor's IP and user agent, sent to GitHub when a blog post loads | Show the author photo | `src/app/components/blog/AuthorCard.vue:3` | GitHub | GitHub | Per GitHub | n/a | `/privacy` | Low (see AUDIT_REPORT.md, LC-12) |
| D6 | Browser storage | Theme preference; cached site content | Functionality | See COOKIE_INVENTORY.md | Visitor's browser | None | Until cleared | The visitor clears site data | Not disclosed today; covered in the draft | Very low |

## Not present (checked)

None of these exist on the site:
- accounts or authentication
- payments
- newsletter
- file uploads
- user-generated content
- chat widgets
- session recording
- error monitoring (no Sentry or similar)
- server-side logging by the app (there is no app server)
- AI integrations on the site
- embedded media
- location data
- advertising identifiers
- IndexedDB
- sessionStorage
- server-side tracking

The `/api/mcp/*` and `/.well-known/mcp.json` files are prerendered static JSON describing public pages. They take no input and log nothing.

## Data minimization notes

- The contact form's optional fields are clearly marked optional, and only name, email and message are required. That's appropriate.
- "Came from" is a modest attribution aid, and it is disclosed beside the button. Keep it.
- **D1/D2 retention:** the owner chose 12 months for inquiries that don't become projects (2026-12-25), and the privacy notice says so. The owner deletes them by hand each month. Still open: how long to keep project records and other email (Q12).

## Privacy rights workflow

Only US law applies today, and no statute gives visitors access or deletion rights against this business (CCPA thresholds aren't met). The notice nonetheless offers deletion by email, which is a good practice. The draft keeps that offer and **promises nothing else**: there is no self-service tool, and none is claimed. If a request arrives:
1. Reply from wes@wesdevpro.com to the address on file. That's enough identity verification, because the data *is* that email thread.
2. Delete the thread and any notes.
3. Confirm by reply.
