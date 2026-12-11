<!-- The plan approved before the run started, kept as written. Where the run departed from it, PROGRESS.md and HANDOFF.md say so. -->

# Overnight run: five interactions, Decap CMS, full-site 95+ audit

## Context

Wesley asked for an unattended overnight run on wesdevpro.com (Nuxt 4 static site, `src/`). It has three goals: five approved interactions, a Decap CMS at `/admin/`, and every public route at Lighthouse 95+ in all four categories. Owner decisions made in planning:

- **Budget:** Wesley waived the usage meter ("get the work done"). I still work efficiently: targeted reads, logs saved to files, one review subagent at most.
- **Isolation:** a new worktree `D:\Sources\wesdevpro\wesdevpro.com-overnight` on branch `overnight/production-readiness-cms`, cut from `ccabce8`. Wesley's uncommitted edits stay untouched in the main checkout, including the 700→400 ms change in RotatingWord.vue.
- **Deps:** Wesley runs `cd /mnt/d/Sources/wesdevpro/wesdevpro.com-overnight/src && npm ci` in WSL before leaving. No other install.
- **Commits:** local only, made with `git -c commit.gpgsign=false commit` on this branch only. Wesley signs them before pushing (`git rebase --exec "git commit --amend --no-edit -S" ccabce8`). No push, no PR.
- **Downloaded tools:** I may run `npx --yes lighthouse@<exact 13.x>` and `npx --yes decap-server@<exact, advisory-checked>` in WSL. decap-server binds to 127.0.0.1 only and points at a disposable fixture worktree.

Facts from exploration that shape the plan:
- The homepage scored 79–85 on mobile in production after PR #40. `docs/QA_REPORT.md`'s 99s predate the redesign. **Homepage mobile performance is the biggest risk to the 95 floor.**
- There is no test framework, axe, Playwright or Lighthouse in the repo, by Wesley's choice. Gates are `npm run lint`, `npm run generate` and `npm run check` (`src/scripts/check-dist.mjs`), plus browser checks. The browser checks use headless Windows Chrome driven by a stdlib Python CDP script in the scratchpad. axe-core is taken from the Lighthouse npx package and injected over CDP.
- Several skills, `AGENTS.md` and `CLAUDE.md` are **untracked**, so they won't be in the worktree. I read them read-only from `D:\Sources\wesdevpro\wesdevpro.com`.
- `docs/overnight/PLAN.md` and `HANDOFF.md` already exist from the previous run, and Wesley has an uncommitted edit to `HANDOFF.md`. **This run's docs go in `docs/overnight/2026-12-11/`** (BASELINE, PLAN, RESEARCH, PROGRESS, QUALITY_REPORT, INTERACTION_PROPOSALS, HANDOFF), so nothing gets clobbered.
- `ASSET_LICENSES.md` and `THIRD_PARTY_NOTICES.md` live in `docs/compliance/` (protected). I update `src/public/third-party-notices.txt` only, and HANDOFF carries the exact rows to add to the compliance files.

## Settled decisions (grilling, answered by Fable on Wesley's behalf)

- **Docs:** everything goes in `docs/overnight/2026-12-11/`. The existing `docs/overnight/*` files are not touched. HANDOFF opens with the mapping from the brief's file names to this folder.
- **Hero word to workflow:**

  | Hero word | Destination |
  |---|---|
  | repetitive | none: generic "See the examples" link to `#automation-examples` |
  | copy-paste | `crm` |
  | data-entry | `invoice` |
  | reporting | `report` |
  | spreadsheet | `report` |
  | follow-up | `crm` |

  `inquiry` and `knowledge` get no hero word, and I add no new words for them. Under reduced motion the link is the generic one.
- **I1 link behaviour:**
  - The visible word is a `tabindex="-1"` anchor. If axe flags it, it becomes a span with a click handler.
  - Rotation pauses on hover (`mouseenter`) and `pointerdown`, and while the companion link has focus.
  - The companion link is styled like `.hero-word-toggle`. It reserves space so a label change can't wrap at 320px, and it stays visible under reduced motion.
  - Its label comes from `workflow.tab`, and the text swaps with no transition.
