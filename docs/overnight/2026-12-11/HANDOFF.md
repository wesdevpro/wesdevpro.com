# Handoff, overnight run 2026-12-11

**Status: PARTIAL.** The five interactions and the CMS files are done,
verified in a browser and committed. The CMS cannot log in on production
until you do the owner steps below. Three of its four collections stay
BLOCKED until you apply a small content patch. Lighthouse results are in
`QUALITY_REPORT.md`.

## Where things are

- Worktree: `D:\Sources\wesdevpro\wesdevpro.com-overnight`
- Branch: `overnight/production-readiness-cms`, cut from `ccabce8`
- Commits: local only, **GPG-signed**, not pushed, no PR. Your main checkout
  and its uncommitted edits were not touched.
- No dependency changes: `package.json`, `package-lock.json` and
  `buefy.css` are byte-identical to `ccabce8`.

The brief asked for files at the repo root. They are in this folder instead,
so the previous run's `docs/overnight/*` files stay untouched:

| Brief's name | Here |
|---|---|
| `BASELINE.md` | `docs/overnight/2026-12-11/BASELINE.md` |
| `PLAN.md` | `docs/overnight/2026-12-11/PLAN.md` |
| `RESEARCH.md` | `docs/overnight/2026-12-11/RESEARCH.md` |
| `PROGRESS.md` | `docs/overnight/2026-12-11/PROGRESS.md` |
| `QUALITY_REPORT.md` | `docs/overnight/2026-12-11/QUALITY_REPORT.md` |
| `INTERACTION_PROPOSALS.md` | `docs/overnight/2026-12-11/INTERACTION_PROPOSALS.md` |
| `HANDOFF.md` | this file |
| `CMS.md` | `docs/CMS.md` |

## What changed

| Commit | What |
|---|---|
| `feat: link hero word to its workflow example` | I1. The word opens the matching bench tab; a companion link (later given a fixed label, below) is the keyboard path |
| `feat: add copy buttons to code blocks` | I3 |
| `feat: add copy-link buttons to prose headings` | I4 |
| `feat: let visitors mark a process step` | I5 |
| `feat: add a live Buefy demo to the case study` | I2 |
| `perf: load the first blog card image eagerly` | Tried for the /blog mobile score; reverted below |
| `build: skip search checks on noindex pages` | So `/admin/` passes `npm run check` (narrowed later) |
| `feat: add Decap CMS at /admin` | Vendored Decap 3.19.0, config, `X-Robots-Tag` rule, notices, `docs/CMS.md` |
| `revert: eager first blog card image` | A/B showed no effect (LCP 2.93 s both ways) |
| `fix: make process steps plain toggles` | Review finding |
| `fix: copy button review findings` | Review findings |
| `fix: unique ids and danger text in Buefy demo` | Review findings |
| `fix: release hero word on a cancelled press` | Review finding |
| `build: exempt only /admin from search checks` | Review finding |
| `fix: require author username in the CMS` | Review finding |
| `docs: …` | CHANGELOG, the normalization patch and this folder |
| `fix: give the hero examples link a fixed label` | Open decision 1, decided by Fable |
| `perf: keep in-browser SQLite out of the entry` | Open decision 2, decided by Fable |
| `docs: …` | These docs, updated for the two commits above |

The revert and the narrowed check are new commits on top, not rewritten
history. The whole branch was later re-signed in place, which changed every
hash but no content (checked: the tree matched the unsigned branch).
The unsigned original is kept as the local branch
`overnight/pre-sign-backup`; delete it when you no longer need it.

## Owner actions

In order. Only the first was done for you, at your request.

1. **Sign the commits before pushing.** Done: every commit shows `G` in
   `git log --format='%h %G? %s' ccabce8..`.
2. **Merge your RotatingWord edit.** Your uncommitted 700 → 400 ms change in
   the main checkout's `RotatingWord.vue` was left alone. This branch did not
   touch those transition lines, so it should merge cleanly. Check the word
   after merging.
3. **Decide the `/admin` header policy.** Login is blocked until you do:
   the site-wide CSP also applies to `/admin/` and blocks `api.github.com`.
   The exact proposed policy, the COOP change for the login popup, and the
   two safe options (an `/admin/*` rule verified on a deploy preview, or a
   separate CMS site) are in `docs/CMS.md`, "Proposed admin header policy".
   Nothing in `netlify.toml`'s `/*` block changed.
4. **Create the GitHub OAuth App and the Netlify provider** (`docs/CMS.md`,
   "Before first use"). The secret goes in Netlify only.
