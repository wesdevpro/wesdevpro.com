# Legal Compliance, Privacy and Risk Audit

**Date:** 2026-12-07 · **Scope:** the repository at `08fd575` and its built `src/dist/`. The live site and the Netlify dashboard were not inspected. · **Prepared by:** Claude Code, for Wesley Ford.

> This is a technical and risk audit, not legal advice. Nothing here certifies compliance with any law. Items marked **Attorney** need a qualified lawyer's review.

Related documents in this folder:
- [BUSINESS_PROFILE.md](BUSINESS_PROFILE.md): verified facts and the owner questionnaire.
- [LEGAL_REQUIREMENTS.md](LEGAL_REQUIREMENTS.md): which laws apply.
- [DATA_INVENTORY.md](DATA_INVENTORY.md) and [COOKIE_INVENTORY.md](COOKIE_INVENTORY.md)
- [ASSET_LICENSES.md](ASSET_LICENSES.md) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)
- [LEGAL_REVIEW.md](LEGAL_REVIEW.md)
- [CLIENT_HANDOFF.md](CLIENT_HANDOFF.md)
- [IMPLEMENTATION_LOG.md](IMPLEMENTATION_LOG.md)
- [TEST_RESULTS.md](TEST_RESULTS.md)
- [MAINTENANCE_CHECKLIST.md](MAINTENANCE_CHECKLIST.md)
- [drafts/](drafts/): unpublished legal text awaiting approval.

## 1. Executive summary

wesdevpro.com is a static brochure site for a one-person software business. As built, it has a very small legal surface:
- No cookies.
- No accounts.
- No payments.
- No server-side data collection. The contact form hands off to the visitor's own email app.
- No advertising.
- No third-party scripts other than an optional, cookieless Cloudflare analytics beacon.

**A cookie consent banner is not required and was not added** (LC-20). The site stores two kinds of data in the browser's localStorage, both first-party and neither used for tracking:
- the visitor's theme choice
- a cache of the site's own content

The most important risks sit **outside the website code**:
- **LC-01:** an unresolved legal identity. The footer copyright names a brand, not a person or entity, and client work appears to be done as a sole proprietor.
- **LC-02:** the overlap between full-time employment and client work, which the site advertises.
- **LC-03:** whether client contracts deliver the "full ownership" the About page promises.

These are business and contract questions for the owner and an attorney. Code can't fix them.

On the website itself:
- The privacy notice is accurate in what it says, but it leaves out browser storage, a Do Not Track statement, and email retention (LC-04). A revised draft is in `drafts/`.
- A few marketing and portfolio claims need substantiation (LC-07, LC-08, LC-11).
- Unused images of unknown origin are published in the public repo (LC-06).

**Overall risk: LOW for the website, MEDIUM for the business around it.**

**Launch status: CONDITIONALLY READY.** The site is already live and nothing found requires taking it down. The conditions are the owner answers in BUSINESS_PROFILE.md and approval of the drafts.

## 2. Website overview

Nuxt 4 / Vue 3 / Buefy, prerendered with `nuxt generate` (`netlify-static` preset) and hosted on Netlify. It has 11 public routes:
- `/`
- `/about`
- `/services`, plus 3 service pages
- `/work`, plus case studies
- `/blog`, plus posts
- `/contact`
- `/privacy`

Prerendered JSON at `/.well-known/mcp.json` and `/api/mcp/*` describes the site's public pages for AI agents. It contains no personal data beyond what the pages already show. Full profile: [BUSINESS_PROFILE.md](BUSINESS_PROFILE.md).

## 3. Findings

Severity follows the brief: CRITICAL, HIGH, MEDIUM, LOW, INFORMATIONAL. **Confirmed** means it was seen in code or config. **Suspected** means it depends on facts the repo can't show.

