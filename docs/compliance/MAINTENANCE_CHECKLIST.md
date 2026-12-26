# Compliance Maintenance Checklist

## Re-run this audit when any of these happen

- Analytics, advertising or another third-party script is added. `npm run check` will fail and point you back here.
- An embed is added: video, maps, a scheduling widget, CAPTCHA, chat.
- The contact flow changes: a new field, a stored copy of inquiries (a Microsoft List or CRM counts), or a different sender than the contact form's Cloudflare Worker.
- A newsletter or any marketing email starts (CAN-SPAM).
- Testimonials or reviews are added (FTC Endorsement Guides, Consumer Reviews Rule).
- Payments, accounts or subscriptions are introduced.
- You start marketing outside the US (GDPR, UK GDPR, CASL).
- The legal entity, the contact email or the email provider changes.
- Hosting moves off Netlify.
- A new major version of Nuxt, Buefy or Nuxt Content arrives. Check whether its browser storage behaviour changed.

## Recurring

| When | Task |
|---|---|
| Every deploy | CI runs lint, generate and `npm run check`. The check includes the third-party host, tracker and privacy-link guard. |
| Monthly | Delete the record and emails of inquiries that closed without a project more than 12 months ago. The privacy notice promises it. |
| Quarterly | Production storage and network check (COOKIE_INVENTORY.md, "Production verification"). |
| Every 6 months | Re-read `/privacy` against reality. Re-check the AI providers' training terms (LC-11). Spot-check accessibility with a keyboard and a screen reader on the home and contact pages. |
| Yearly | Re-verify the legal applicability rows marked UNVERIFIED or Medium in LEGAL_REQUIREMENTS.md: state privacy laws, the CCPA threshold (next CPI adjustment due 2027), and the SC legislature. Refresh THIRD_PARTY_NOTICES.md and `public/third-party-notices.txt` from the lockfile. Review the case studies with the clients concerned. |

## Automated checks in place

`src/scripts/check-dist.mjs`, which runs in `.github/workflows/build-test.yml`, checks:
- titles, descriptions, canonical links, `lang`
- one `<h1>` per page and image alt text
- no em dashes, visible TODOs or placeholder text
- **new:** no unregistered third-party resource hosts
- **new:** no known tracker signatures
- **new:** a `/privacy` link on every page

These checks catch regressions. They don't prove compliance. Runtime-injected scripts and Netlify dashboard settings stay outside what they can see.
