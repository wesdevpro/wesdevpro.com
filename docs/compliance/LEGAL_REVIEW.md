# Items for Owner and Attorney Review

**Date:** 2026-12-07. Nothing in `drafts/` is published. Each draft goes live only after the approvals below.

## A. Attorney review recommended

| # | Item | Question for counsel | Finding |
|---|---|---|---|
| A1 | SC LLC formation (planned) | Operating agreement. How to handle client agreements signed before formation (wait, or have the LLC adopt them). Assigning existing IP and accounts to the LLC. What changes on the site, in contracts and on invoices. | LC-01 |
| A1a | Orangeburg Part-time Players agreement | Paid versus donated terms. Ownership of the site and its accounts. Signing as the LLC. Media and minors' data responsibilities sitting with the theater (CLIENT_HANDOFF.md). | LC-22 |
| A2 | Employment agreement | Do the IP-assignment, moonlighting, conflict-of-interest or non-solicit clauses reach client work? Is written employer consent needed? | LC-02 |
| A3 | Client contract template | Covers an MSA or development agreement, SOW, IP assignment versus license (including pre-existing and reusable code), warranty disclaimer, limitation of liability, indemnities, payment, acceptance, data protection, confidentiality, termination and governing law. | LC-03 |
| A4 | "Full ownership" statement | Is `about.vue:25` consistent with the template from A3? Should it be qualified? | LC-03 |
| A5 | Terms of Use draft (optional) | If you adopt the draft: whether to add limitation of liability, governing law (SC) and venue. Whether to avoid arbitration or class waivers for a site with no transactions. | LC-15 |
| A6 | Insurance | Is E&O or cyber cover appropriate for integration work that touches clients' financial or customer data? | LC-03 |

## B. Owner approval required before publishing

| # | Draft | Blocking facts | Approve by |
|---|---|---|---|
| B1 | [drafts/privacy-notice-DRAFT.md](drafts/privacy-notice-DRAFT.md) | Questionnaire Q2 (copyright holder), Q10 (analytics on?), Q11 (email provider), Q12 (retention period) | Fill the `[[…]]` blanks, then port to `src/app/pages/privacy.vue` and set `UPDATED` |
| B2 | [drafts/accessibility-statement-DRAFT.md](drafts/accessibility-statement-DRAFT.md) | The QA matrix in docs/QA_REPORT.md must be run first, so the "known limitations" are real | Create `src/app/pages/accessibility.vue`, add it to the footer and the prerender list |
| B3 | [drafts/terms-of-use-DRAFT.md](drafts/terms-of-use-DRAFT.md) | Optional. Needs A5 if liability or governing-law terms are added. | Create `src/app/pages/terms.vue`, add it to the footer |
| B4 | Footer copyright holder | Q1 and Q2 | Edit `src/app/app.config.ts` (`legalName`) |

## C. Claims to substantiate (owner)

| Claim | Location | Evidence needed |
|---|---|---|
| "Software Architecture Foundations certified" | `about.vue:21,34` | Issuer and year |
| Client is "licensed and insured" | `content/work/imagine-land-works.md:3,28,34` | Client's license or certificate, or reword |
| Featuring Imagine Land Works at all | same | The client's written OK |
| "Providers whose terms say they don't train on your data" | `content/services/custom-software.md:42` | A dated list of providers and the relevant terms clauses |
| "Buefy … 19.7M" downloads | `HomeProof.vue` (the caption cites a source and date) | Keep the measurement notes from IMPLEMENTATION_PLAN.md |
| "Initial load times had dropped by about 30%" | `content/work/buefy.md:60` | A link to, or a saved copy of, the original write-up |

## D. Deliberately not done

These were left out on purpose, and each still needs an attorney:
- No liability waivers, indemnities, arbitration clauses or "agency protection" language were added to public pages. The brief forbids it without approval, and those protections belong in client contracts, not on a website.
- No "GDPR compliant", "ADA compliant", "secure" or similar compliance claims anywhere.
- No "Do Not Sell or Share" link: nothing is sold or shared, and the CCPA doesn't apply.
