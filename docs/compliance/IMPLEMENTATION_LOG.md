# Implementation Log

**Date:** 2026-12-07. **Mode:** audit, then implement. Only safe, reversible technical changes were made. No legal text was published. No dependencies were added. The owner committed and pushed the changes in `f69ff91`, so they're live. A later commit, `ce81c49`, enforced the CSP and rebuilt the contact form.

## Files changed

| File | Change | Finding | Revert |
|---|---|---|---|
| `src/scripts/check-dist.mjs` | Added `ALLOWED_THIRD_PARTY_HOSTS`, `TRACKER_PATTERN` and `thirdPartyHosts()`. `check()` now fails a page that loads from an unregistered third-party host, contains a known tracker signature, or has no link to `/privacy`. | LC-10, LC-20 | Remove the added block and the three checks |
| `src/app/pages/contact.vue:152` (line 147 before `ce81c49`) | The submit hint now ends with "The privacy notice covers what happens after you send it.", linking to `/privacy` | LC-13 | Delete the sentence |
| `src/public/fonts/licenses/FontAwesome-Free-LICENSE.txt` | **New.** Copied unchanged from `node_modules/@fortawesome/fontawesome-free/LICENSE.txt` (v7.3.1) | LC-05 | Delete the file |
| `src/public/third-party-notices.txt` | **New.** Plain-text notices for the principal open-source components shipped to browsers, served at `/third-party-notices.txt` | LC-19 / THIRD_PARTY_NOTICES.md | Delete the file |
| `docs/compliance/*.md` | **New.** 12 audit deliverables | n/a | n/a |
| `docs/compliance/drafts/*.md` | **New.** Privacy notice v2, accessibility statement and Terms of Use. **Unpublished.** | LC-04, LC-14, LC-15 | n/a |

## Decisions

1. **No cookie banner or consent manager.** Nothing on the site requires consent (LC-20). A banner would be cosmetic, and the check-dist guard enforces the determination instead.
2. **No new legal pages were routed.** The drafts stay in `docs/` until approved (LEGAL_REVIEW.md, section B). The live `/privacy` is accurate, so leaving it in place until v2 is approved creates no risk.
3. **The footer and `app.config.ts` were left alone.** The copyright holder and legal name are business facts the owner must confirm (Q1, Q2).
4. **No files were deleted.** Removing the unused images and author records needs owner approval (LC-06, LC-17).
5. **The `/third-party-notices.txt` link isn't in the footer yet.** It's served and discoverable. Adding a footer link is optional. Do it together with any `/accessibility` or `/terms` links so the footer changes once.
6. **No centralized legal config module.** At this site's size, `app.config.ts` (`legalName`, `contactEmail`) plus the `UPDATED` constant in `privacy.vue` are enough. Revisit if more legal pages are added: put the effective dates and versions in `app.config.ts` then.
7. **The avatar stays hotlinked.** It's disclosed, low risk, and it updates when the GitHub photo changes (LC-12).

## Outstanding limitations

- `check-dist.mjs` is regex-based. It catches tracker hosts and signatures in prerendered HTML, but not scripts injected at runtime by already-allowed code, and not changes made in the Netlify dashboard (for example, snippet injection). Check those in production (COOKIE_INVENTORY.md).
- The notices file lists the principal packages, not every bundled module (see THIRD_PARTY_NOTICES.md).
- Whether the SQLite WASM layer persists to OPFS is unverified.
