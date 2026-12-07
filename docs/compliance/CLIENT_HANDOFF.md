# Owner Responsibilities and Developer Protection

**Date:** 2026-12-07.

The same person owns and develops wesdevpro.com, so there is no owner-to-developer handoff for this site. This document covers two things instead:
1. what the owner must keep doing for this site
2. how to protect the developer role in **client** projects, which is where the real exposure is

## 1. Owner checklist for wesdevpro.com

### Before the next deploy
- [ ] Answer the questionnaire in [BUSINESS_PROFILE.md](BUSINESS_PROFILE.md).
- [ ] Run `npm run check` and confirm the new third-party, tracker and privacy-link rules pass ([TEST_RESULTS.md](TEST_RESULTS.md)).
- [ ] Approve or edit [drafts/privacy-notice-DRAFT.md](drafts/privacy-notice-DRAFT.md), then publish it.
- [ ] Decide on the unused images and author records (LC-06, LC-17).

### Within 90 days
- [ ] Attorney consult: entity, employment agreement, contract template ([LEGAL_REVIEW.md](LEGAL_REVIEW.md), section A).
- [ ] Run the a11y QA matrix and publish the accessibility statement.
- [ ] Enforce the CSP after a clean deploy preview.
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

### Current client: The Orangeburg Part-time Players (501(c)(3))

This is a public record ([ProPublica](https://projects.propublica.org/nonprofits/organizations/570779352)): a community theater in Orangeburg, SC, exempt since 1984, filing 990-EZ, with about $55k revenue in 2025. These points shape the agreement and the scope of the site. They are **the theater's legal obligations, not yours**. Raise them with the theater, and get their board's sign-off on the legal pages.

| Topic | Why it matters | Who decides |
|---|---|---|
| **Contracting party** | Sign as the LLC once it's formed (AUDIT_REPORT.md, LC-01). The agreement needs: who owns the site, who owns the hosting and domain accounts (the theater should), and who maintains it after launch. Volunteer boards turn over, so name a role, not a person, as the account owner. | You and the board |
| **Donated or discounted work** | If you donate the work, the value of your services is **not** tax-deductible to you or the LLC. Only out-of-pocket costs may be. A written agreement is still needed. | Your CPA |
| **Donations page** | South Carolina's Solicitation of Charitable Funds Act generally requires organizations soliciting contributions in SC to register with the Secretary of State, with exemptions for some small organizations (UNVERIFIED: the theater should confirm its status at sos.sc.gov). Being a 501(c)(3) is what triggers it. For this law, "charitable organization" includes any 501(c)(3) that asks for donations, whatever it calls itself. Use the payment processor's hosted donation form so no card data touches the site (PCI DSS SAQ-A). The theater, not the site, sends the IRS written acknowledgments for gifts of $250 or more. | The theater |
| **Youth program, auditions, volunteers** | Forms that collect information about minors should be addressed to parents and guardians. Don't build a sign-up flow aimed at children under 13: COPPA applies to online collection from them. Collect only what auditions need, and decide in writing who sees it and when it's deleted. | The theater, with your design input |
| **Photos of performers** | Publishing photos of minors needs a parental media release. Your show-licensing agreements (for example, with MTI or Concord Theatricals) may restrict use of show logos, artwork and recordings online. Check each production's license before posting. | The theater |
| **Accessibility** | The theater operates a physical venue open to the public, which is a Title III public accommodation. That makes accessibility claims about its website more likely than for an online-only business. Build to WCAG 2.2 AA and include an accessibility statement with a contact. | You build it; the theater maintains its content |
| **Privacy notice** | They'll need their own notice covering donor, ticket-buyer, audition and volunteer data. Write it from their actual practices: don't copy this site's notice, and don't promise "never shared" without checking, for example mailing-list tools or ticketing vendors. | The theater approves |
| **Ticketing** | Use a third-party ticketing or payment service and link out or embed it. Its cookies make the consent question in this audit worth re-running for their site. | Both |

### Regulated client data
Integration work for fintech, healthcare or education clients may bring in:
- GLBA Safeguards Rule
- HIPAA (requires a Business Associate Agreement before you touch PHI)
- PCI DSS (never store card data; use the processor's hosted fields)
- FERPA
- SC's breach notification statute (S.C. Code §39-1-90)

Find out which data types are involved before quoting the work.
