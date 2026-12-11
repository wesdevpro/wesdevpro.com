# Research notes, 2026-12-11

Primary sources only. These are the decisions that rest on them.

## Decap CMS version

- **Problem.** The brief asks for an exact, patched 3.x version.
- **Evidence.**
  - npm registry `decap-cms`: latest 3.19.0, published 2026-12-03, MIT.
  - The repository's security advisories (`gh api repos/decaporg/decap-cms/security-advisories`, 8 entries) and the global advisory DB.
  - 3.19.0 is the first version clear of all of them. The two newest (login CSRF GHSA-h6vp-4qr8-gvh5, CSS injection GHSA-x5xc-5mj7-9vvw) were fixed in it.
- **Decision.** Vendor 3.19.0. The tarball's sha512 was recomputed and matches npm `dist.integrity`. Hashes are in `src/public/admin/VENDORED.md`.
- **Finding that changed the plan.** `decap-cms.js` is code-split into 94 lazy chunks plus two wasm files, loaded relative to the script. Vendoring one file would break the editor, so the whole `dist` minus source maps was vendored: 98 files, 6.3 MB.
- **Alternative rejected.** Loading from unpkg. That adds a third-party script origin, and the brief requires local files.

## decap-server (local proxy)

- **Evidence.**
  - Two critical advisories: GHSA-g884-37w2-8475 (≤3.11.5: unauthenticated network exposure plus `.git` writes allow command execution) and GHSA-5rrq-v82w-qpfr / CVE-2026-92812 (≤3.10.0: path traversal).
  - 3.12.0 (2026-12-03) is the latest. It binds to 127.0.0.1 and ::1 unless `BIND_HOST` is set.
  - `MODE=git` supports the editorial workflow.
  - `GIT_REPO_DIRECTORY` defaults to the working directory.
- **Decision.** Use `decap-server@3.12.0`, exact version, loopback only, run against a throwaway worktree.

## CSP for the admin page

- **Evidence.**
  - Decap 3.18.0 and later run without `'unsafe-eval'`: PR #8084, and a maintainer comment in issue #2138. The bundle was grepped: the only `new Function`/`eval` sites are guarded or never run in the browser.
  - Origins needed: `api.github.com`, `api.netlify.com`, `www.githubstatus.com` (connect); `avatars.githubusercontent.com` and `blob:` (img).
  - `style-src 'unsafe-inline'` is needed for Emotion.
- **Netlify overlapping header rules.** The docs (https://docs.netlify.com/manage/routing/headers/, updated 2025-12-01) cover only repeated names within one rule. Observed reports conflict: nitrojs/nitro#5035 saw replacement, and other reports saw two values.
- **Decision.**
  - Do not set a second CSP for `/admin/*` without testing it on a deploy preview.
  - Commit only the additive `X-Robots-Tag` rule.
  - Write the admin policy as a proposal (docs/CMS.md) for the owner to approve.

## COOP and the login popup

- **Evidence.** `decap-cms-lib-auth/netlify-auth.js` does a `window.opener` postMessage handshake with a popup on `api.netlify.com`. Under COOP `same-origin` a cross-origin popup loses `window.opener`. That comes from the HTML spec and MDN; it was not tested here.
- **Decision.** Propose `same-origin-allow-popups` for `/admin/*` only, as part of the same owner-approved header change.

## GitHub OAuth through Netlify

- **Source.** https://docs.netlify.com/manage/security/secure-access-to-sites/oauth-provider-tokens/ (updated 2026-09-17).
- **Findings.**
  - The callback URL is `https://api.netlify.com/auth/done`.
  - The provider is installed under Project configuration > Security > OAuth.

## Decap serialization

- **Evidence.**
  - Front matter goes through gray-matter with Decap's own YAML engine (`yaml` 1.10.3, default options).
  - That engine drops source comments, converts flow arrays to block lists, folds strings over 80 characters and orders keys by the config field order.
  - The markdown widget has `modes: [raw]`, which keeps the body string unless the rich editor is used.
  - The datetime widget stores a dayjs-formatted string, and `format: YYYY-MM-DD` keeps date-only values.
- **Decision.**
  - Raw-only bodies.
  - A string field with a pattern for work `date`.
  - Expect frontmatter diffs on an unchanged save; measure them and do not normalize content.

## Nuxt Content prose overrides

- **Evidence.** `@nuxtjs/mdc` 0.23.4, `runtime/components/prose/ProseH2.vue` and `ProsePre.vue`.
  - Headings take `id` from the parser and wrap the text in a self-link when `mdc.headings.anchorLinks` allows it.
  - `ProsePre` takes the raw `code` string as a prop.
- **Decision.** The overrides in `components/content/` keep that markup byte-identical inside a wrapper. Ids and fragments don't change, and the copy buttons copy `code` or the section URL.

## Measurement environment

- **Tools.** Lighthouse 13.7.0 (cached npx package), with Chrome for Testing 159.0.8154.6 in WSL, headless. axe-core 4.14.1 (bundled with Lighthouse). puppeteer-core 25.19.0, already on disk.
- **Why the production numbers differ.** Production home measured 98 on mobile today. The previous handoff's 79–85 came from Lighthouse 12.8 in another environment, so the two are not comparable.
