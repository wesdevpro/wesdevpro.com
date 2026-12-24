# Cookie and Tracking Inventory

**Date:** 2026-12-07. **Method:**
- Searched the source for storage and cookie APIs.
- Read the storage code in the installed dependencies (`@nuxtjs/color-mode`, `@nuxt/content`).
- Scanned the built `src/dist/` HTML for third-party resource hosts and tracker signatures.

**Not done:** live browser inspection on production. See "Production verification" below.

## Inventory

| Identifier | Type | Provider | Purpose | Category | Domain | Expiry | Trigger | Data | 3rd-party transfer | Consent needed? | Source | Verified |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `nuxt-color-mode` | localStorage | First party (`@nuxtjs/color-mode`) | Remember the light or dark theme the visitor picked | Functional, user-requested | wesdevpro.com | Until cleared | Visitor clicks the theme toggle (the module may also write the resolved value on load) | `"light"`, `"dark"` or `"system"` | None | No (US). Exempt under EU/UK user-requested functionality. | `node_modules/@nuxtjs/color-mode/dist/module.mjs:127-128`; `src/nuxt.config.ts:122-127` | Code read |
| `content_checksum_*`, `content_*` (compressed dump) | localStorage | First party (`@nuxt/content`) | Cache the site's own public content database so client-side navigation works without refetching | Strictly necessary | wesdevpro.com | Until cleared or the checksum changes | Client-side navigation that queries content | Public site content only; **no personal data** | None | No | `node_modules/@nuxt/content/dist/runtime/internal/database.client.js:87-97` | Code read |
| SQLite WASM worker (OPFS) | Origin Private File System (possible) | First party (`@sqlite.org/sqlite-wasm`) | Ships with the content database. Whether Nuxt Content uses OPFS persistence or in-memory only is UNVERIFIED. | Strictly necessary | wesdevpro.com | n/a | Content queries | Public site content only | None | No | `dist/_nuxt/sqlite3-opfs-async-proxy.*.js` | **Pending**: confirm in DevTools > Application |
| Cloudflare Web Analytics beacon | Script, no storage (per Cloudflare) | Cloudflare | Aggregate page-view counts | Analytics (cookieless) | static.cloudflareinsights.com, cloudflareinsights.com | n/a | Page load, **only if `NUXT_PUBLIC_CF_BEACON_TOKEN` is set** | See DATA_INVENTORY D4 | Cloudflare (US) | Not under US law. Debatable under the EU's broad Art. 5(3) reading (LEGAL_REQUIREMENTS.md). | `src/app/app.vue:99-110` | **Absent from the local build**; production UNKNOWN |
| Cloudflare Turnstile | Script and iframe | Cloudflare | Contact form spam check | Strictly necessary for the form | challenges.cloudflare.com | n/a | The visitor starts filling in the contact form; never on page load | See DATA_INVENTORY D7 | Cloudflare (US) | No (US) | `src/app/composables/useTurnstile.ts` | Test key only, 2026-12-24: no cookie or storage. **Pending** with the real key. |

**Cookies:** none set by the site. Netlify doesn't set cookies on static responses (UNVERIFIED; confirm in production response headers).

**Categories with no entries:** marketing and advertising, session replay, social widgets, tag managers, embedded video or maps, chat.

## Consent determination

No consent mechanism is required, and none was added. The reasoning is in [AUDIT_REPORT.md](AUDIT_REPORT.md), LC-20. In short:
- Nothing optional runs that consent would need to gate.
- A banner would be cosmetic, which is exactly what the audit brief warns against.
- Global Privacy Control and Do Not Track signals have nothing to switch off.

The draft privacy notice says so honestly instead of claiming to "honour" them.

**Guard:** `src/scripts/check-dist.mjs` (`ALLOWED_THIRD_PARTY_HOSTS`, `TRACKER_PATTERN`) fails `npm run check` and CI if a new host or a known tracker appears. **Registering a new host there means updating this file and the privacy notice in the same commit.**

## If something consent-requiring is ever added

Examples: Google Analytics, a Meta Pixel, YouTube embeds, Calendly, reCAPTCHA. Then:
1. Re-run this inventory.
2. Prefer a privacy-preserving alternative first:
   - stay with Cloudflare analytics
   - use `youtube-nocookie.com` behind a click-to-load facade
   - use Cloudflare Turnstile (no cookies by design; verify) instead of reCAPTCHA
3. If consent is still needed, build a small first-party consent composable rather than buying a CMP. It needs:
   - opt-in by default
   - Accept, Reject and Manage with equal prominence
   - category gating before script injection
   - a versioned stored record
   - a permanent "Cookie settings" footer link
   - GPC treated as a rejection

## Production verification (owner)

On https://wesdevpro.com, in a fresh private window:
1. DevTools > Application > Cookies: expect none for wesdevpro.com.
2. Application > Local Storage: expect only `nuxt-color-mode` and `content_*`.
3. Application > Storage > OPFS: note whether anything appears, and update the SQLite row above.
4. Network tab, filter "third-party": expect `static.cloudflareinsights.com` and `cloudflareinsights.com` only if the token is set. Nothing else, except `challenges.cloudflare.com` and `forms.wesdevpro.com` when using the contact form. (The GitHub author avatar was self-hosted on 2026-12-08 as `public/images/author-wesdevpro.png`.)