- **I5:** nothing is emphasized at load. Each step button uses `aria-pressed`, not `aria-current`. Pressing the active step again clears it. Emphasis doesn't rely on colour alone and doesn't mute the other steps.
- **I4:** the copy button is a sibling of the heading, inside a `position:relative` wrapper with the button absolutely positioned. The `id` stays on the heading. At `(pointer: coarse)` the heading reserves inline-end space for the button. It applies site-wide, which is moot today because service bodies have no h2/h3; I confirm in the built HTML.
- **I2:** one fixed-height `<ClientOnly>` box sized to the tallest state at each breakpoint. Any control that shifts layout gets dropped, `b-taginput` first.
- **Q5/Q6 CMS bodies:**
  - Body fields use `modes: [raw]`. If raw mode still changes a byte, the body uses the `text` widget instead.
  - Where a save still diffs, that collection is BLOCKED and the diffs are documented. Normalization is proven in the fixture and saved as `docs/overnight/2026-12-11/decap-normalize.patch`: comments move into body HTML comments and none are deleted.
  - The ISO rewrite of `"01-01-2026"` goes into that patch, labelled as a latent timezone fix. Neither is committed.
  - Work `date` uses a `string` widget with a pattern. If that isn't zero-diff, the work collection is BLOCKED.
- **Q7 performance:**
  - Allowed: changes that leave what visitors see and do unchanged. One cause per commit, with 3-run medians before and after; any change within noise is reverted.
  - **No lazy hydration on WorkflowBench**: an early `useState` change would desync its tabs. A proposal goes in HANDOFF only if diagnosis shows the bench is the cost. SystemsDiagram stays eager.
  - The levers are fonts, CSS and chunking. If 95 isn't reachable, I report PARTIAL with the measured cause.
- **Q8 `/admin` headers:**
  - The `/*` block stays byte-for-byte, and only an additive `/admin/*` `X-Robots-Tag: noindex` rule is committed.
  - CSP and COOP changes for `/admin` are written up as a proposal: exact header text, Netlify's merge behaviour with its source, and whether Decap needs `unsafe-eval`.
  - `/admin` isn't linked from anywhere. Its files are committed as the last feature group. CMS.md and HANDOFF say up top that login fails in production until the header proposal is accepted.

## Phase 0: Setup and baseline

1. `git fetch` (read-only refs), `git worktree add -b overnight/production-readiness-cms ../wesdevpro.com-overnight ccabce8`, then pause for Wesley's `npm ci`.
2. In the worktree, through WSL (`wsl -e bash -lc "cd …/src && …"`): run `npm run lint`, `npm run generate` (never `npm run build`, since that rewrites `buefy.css`) and `npm run check`. Record the route list from `src/dist` and the sitemap, and `_nuxt` chunk sizes per route.
3. Lighthouse runs from `.lighthouse/` (git-ignored) on a local static server over `src/dist`. That's 3 runs × mobile/desktop on every public route; `/` also runs in dark. Record the Lighthouse and Chrome versions.
4. Run the production read-only probes: `npm run check:preview -- https://wesdevpro.com`, plus Lighthouse on prod for `/` and a sample of other routes, labelled as production.
5. CDP script (scratchpad): console errors, hydration warnings, CLS over 2 hero rotation cycles, horizontal overflow, broken images, and axe on every route. Screenshots of the matrix pages go to the scratchpad.
6. Write `BASELINE.md`, separating pre-existing failures from anything new.

## Phase 1: Research and PLAN.md (timeboxed)

Verify against official sources and record in `RESEARCH.md`:
- Decap 3.x releases and advisories (decap-cms, decap-server), the exact version, the `dist/decap-cms.js` artifact and SHA-256 against npm `dist.integrity`, and the license.
- The CSP Decap needs: does the bundle need `unsafe-eval`?
- **How Netlify handles multiple matching `[[headers]]` rules.** If `/*` and `/admin/*` CSPs are combined, both are enforced, and the public policy would block `api.github.com`.
- Whether COOP `same-origin` breaks the Netlify OAuth popup's `window.opener` handshake.
- Nuxt Content 3 prose overrides (`ProsePre`, `ProseH2`/`ProseH3`) and how heading ids and anchor links get their props.

## Phase 2: Five interactions, one commit each, each verified in the browser before commit

(Where this section and "Settled decisions" disagree, the settled decisions win: I1 under reduced motion, `aria-pressed` in I5, and the button placement in I4.)

Shared: a new composable `src/app/composables/useClipboardCopy.ts` holds `supported` (set on mount), `copy(text)`, a `status` of idle/copied/failed, and a timer that is cleared on unmount. Interactions 2–4 use it.

