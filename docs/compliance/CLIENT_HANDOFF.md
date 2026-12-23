# Owner Responsibilities and Developer Protection

**Date:** 2026-12-07.

The same person owns and develops wesdevpro.com, so there is no owner-to-developer handoff for this site. This document covers two things instead:
1. what the owner must keep doing for this site
2. how to protect the developer role in **client** projects, which is where the real exposure is

## 1. Owner checklist for wesdevpro.com

### Before the next deploy
- [ ] Answer the questionnaire in [BUSINESS_PROFILE.md](BUSINESS_PROFILE.md).
- [x] Run `npm run check` with the new third-party, tracker and privacy-link rules. Passed in CI on `f69ff91` and `ce81c49` ([TEST_RESULTS.md](TEST_RESULTS.md)).
- [ ] Approve or edit [drafts/privacy-notice-DRAFT.md](drafts/privacy-notice-DRAFT.md), then publish it.
- [ ] Decide on the unused images and author records (LC-06, LC-17).

### Within 90 days
- [ ] Attorney consult: entity, employment agreement, contract template ([LEGAL_REVIEW.md](LEGAL_REVIEW.md), section A).
- [ ] Run the a11y QA matrix and publish the accessibility statement.
- [x] Enforce the CSP (done in `ce81c49`).
- [ ] Substantiate or edit the claims in LEGAL_REVIEW.md, section C.

### Ongoing
Owner duties:
- Keep the privacy notice in step with reality whenever analytics, the email provider, hosting or the contact flow changes.
- Honour deletion requests by email.
- Purge old inquiry emails on the stated schedule.
- Keep the AI-provider record current.
- Approve every portfolio entry with the client before publishing it.
- Follow [MAINTENANCE_CHECKLIST.md](MAINTENANCE_CHECKLIST.md).

## 2. Protecting the developer on client projects

None of this is on the website. It belongs in signed agreements. Have an attorney prepare or review templates for:

| Agreement | Covers |
|---|---|
| Master Services Agreement or Website Development Agreement | IP ownership on payment; your retained pre-existing and reusable code (with a license to the client); third-party and open-source components (licensed, not owned); warranty disclaimer; liability cap; mutual indemnities; confidentiality; termination; governing law |
| Statement of Work, per project | Scope, deliverables, timeline, fees, acceptance criteria, change process. This matches the site's "written scope before any work starts" promise. |
| Client content responsibility | The client warrants rights to the logos, photos, text and testimonials they supply, and that their own claims (for example "licensed and insured") are true |
| Hosting and maintenance agreement | Who pays for and controls hosting, the domain, DNS and accounts (the site promises they're in the client's name); update cadence; response times; what isn't covered |
| Data Processing Agreement | When you handle the client's customer data, which integration work usually involves. Define processor duties, security, breach notice and deletion at the end. |
| Launch acceptance | Client sign-off that the site, its legal pages and its content are approved. The client is responsible for its own legal documents, and you are not their lawyer. |

### Responsibility split for client sites

| Area | Typically the client | Typically the developer (if contracted) |
|---|---|---|
| Legal documents' content and approval | ✔ | Implements them as provided |
| Business facts, claims, testimonials | ✔ | |
| Hosting and domain accounts | ✔ (owned) | Configures them |
| Security updates and dependency patches | | ✔ under a maintenance agreement only |
| Backups | Per agreement | Per agreement |
| Breach response | ✔ (controller) | Notifies promptly as processor |
| Privacy requests from end users | ✔ | Helps on request |
| Accessibility maintenance after launch | ✔ | ✔ if contracted |
| Post-launch content changes | ✔ | |

### Regulated client data
Integration work for fintech, healthcare or education clients may bring in:
- GLBA Safeguards Rule
- HIPAA (requires a Business Associate Agreement before you touch PHI)
- PCI DSS (never store card data; use the processor's hosted fields)
- FERPA
- SC's breach notification statute (S.C. Code §39-1-90)

Find out which data types are involved before quoting the work.
