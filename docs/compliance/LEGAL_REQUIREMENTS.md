# Legal Requirements Applicability Matrix

**Verification date:** 2026-12-07. Not legal advice. "Confidence" is the auditor's confidence in the applicability call, not in the law itself. Rows marked UNVERIFIED rest on secondary sources or on memory, and need a primary check before you rely on them.

Facts this matrix relies on ([BUSINESS_PROFILE.md](BUSINESS_PROFILE.md)):
- The business is a one-person US operation in South Carolina selling services to US businesses.
- The site sets no cookies, sells nothing, has no accounts and collects nothing server-side.
- Optional cookieless analytics may be enabled.

## Applicable

| Requirement | Jurisdiction | Why it applies | Thresholds / exemptions | Site evidence | Action | Reference | Confidence |
|---|---|---|---|---|---|---|---|
| FTC Act §5 (unfair or deceptive practices) | US federal | The site makes commercial claims, plus privacy and security promises | None | Claims in LC-07, LC-08, LC-11; privacy statements | Substantiate claims and keep the promises true | 15 U.S.C. §45; [ftc.gov](https://www.ftc.gov/legal-library/browse/statutes/federal-trade-commission-act) | High |
| SC Unfair Trade Practices Act | South Carolina | State equivalent of §5 for a SC business | None | Same as above | Same as above | S.C. Code §39-5-10 et seq. (UNVERIFIED citation) | Medium |
| Copyright | US | The site uses third-party fonts, icons and libraries, and publishes original content | None | [ASSET_LICENSES.md](ASSET_LICENSES.md) | Keep license notices; resolve unknown images | 17 U.S.C.; license texts | High |
| Trademark | US | The site names Buefy, GitHub, LinkedIn and client businesses | Nominative fair use covers accurate references | `about.vue`, `contact.vue`, `github_logo.png` (unused) | Use names descriptively only; remove the unused GitHub logo | 15 U.S.C. §1125 | High |

## Potentially applicable

| Requirement | Jurisdiction | Why it might apply | Thresholds / exemptions | Site evidence | Action | Reference | Confidence |
|---|---|---|---|---|---|---|---|
| CalOPPA | California | Covers any commercial website operator that collects PII from California residents, with no size threshold. A `mailto:` form arguably isn't collection *through the site*, but complying is cheap. | None by size | `/privacy` exists. It lacks a DNT statement and a third-party tracking statement. | Adopt [drafts/privacy-notice-DRAFT.md](drafts/privacy-notice-DRAFT.md) | Bus. & Prof. Code §§22575-22579; [CA AG guidance (PDF)](https://oag.ca.gov/sites/all/files/agweb/pdfs/cybersecurity/making_your_privacy_practices_public.pdf) | Medium |
| ADA Title III | US federal | Courts disagree on whether a business without a physical location must have an accessible website. Demand letters target small sites anyway. | No final DOJ Title III web rule (UNVERIFIED for 2026) | Good semantic baseline; manual QA not run | WCAG 2.2 AA target; run QA; publish statement | 42 U.S.C. §12182; DOJ web guidance (March 2022) | Medium |
| GDPR and UK GDPR | EU / UK | Art. 3(2) applies only if the site offers services to people in the EU or UK, or monitors their behaviour there. Neither is shown: the site has US-only signals and no profiling. | Not established | `areaServed`: SC, US | None unless EU/UK marketing starts (owner Q17) | GDPR Art. 3(2); EDPB Guidelines 3/2018 | Medium (likely not applicable) |
| ePrivacy Art. 5(3) / UK PECR reg. 6 | EU / UK | Would apply to storage access on devices in the EU or UK. The current storage is exempt (strictly necessary or user-requested). The cookieless beacon is debatable under the broad EDPB reading. | Strictly-necessary exemption | [COOKIE_INVENTORY.md](COOKIE_INVENTORY.md) | None now; revisit if EU targeting begins | [EDPB Guidelines 2/2023 v2 (7 Oct 2024)](https://edpb.europa.eu/system/files/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf) | Medium |
| SC data breach notification | South Carolina | Applies to anyone holding SC residents' computerized "personal identifying information": SSN, driver's license, or financial account numbers with access codes. The site holds none of these. **Client work may.** | Defined data elements only | None on the site | Know your duties when handling client data ([CLIENT_HANDOFF.md](CLIENT_HANDOFF.md)) | S.C. Code §39-1-90 | High (not triggered by the site) |
| FTC Endorsement Guides and Consumer Reviews Rule | US federal | Would apply the moment testimonials, reviews or endorsements appear. The case-study template already says "only if a real one exists." | None | No testimonials today | Use only genuine testimonials, with permission, and disclose any material connection | 16 CFR Part 255; 16 CFR Part 465 (effective Oct 2024) | High |
| CAN-SPAM | US federal | Would apply to commercial email: newsletters, cold outreach. Replies to inquiries are transactional. | None by size | No newsletter | If you start one: identify yourself, give a physical postal address, offer an opt-out, honour it within 10 business days | 15 U.S.C. §7701; 16 CFR Part 316 | High |
| CASL | Canada | Would apply to commercial email sent to Canadians | n/a | None | Only if you market to Canada | S.C. 2010, c. 23 | High (not triggered) |
| Local business license | SC municipality or county | Most SC localities license businesses operating there | Varies | n/a | Owner to confirm (Q3) | SC Act 176 of 2020 (UNVERIFIED) | Low |

## Not applicable (with reason)

| Requirement | Reason | Confidence |
|---|---|---|
| CCPA / CPRA | Applies only above $26,625,000 annual gross revenue (2025 CPI adjustment), or when buying, selling or sharing 100,000 or more consumers' data, or when 50% or more of revenue comes from selling or sharing data. A sole proprietor meets none of these. | High ([cppa.ca.gov thresholds](https://www.cppa.ca.gov/regulations/cpi_adjustment.html), checked 2026-12-07. The next adjustment is due in 2027.) |
| Other US state comprehensive privacy laws (VA, CO, CT, TX, OR, and others) | Thresholds are typically 100,000 or more consumers, or revenue from data sales. Texas's TDPSA exempts SBA-defined small businesses, apart from the sensitive-data sale rule, which isn't relevant here. | Medium (thresholds vary by state; re-check if traffic or the model changes) |
| South Carolina comprehensive privacy law | None enacted as of December 2026, per multiple 2026 secondary sources. Pending bills (for example S.932, the "Digital Choice Act") had no confirmed status. | Medium (UNVERIFIED against [scstatehouse.gov](https://www.scstatehouse.gov/sess126_2025-2026/bills/932). Check before relying on it.) |
| SC minors' social-media laws (2026-2027) | Cover social-media platforms. This site is not one. | High |
| COPPA | The site isn't directed to children and has no actual knowledge of collecting their data | High |
| TCPA | No calls or SMS | High |
| DMCA §512 safe harbor / designated agent | The site hosts no user content | High |
| European Accessibility Act | No EU market, and the microenterprise exemption covers services | High |
| Digital Services Act | Not an intermediary service | High |
| HIPAA, FERPA, GLBA, PCI DSS | No health, education, financial-account or card data on the site. **May apply to client projects**: see CLIENT_HANDOFF.md. | High (for the site) |
| Auto-renewal and subscription laws | Nothing is sold on the site | High |
| Professional licensing | Software development isn't a licensed profession in SC | Medium (UNVERIFIED) |

## Sources consulted (2026-12-07)

- CPPA, [Updated Monetary Thresholds in CCPA](https://www.cppa.ca.gov/regulations/cpi_adjustment.html)
- California AG, [Making Your Privacy Practices Public (PDF)](https://oag.ca.gov/sites/all/files/agweb/pdfs/cybersecurity/making_your_privacy_practices_public.pdf). Bus. & Prof. Code §22575 at [california.public.law](https://california.public.law/codes/ca_bus_and_prof_code_section_22575)
- EDPB, [Guidelines 2/2023 on the technical scope of Art. 5(3) ePrivacy, v2.0](https://edpb.europa.eu/system/files/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf)
- SC Legislature, [2025-2026 Bill 932](https://www.scstatehouse.gov/sess126_2025-2026/bills/932). Secondary summaries of SC privacy status (for example [datatactic.net](https://datatactic.net/privacy-law/sc)) were used only to find the primary sources.