| ID | Category | Severity | Type | Status |
|---|---|---|---|---|
| LC-01 | Business identity | HIGH | Confirmed | Owner and Attorney |
| LC-02 | Employment / IP | HIGH | Suspected | Owner and Attorney |
| LC-03 | Client contracts | HIGH | Suspected | Owner and Attorney |
| LC-04 | Privacy notice completeness | MEDIUM | Confirmed | Draft ready |
| LC-06 | Asset provenance (public repo) | MEDIUM | Confirmed | Owner decision |
| LC-07 | Portfolio claims and permission | MEDIUM | Confirmed | Owner |
| LC-22 | Theater case study contradicts the real engagement | MEDIUM | Confirmed | Owner (entry is offline) |
| LC-08 | Unsubstantiated credential | MEDIUM | Confirmed | Owner |
| LC-09 | CSP not enforced | MEDIUM | Confirmed | Tracked in QA_REPORT.md |
| LC-10 | No tracking-regression guard | MEDIUM | Confirmed | **Implemented** |
| LC-11 | AI and data-handling promises | MEDIUM | Confirmed | Owner |
| LC-05 | Font Awesome license not shipped | LOW | Confirmed | **Implemented** |
| LC-12 | Third-party avatar request | LOW | Confirmed | Disclosed, optional fix |
| LC-13 | No privacy link at point of collection | LOW | Confirmed | **Implemented** |
| LC-14 | No accessibility statement; manual a11y QA not run | LOW | Confirmed | Draft ready |
| LC-15 | No Terms of Use | LOW | Confirmed | Draft ready (optional) |
| LC-16 | Repo license undefined | LOW | Confirmed | Owner decision |
| LC-17 | Unused third-party personal records in repo | LOW | Confirmed | Owner decision |
| LC-18 | Footer year frozen at build time | INFO | Confirmed | None needed |
| LC-19 | No copyleft obligations in dependencies | INFO | Confirmed | None |
| LC-20 | Consent banner determination | INFO | Confirmed | Documented |
| LC-21 | No secrets in tracked files | INFO | Confirmed | None |

### LC-01: Legal identity unresolved (HIGH)
- **Evidence:**
  - `src/app/app.config.ts:2` sets `legalName: 'wesdevpro'` with a TODO.
  - `src/app/components/NavFooter.vue:21` renders "© {year} wesdevpro".
  - JSON-LD (`app.vue:56`) presents "wesdevpro" as an `Organization`.
- **Impact:**
  - "wesdevpro" isn't a legal person, so the copyright notice names no one who can hold copyright.
  - If client work is done as a sole proprietor, contract and negligence claims reach personal assets.
  - Presenting a brand as an organization is fine. Presenting it as an entity that doesn't exist, in contracts or on invoices, isn't.
- **Update 2026-12-07:** the owner plans to form **a South Carolina LLC** soon. That settles the entity choice. Five things follow from it:
  1. **Until formation, set the copyright holder to "Wesley Ford".** The current footer and JSON-LD are otherwise fine.
  2. **Watch out for contracts signed before formation.** Agreements you sign before the LLC exists bind you personally, and the LLC doesn't automatically take them over. Either wait to sign new client agreements (including the Orangeburg Part-time Players one) until the LLC exists, or have the LLC formally adopt or assume them afterwards. An attorney should advise on which.
  3. **Move the assets to the LLC after formation.** Assign the copyright in the site and your reusable code to it in writing. Move the domain, Netlify, GitHub org and email accounts into its name, or document that you license them to it.
  4. **Keep the liability protection intact.** Use a separate bank account, and sign everything as "[Name] LLC, by Wesley Ford, Member". Mixing personal and LLC funds weakens the shield.
  5. **Update the site once formed:**
     - `app.config.ts` `legalName` (the footer reads it)
     - the JSON-LD `Organization` name (`app.vue:58`)
     - "I" in the privacy notice draft
     
     Also confirm any local SC business license obligations. South Carolina's local business licensing was standardized by Act 176 of 2020 (UNVERIFIED: confirm with your city or county).
- **Responsible:** Owner and Attorney. **Attorney review:** Yes.

### LC-02: Full-time employment and client work (HIGH, suspected)
- **Evidence:**
  - `about.vue:12`: "I work full-time as a software engineer and take on a small number of client projects alongside it."
  - `HomeProof.vue:25`: "full-time as a software engineer in financial technology."
- **Impact:** Many tech employment agreements assign the employer rights in inventions or code made during employment, sometimes even off-hours, and restrict outside work. In that case the employer could claim the client deliverables, which would breach the ownership promise in LC-03. The site publicly documents the side work.
- **Remediation:**
  - Review the employment agreement with an attorney.
  - Get written employer approval if the agreement requires it.
  - Never use employer equipment, time, or code for client work.
- **Responsible:** Owner and Attorney. **Attorney review:** Yes.

### LC-03: Client-contract framework (HIGH, suspected)
- **Evidence:**
  - `about.vue:25`: "At handover, you get the source code and every account, which means full ownership and not just access."
  - `custom-software.md:38`: "a specific timeline in the written scope before any work starts."