**I1 Hero word → WorkflowBench** (`RotatingWord.vue`, `HomeHero.vue`, `SystemsDiagram.vue`)
- Reuse `useState('activeDemo')`. Pull SystemsDiagram's `select()` (`SystemsDiagram.vue:161-165`: set id, `nextTick`, focus `demo-tab-${id}`) into a small `useSelectDemo()` composable that both components call. That avoids duplicating it.
- Map each word to a workflow id in `HomeHero.vue` after reading `src/app/utils/workflows.ts` (ids: inquiry, invoice, crm, knowledge, report). Only honest matches get a link; "repetitive" probably has none. Unmapped words are recorded in PROGRESS.
- Accessibility design: the visible stack stays `aria-hidden`, and the sr-only "repetitive" is unchanged.
  - **Pointer and touch path:** the current visible word is an `<a href="#automation-examples" tabindex="-1">` that selects the workflow.
  - **Keyboard and screen-reader path:** a real link beside the Pause control ("See the {workflow} example"). It pauses rotation on `focusin` and `pointerdown`, and resumes on `focusout` unless the visitor had paused it.
  - Without JS, the `#automation-examples` anchor still works.
  - Reduced motion: no timer, so the link stays on the first mapped word.
- Leave the transition-duration lines in RotatingWord untouched, so Wesley's uncommitted 400 ms edit merges cleanly. Width measurement and `minHeight` logic are preserved.

**I2 Buefy demo** (`src/app/components/content/BuefyDemo.vue`, `content/work/buefy.md` adds `::buefy-demo` / `::`)
- Real `b-field`, `b-input`, `b-switch` and `b-taginput` with 3 controls: size, type, disabled.
- The generated template string renders in `CodeSample` (giving that unused component a real consumer).
- Wrapped in `<ClientOnly>` with a fixed-height fallback that holds static, valid template code. Memory says Buefy form fields break SSR.
- Buefy is already registered globally in `ui-vendor`, so I check for zero added vendor JS and confirm the component chunk loads only on `/work/buefy`.

**I3 Copy code** (`CodeSample.vue`, new `src/app/components/content/ProsePre.vue`)
- The button is absolutely positioned in the `pre`, so nothing shifts, and renders only when `supported`. It has an accessible name, a visible "Copied" / "Copy failed" state and a polite live region.
- It copies the raw `code` prop (ProsePre) or the slot's `textContent` (CodeSample).
- Test success and rejection by stubbing `navigator.clipboard.writeText` over CDP.

**I4 Heading permalinks** (new `content/ProseH2.vue` and `ProseH3.vue`)
- Keep the `id` from props and Nuxt Content's existing self-link, so existing fragments and PostToc are unaffected.
- Add a "Copy link to section" button that is visible on hover and `:focus-within`, and always visible at `(pointer: coarse)`. It copies `location.origin + path + '#' + id`.
- Check the heading's accessible name in the a11y tree. If the button pollutes it, move the button outside the heading.
- These overrides are global to ContentRenderer, so I verify service pages too.

**I5 Process steps** (`ProcessSection.vue`, used on `/services` and `/services/[slug]`)
- Keep the `<ol>` with all content visible. Each step title holds a `<button>`, and the active `<li>` gets `aria-current="step"` and accent emphasis using tokens. Other steps stay full-contrast.
- Arrow, Home and End keys move between step buttons via the existing `tabKeyTarget` (`src/app/utils/tabs.ts`).
- No tab roles, no hiding, and no motion under reduced motion. Without JS it is the current static list.

## Phase 3: Design and deslop pass

Run `wesdevpro-design-deslop` and `wesdevpro-style` over the matrix pages and fix verified issues within scope: hardcoded values become tokens, plus spacing and contrast defects. Anything larger goes into HANDOFF as a proposal.

## Phase 4: Decap CMS (grouped commits)

- **Files:** `src/public/admin/index.html` (noindex meta, local script only, no analytics), `decap-cms.js` (vendored, exact version), `config.yml` and `VENDORED.md`.
- **Config:** `backend: github` / `wesdevpro/wesdevpro.com` / `main`, `publish_mode: editorial_workflow`, `local_backend: true`. Media: `src/public/images` / `/images`.
- **Collections mirror the Zod schemas exactly:**
  - blog: the 7 category enum values, and `author` as a select over the existing GitHub ids, which is the key the blog page matches on.
  - work: the `stat` / `secondaryStat` / `testimonial` objects, lists, and the four booleans.
  - services: problems / useCases / faq objects, includes / excludes, and `relatedWork` as `/work/<slug>`.
  - authors: a JSON file collection with 4-space indentation.