5. **Set branch protection on `main`** (`docs/CMS.md`, "Branch
   protection"). Publishing from the CMS merges a pull request, so this is
   the real review gate.
6. **Apply `decap-normalize.patch`, or keep Blog, Work and Services
   BLOCKED.** A CMS save drops YAML comments, including the `TODO(wesley)`
   note in the Buefy post and the provenance notes for the npm figures. The
   patch moves them into HTML comments in the body, where they survive. It
   was tested: with it, saving every entry loses nothing and the built site
   is unchanged. Its two date hunks are optional (explained at the top of
   the patch). `git apply docs/overnight/2026-12-11/decap-normalize.patch`.
7. **Compliance records** (protected files, so not edited here). Add to
   `docs/compliance/THIRD_PARTY_NOTICES.md`, as a new section, since Decap
   is not shipped to visitors:

   ```md
   ## Software served on /admin/ only

   | Component | Version | License | Copyright |
   |---|---|---|---|
   | Decap CMS (`decap-cms`, vendored in `src/public/admin/`) | 3.19.0 | MIT | Copyright (c) 2016 Netlify <decap@p-m.si> |
   ```

   and to the "Code and dependencies" table in `ASSET_LICENSES.md`, in that
   table's columns:
   `src/public/admin/` (Decap CMS 3.19.0, vendored) · Shipped: yes, `/admin/` only, not linked · Origin: npm `decap-cms` · License: MIT, bundled notices in `decap-cms.js.LICENSE.txt` · Status: OK.
   `src/public/third-party-notices.txt` already has the Decap entry.
   `MAINTENANCE_CHECKLIST.md` may want a line: "Check Decap advisories
   monthly; see `src/public/admin/VENDORED.md`."
8. **Privacy notice (recommendation, your call).** Visitors are unaffected:
   the public pages never load the CMS. Editors who log in send their GitHub
   identity through Netlify's OAuth provider, and the editor stores a token
   in their browser's local storage. If anyone other than you will edit, a
   line in `/privacy` about the content manager's login is worth adding.
   `COOKIE_INVENTORY.md` could note the `/admin/` local-storage entry.
9. **Review the review.** The one finding left open at first is now fixed
   (decision 1 below). The full list is in `QUALITY_REPORT.md`.

## Decisions made after the run

You asked Fable to decide the three open decisions; these are its calls,
carried out and verified.

1. **The hero link under a screen reader: fixed visible label.** The link
   used to follow the rotating word ("See the CRM example", then "See the
   Invoice example"), but it only held still with focus, and a screen
   reader's browse cursor never gives it focus. It now always reads "See
   the examples" and goes to the bench. The word itself is still the
   pointer shortcut to its example. Checked at 1440 and 320 and with
   reduced motion: label constant, Enter reaches the bench, clicking
   "reporting" opens the report tab, hover holds the word, no console
   errors, CLS under 0.01.
2. **`/blog` mobile: SQLite kept out of the entry chunk.** The cause was
   this repo's `manualChunks`, not Nuxt Content. Every page now preloads
   about 455 KB less JavaScript and no longer fetches the 393 KB wasm.
   The score effect is mixed (details and A/B in `QUALITY_REPORT.md`):
   `/blog` 92 → 93, `/work/buefy` 92 → 95, `/blog/buefy-migration`
   98 → 95 on simulated TBT, although its real main-thread work fell.
   `/blog` mobile is still below 95 locally.
3. **`/work/buefy` demo: kept as is.** Lazy mounting would mostly move work
   outside Lighthouse's window. Revisit only if production measures it
   below 95 after deploy.

## What remains uncertain

- **How Netlify merges overlapping header rules** for `/admin/*`. Untested;
  needs a deploy preview (owner action 3).
- **The login popup under COOP.** That `same-origin` breaks it, and
  `same-origin-allow-popups` fixes it, is inferred from the specification
  and untested.
- **Publishing from the CMS** (merging a draft) was not exercised locally.
  Only saving drafts was.
- **Production Lighthouse for this branch** is unknown until it is
  deployed. Before the SQLite change, the local A/B said the branch changed
  nothing measurable except `/work/buefy` (−2); the SQLite change's own A/B
  is in `QUALITY_REPORT.md`. Production itself varies run to run with the
  network and the Cloudflare beacon.
- **The touch-screen copy button** was checked with Chrome's touch
  emulation, not on a real phone.
- **Hosted headers** were not checked, because nothing was deployed.