- **Impact:** Website statements can be read as part of the bargain or as representations. Full ownership is impossible for:
  - third-party libraries (they're licensed, not owned)
  - any reusable code you keep
  
  Without a written agreement covering IP, warranty disclaimers, liability caps, payment, data protection and acceptance, the developer carries open-ended risk. No public disclaimer can substitute for that agreement.
- **Remediation:**
  - Use an attorney-reviewed MSA or development agreement with an SOW for every project. See [CLIENT_HANDOFF.md](CLIENT_HANDOFF.md), section 2.
  - Optionally soften the About page line to "you own the code written for you, and every account is in your name," once the contract template matches.
- **Responsible:** Owner and Attorney. **Attorney review:** Yes.

### LC-04: Privacy notice gaps (MEDIUM)
- **Evidence:** `src/app/pages/privacy.vue`. What it says is accurate. What it leaves out:
  - **Browser storage.** The site writes `nuxt-color-mode` and `content_*` keys to localStorage (see [COOKIE_INVENTORY.md](COOKIE_INVENTORY.md)). The notice says only that there are no "advertising or tracking cookies."
  - **Do Not Track.** There is no statement on how the site responds to DNT (CalOPPA, Bus. & Prof. Code §22575(b)(5)), and none on Global Privacy Control.
  - **Email.** The notice gives no retention period for inquiry emails and doesn't name the email provider as a recipient.
  - **Analytics.** "I use Cloudflare Web Analytics" can't be confirmed from the repo. The local build has no beacon. Over-disclosure is harmless, but the notice should match production.
  - **Children.** There is no children's statement. It isn't legally required here, but it's conventional and cheap.
- **Impact:** CalOPPA needs a conspicuously posted policy with specific disclosures. It applies regardless of business size if PII is collected from California residents. Whether a `mailto:` form counts as collection through the site is debatable, and complying costs a paragraph. An FTC Section 5 deception risk would arise only if a statement were false. None are.
- **Remediation:** Review and approve [drafts/privacy-notice-DRAFT.md](drafts/privacy-notice-DRAFT.md), then port it to `privacy.vue` and bump `UPDATED`.
- **Responsible:** Owner. **Attorney review:** Recommended, not essential.

### LC-05: Font Awesome license not shipped with its fonts (LOW)
- **Evidence:**
  - `src/public/fonts/fa-*.woff2` are Font Awesome Free webfonts (SIL OFL 1.1).
  - The `/*! … */` attribution banner in `buefy.css:2-6` is removed by minification. `src/dist/_nuxt/*.css` contains no `fontawesome.com` string.
  - The three text fonts already ship their OFL files in `public/fonts/licenses/`. Font Awesome's didn't.
- **Reference:** SIL OFL 1.1, condition 2 (the copyright and license must accompany copies, either as stand-alone text files or in metadata). The CC BY 4.0 part of the Font Awesome license covers the SVG and JS icon packages, which this site doesn't use.
- **Status:** **Implemented.** Added `src/public/fonts/licenses/FontAwesome-Free-LICENSE.txt`, copied from the installed package.

### LC-06: Images of unknown origin in a public repo (MEDIUM)
- **Evidence:** These files in `src/app/assets/images/` are referenced nowhere, so they are not in the built site. They are still published in the public GitHub repo:
  - `hero-image.jpg` (3.4 MB)
  - `future.jpg`
  - `tower.png`
  - `background.svg`
  - `hero-desk.svg`
  - `LinkedIn-Banner.jpg`
  - `brand-logo.png`
  - `full-logo.png`
  - `wesdevpro-full-logo*.svg`
  - `github_logo.png`
  
  No provenance metadata was found. The only embedded copyright string is the standard HP sRGB colour profile, which says nothing about authorship.
- **Impact:** A stock or AI-generated image with a license that bars redistribution would be infringed by the public repo, even though the site never shows it. `github_logo.png` is GitHub's trademark.
- **Remediation:**
  - Delete the unused images (recommended), or record their sources in [ASSET_LICENSES.md](ASSET_LICENSES.md).
  - Deleting won't purge git history. That only matters if a rights holder complains.
- **Responsible:** Owner. **Status:** Not changed. Deleting files needs your approval.

### LC-07: Portfolio claims about a client (MEDIUM)
- **Evidence:**
  - `content/work/imagine-land-works.md:3,28,34` say the client is "licensed and insured" and name the business and its location.
  - `bluebird-theatre.md` is `offline: true` and unpublished. Good.
- **Impact:**
  - A licensing or insurance claim about another business is a factual claim you would have to support.
  - Naming a client implies an endorsement, and it should have the client's permission.
- **Remediation:**
  - Get written (email is fine) permission from the client to be featured.
  - Either confirm the licensed and insured facts (the client's license number or certificate) or say "as the company describes itself."
- **Responsible:** Owner.

### LC-22: The theater case study contradicts the real engagement (MEDIUM, before publishing)
- **Evidence:** `content/work/bluebird-theatre.md` says three things that no longer hold:
  - "concept site … built on my own initiative rather than as paid client work"
  - "not a delivered client engagement"
  - "a local community theater", with no name

  The owner says (2026-12-07) that wesdevpro is building the site **for** The Orangeburg Part-time Players, a 501(c)(3) ([ProPublica](https://projects.propublica.org/nonprofits/organizations/570779352)). The entry is `offline: true`, so nothing false is public today.
- **Impact:** Once published, the entry must describe the engagement accurately. Naming the organization needs their permission.
- **Remediation:** Before setting `offline: false`:
  - Rewrite the entry to match what actually happened: a commissioned site, or a concept that became one.
  - Use the name they approve.
  - Get written OK to feature them.
  - Describe them as a nonprofit community theater. They're accurately a 501(c)(3); "charity" isn't needed.
- **Responsible:** Owner. **Status:** Content not changed; it stays offline.

### LC-08: Certification claim lacks an issuer (MEDIUM)
- **Evidence:** `about.vue:21,34`, "Software Architecture Foundations certified." An existing TODO says to add the issuer and year.
- **Reference:** FTC Act §5, misrepresenting qualifications.
- **Remediation:** Add the issuer and year, or remove the claim. This is a substantiation step, not a suggestion that the claim is false.

### LC-09: CSP is Report-Only (MEDIUM)
Already tracked. See `netlify.toml:21-29` and docs/QA_REPORT.md, section 2a. It's relevant here because enforcing the CSP is what stops an injected third-party script from loading. Enforce it after the deploy-preview check.

### LC-10: Nothing stopped a tracker from shipping unnoticed (MEDIUM)
- **Evidence:** The no-banner determination (LC-20) holds only while no consent-requiring technology is added. Before this audit nothing enforced that.
- **Status:** **Implemented.** `src/scripts/check-dist.mjs` now fails the build check (which runs in CI) when a page:
  - loads a resource from any third-party host not on an allowlist (Cloudflare beacon, GitHub avatars)
  - contains a known tracker signature (GTM, GA, Meta Pixel, Clarity, Hotjar, LinkedIn Insight, TikTok, DoubleClick)
  - lacks a link to `/privacy`
- **Verification:** The logic was dry-run with equivalent `grep` patterns against the current `dist/` and found no false positives. The script itself has **not been executed**. See [TEST_RESULTS.md](TEST_RESULTS.md).

### LC-11: AI and data-handling promises (MEDIUM)
- **Evidence:**
  - `content/services/custom-software.md:42`: "I choose providers whose terms say they don't train on your data. Sensitive fields can be stripped out or kept on your own systems."
  - `src/app/pages/services/index.vue:44`: "someone on your team approves it before anything is sent, saved, or charged."
- **Impact:** These are specific, checkable privacy and security commitments. The FTC treats broken privacy promises as deceptive. The FTC has pursued AI-related claims specifically, as in its 2024 "Operation AI Comply."
- **Remediation:**
  - Keep a short list of the AI providers you use, with the relevant terms clause and the date you checked it.
  - Mirror the commitments in client contracts.
  - Reword if any provider's terms change.
- **Responsible:** Owner.

### LC-12: Blog avatar loads from GitHub (LOW)
- **Evidence:** `src/app/components/blog/AuthorCard.vue:3` uses `avatars.githubusercontent.com` (`content/authors/wesdevpro.json:3`). Visitors' IP addresses go to GitHub.
- **Status:** Already disclosed in `/privacy`.
- **Optional fix:** Self-host the avatar in `public/images/authors/` and drop the host from the CSP and the allowlist. This would matter only if EU visitors became a focus. A German court fined a site for sending IPs to Google Fonts (LG München I, 3 O 17493/20, 2022).

### LC-13: No privacy link where the form collects data (LOW)
- **Status:** **Implemented.** The contact form's submit hint (`src/app/pages/contact.vue:147`) now links to `/privacy`. There's no "I agree" checkbox, and none is needed: the form is not a contract, and the visitor sends the email themselves.

### LC-14: Accessibility statement and manual QA (LOW)
- **Evidence:** The code is in good shape:
  - skip link (`layouts/default.vue`)
  - labelled fields and `aria-invalid` errors (`contact.vue`)
  - ARIA tabs (`WorkflowBench.vue`; at audit time, `HomeAutomationDemos.vue`)
  - `lang="en"`
  - one `<h1>` per page and alt text, both enforced by `npm run check`
  
  However, the manual matrix and the Lighthouse runs in docs/QA_REPORT.md, sections 3-4, are still blank.
- **Reference:** WCAG 2.2 AA is the target. ADA Title III's application to websites is unsettled in the 4th Circuit (UNVERIFIED for 2026).
- **Remediation:**
  - Run the QA matrix.
  - Then publish [drafts/accessibility-statement-DRAFT.md](drafts/accessibility-statement-DRAFT.md), listing any limitations found.
  - Do not install an overlay widget.

### LC-15: No Terms of Use (LOW)
Not legally required for a brochure site with no transactions. A short version helps with three things:
- the license for code samples in blog posts
- an "informational, not professional advice" disclaimer
- a statement that the site isn't a contract offer

The draft is [drafts/terms-of-use-DRAFT.md](drafts/terms-of-use-DRAFT.md). It's optional, and it needs an attorney before you add limitation-of-liability or governing-law terms.

### LC-16: Public repo without a LICENSE (LOW)
With no license, all rights are reserved by default, which protects the content. The owner should confirm that's the intent. If the code is ever opened (MIT, for example), keep the blog, case-study text and brand assets reserved, with a separate notice.

### LC-17: Unused author records (LOW)
- **Evidence:** `content/authors/sergix.json`, `kikuomax.json` and `unknown.json` hold other people's names, profile URLs and avatar URLs. No published post uses them.
- **Remediation:** These are public profile facts, so the risk is negligible. Delete them unless a post will credit those people.

### LC-18: Footer year computed at build time (INFO)
`NavFooter.vue:21` renders `new Date().getFullYear()` during prerender, so the year updates on the next deploy. This is harmless: a copyright notice's year is informative only.

### LC-19: Dependency licenses (INFO)
Of the 1,150 lockfile packages, most are MIT, ISC, Apache-2.0 or BSD. None imposes copyleft obligations on this site:
- `lightningcss` (MPL-2.0) is a build tool, and none of its files ship.
- `node-forge` is dual BSD-3-Clause or GPL-2.0. Choose BSD.
- `caniuse-lite` (CC-BY-4.0) is build-time data.

Details are in [ASSET_LICENSES.md](ASSET_LICENSES.md).

### LC-20: Cookie consent banner not required (INFO)
**Determination:** The built site sets **no cookies**. It loads no advertising, social, session-replay, or tag-manager code. Its only browser storage is:

| Storage | Purpose | Exemption |
|---|---|---|
| `nuxt-color-mode` | The visitor's own theme choice | User-requested functionality |
| `content_*` | A cache of the site's own public content, used for client-side navigation | Necessary to deliver the requested service |

Both fall under the exemptions that EU and UK rules (ePrivacy Art. 5(3), PECR reg. 6) recognize. Cloudflare Web Analytics, when enabled, uses no cookies or storage. US law requires no consent for any of this.

So no banner was added. A banner here would be noise and might suggest tracking that doesn't exist. The determination is enforced by LC-10. It must be re-made if any of these are added:
- an analytics or marketing tool
- an embed (YouTube, Maps, Calendly)
- reCAPTCHA or Turnstile
- a chat widget

**Caveat:** EDPB Guidelines 2/2023 (v2, adopted 7 Oct 2024) read Art. 5(3) broadly, so a cookieless beacon could still count. This would matter only if the site targeted EU users ([LEGAL_REQUIREMENTS.md](LEGAL_REQUIREMENTS.md)).

### LC-21: Secrets (INFO)
A pattern search of tracked files found no keys, tokens or credentials. The only environment variables are `NUXT_PUBLIC_CF_BEACON_TOKEN` and `NUXT_PUBLIC_GOOGLE_SITE_VERIFICATION`. Both are public by design, since they're rendered into the page.

## 4. Prioritized recommendations

1. Answer the [BUSINESS_PROFILE.md](BUSINESS_PROFILE.md) questionnaire. Questions 1-9 settle LC-01 to LC-03 and LC-07.
2. Book an attorney consult covering the entity, the employment agreement and a client contract template (LC-01 to LC-03). This is the highest-value step.
3. Approve and publish the revised privacy notice (LC-04).
4. Run `npm run check` to confirm the new guard (LC-10), then commit.
5. Delete the unused images and author records (LC-06, LC-17).
6. Fix the claims: add the certification issuer, confirm portfolio permission, keep an AI-provider record (LC-07, LC-08, LC-11).
7. Run the a11y QA matrix, publish the accessibility statement, and enforce the CSP (LC-14, LC-09).