- Optional fields have no defaults. Hints cover the cases in the brief (no placeholder quotes, omit `startingPrice`, `dateVerified: false` hides the date), checked against the page code.
- **Body editing:** `::migration-changes` and `::buefy-demo` need care. Plan: the markdown widget in raw-only mode (`modes: [raw]`) for work and blog bodies, so MDC passes through untouched.
- **Known round-trip risks to measure, not paper over:**
  - Decap drops YAML comments (`# TODO(wesley)`, the stat notes in `work/buefy.md`, the commented `relatedWork`).
  - It re-styles inline arrays and quoting.
  - Dates are quoted, and two files use `MM-DD-YYYY`. Date widgets use string `format` settings that match.
- **Round-trip test:** a fixture worktree (`git worktree add --detach` in the scratchpad), then decap-server on loopback against it, then each entry opened and saved unchanged in headless Chrome, then `git diff` per file, then `generate` and `check` on the fixture.
  - If diffs are unavoidable, I do **not** normalize the repo. The affected collection gets marked BLOCKED in CMS.md, with the exact diffs and the safest option for Wesley to choose.
- **Headers** (`netlify.toml`): the `/*` CSP stays byte-for-byte. An `/admin/*` block adds `X-Robots-Tag: noindex` and the narrowest admin allowances, but only if the Phase 1 research shows they don't merge with `/*`.
  - If they do merge, or the OAuth popup needs COOP relaxed, that's a security exception I defer to Wesley, documented with options. Hosted headers stay PENDING, since there's no deploy preview.
- **SEO:** `/admin` stays out of the sitemap (`routeRules` / sitemap exclude) and is not disallowed in robots.
- **Docs and notices:** `docs/CMS.md` (all topics in the brief, including the branch-protection and required-review settings Wesley must set) and a new entry in `src/public/third-party-notices.txt`. Privacy-page recommendations for GitHub and Netlify OAuth go in HANDOFF only.

## Phase 5–7: Full audit, fixes, regression

- Lighthouse 3× mobile and desktop per public route, median, with every run recorded.
- **Homepage mobile performance first:** trace LCP, TBT, JS and fonts to the real cause, then fix it within the Q7 limits above.
- Then SEO: titles, canonicals, OG, JSON-LD, sitemap, links. Then the pre-existing CSP-blocked GitHub avatar URLs for the `kikuomax` / `sergix` authors (verify whether they render anywhere).
- Visual matrix at 320/375/768/1024/1440 × light/dark × reduced motion on `/`, `/work/buefy`, `/blog/buefy-migration`, `/services/web-development`, `/contact`, `/admin/`. Every other route gets a smoke test. Keyboard, touch emulation and JS-disabled checks cover the new interactions.
- Regressions to rule out:
  - WorkflowBench math, the contact flow and `?need=` prefill unchanged
  - the public CSP unchanged (diff of `netlify.toml`'s `/*` block)
  - no `package.json` or lockfile change, and `buefy.css` untouched
  - no protected file touched (`git diff --stat ccabce8`)

## Phase 8–9: Review and handoff

- One independent read-only review subagent on `git diff ccabce8`, with P0–P3 classes. Fix every P0/P1, and P2 where it's cheap.
- Add `CHANGELOG.md` entries.
- Complete `QUALITY_REPORT.md` and `HANDOFF.md`:
  - status as COMPLETE, PARTIAL or BLOCKED. Expect PARTIAL, because hosted headers and OAuth need Wesley.
  - Lighthouse table split into local and production
  - owner action list: GitHub OAuth App, Netlify provider, branch protection, `ASSET_LICENSES` / `THIRD_PARTY_NOTICES` rows, privacy review, signing the commits, the CSP / COOP decision for `/admin`, and merging the RotatingWord 400 ms edit
- Every commit: inspect the diff, run the relevant gates, `git add <explicit paths>`, check the staged diff, then a ≤50-character Conventional Commit with Co-Authored-By. Update PROGRESS.md after each one.

## Verification (end to end)

`npm run lint` (0 errors, no new warnings), `npm run generate` (route count unchanged except `/admin` static files), `npm run check` (0 problems). The CDP sweep must show 0 console errors, 0 hydration warnings, 0 axe violations, no overflow and CLS ≤ 0.01. Lighthouse medians must be ≥95 on every route, mobile and desktop, with no 100 lowered. The decap round-trip diff report and the bundle-size comparison against the baseline go in QUALITY_REPORT.md.
