# wesdevpro.com

The website of wesdevpro, Wesley Ford's software business: custom software, systems integration
and websites for small businesses. The business and what it sells come first, projects are the
evidence, and Wesley provides the personal accountability. A static Nuxt 4 site (Vue 3, TypeScript, Buefy/Bulma, Nuxt Content) generated with
`nuxt generate` and hosted on Netlify. The app and its `package.json` live in `src/`; every npm
command runs from there.

The site should read as designed and engineered by one careful person. Anything that reads as
a generated template, in code, design or copy, is a defect here.

## Hard rules

- **npm:** CI and Netlify use Node 26. `npm install`,
  `npm ci`, `npm update` and anything else that changes `node_modules` or `package-lock.json` are Wesley's to run.
  Diagnose, then hand him the command. The same goes for installing or updating
  system packages and tools with `pacman`, `yay`, `omarchy`, `mise` or `playwright install`.
- **Git and deploys:** commit, push, open a PR or deploy only when asked. Commits follow
  Conventional Commits, subject 50 characters or fewer. Leave unrelated uncommitted work alone.
- **Owner sign-off first:** a new dependency, a third-party script, font, embed or API, any
  analytics or tracking beyond Cloudflare Web Analytics, a change to the contact flow, and any
  stack swap (the stack is locked: no Tailwind, no component-library or build-system change).
- **Facts:** never invent a client, testimonial, metric, price, credential, guarantee or reply
  time. A missing fact is written `TODO(wesley)`.
- **Generated files:** `src/app/assets/styles/buefy.css` and its map come from
  `npm run build:bulma`; edit `buefy.scss`. `src/.nuxt/` and `src/dist/` are build output.
- **Scope:** make the change that was asked for. A redesign, a refactor of untouched code, or
  a copy rewrite is proposed, not slipped in.
- **Scores are evidence:** never tune a page for an audit tool in a way a visitor would not
  benefit from.

## Local machine

Wesley's desktop runs Omarchy (Arch Linux with Hyprland) and zsh. CI runs on Ubuntu and Netlify on
its own image, so never change their configuration to suit this machine.

- **Node and npm** come from mise. If a shell says `npm: command not found`, it skipped mise: run
  `mise exec -- npm run lint`. `/usr/bin/node` is a separate copy without npm. mise follows the
  latest Node, so if `node -v` stops saying 26, report it with your results.
- **zsh** treats an unmatched glob as an error. Quote patterns and route files:
  `'--include=*.md'`, `'app/pages/blog/[slug].vue'`.
- **Browsers:** `/usr/bin/chromium` and `/usr/bin/google-chrome-stable`. Playwright uses its own
  Chromium and Firefox.
- **WebKit** from Playwright can't start here because it needs Ubuntu's libraries. Its
  suggested `playwright install-deps` is for Ubuntu and Debian, so don't pass it on. Leave the
  `webkit` and `phone-webkit` projects to CI and report them as not run locally.
- **Desktop settings:** work on this site never changes `~/.config`, Hyprland or Omarchy. If Wesley
  asks for a desktop change, that is a separate task for the `omarchy` skill in `~/.claude/skills`,
  which the OS manages.
- **Older notes** that mention WSL, PowerShell, `/mnt/` or `C:/` describe the previous Windows
  setup. Don't follow their paths or commands.

## Commands

Run from `src/`. There are no unit tests; the gates are lint, generate, check and
the browser tests.

- `npm run dev`: dev server. It does not compile Sass.
- `npm run build:bulma`: compile `app/assets/sass/buefy.scss` to the committed `buefy.css`.
  Netlify runs only `generate`, which skips this step, so commit the regenerated CSS.
- `npm run lint`: ESLint. One file: `npx eslint app/pages/about.vue`.
- `npm run generate`: the static build Netlify deploys, written to `dist/`.
- `npm run check`: checks the HTML in `dist/` (meta, headings, alt text, em dashes,
  links and anchors, structured data, share images, third-party hosts, unpublished work). Run `generate` first or it checks stale output.
- `npm run test:build`, then `npm run test:e2e -- --project=chromium`: browser tests
  (Playwright and axe, in `tests/`). The test build's contact form posts to this computer,
  and the tests block every other outside request. Run `generate` again before `check`.
- `node scripts/snapshot-dist.mjs`: compares titles, links, structured data and sizes between
  two builds. Usage is in the file.
- `npm run check:preview -- <url>`: headers, redirects and caching on a deployed copy.

CI (Node 26) runs lint, build, generate, check and the browser tests (Chromium, Firefox and
WebKit) on pushes and PRs to `main`.

## Architecture

- **No production server.** Every route is prerendered. `src/server/` handlers (RSS feed, `/llms.txt`,
  `/.well-known/mcp.json`, `/api/mcp/*`) only serve their build-time response.
- **Contact form:** the page posts to a Cloudflare Worker that lives in a separate private
  repository and is deployed by Wesley.
- **Routing:** the crawler finds linked pages. An unlinked route must be added to
  `nitro.prerender.routes` in `src/nuxt.config.ts`. Redirects go in `routeRules` there with
  `prerender: false`, never in `netlify.toml`.
- **Content:** Markdown and JSON in `src/content/` → Zod schemas in `src/content.config.ts` →
  `queryCollection`. List work and services through `useVisibleWork()` and `useServices()`,
  which own the sort order and the `offline` filter. `content.config.ts` leaves `offline: true` work
  entries out of the build, because Nuxt Content publishes the full text of every entry it loads.
  Notes go in an HTML comment at the top of the body, not in the frontmatter: the content
  manager at `/admin` (`docs/CMS.md`) deletes YAML comments when it saves.
- **Async data:** `useAsyncData` keys are app-wide. Derive them from the route on `[slug]`
  pages, or navigating between entries shows stale data.
- **Styles:** `buefy-plugin.ts` loads `tokens.css` → `buefy.css` → `styles.css`; order matters.
  Change a token before overriding a component.
- **Third-party origins** are blocked by the CSP in `netlify.toml` and rejected by
  `src/scripts/check-dist.mjs`. Adding one means updating both, the cookie inventory and `/privacy`.

## Skills

Skills live in `.claude/skills/<name>/SKILL.md`. Claude Code loads them by description. Any
other agent: open the `SKILL.md` named below before starting that kind of work, and follow the
files it points to. Load what the task needs, not the whole set.

| Task | Skills, in order |
|---|---|
| Page, component, layout, plugin, config | `nuxt` → `vue` → `buefy` (if UI) → `wesdevpro-code-deslop` |
| Anything visual: styling, tokens, a new section | `wesdevpro-style` → `buefy` → `wesdevpro-design-deslop` → `wesdevpro-visual-qa` |
| Copy: pages, services, case studies, posts, meta | `writing` → `wesdevpro-content-deslop` |
| Implementing meta tags, sitemap, robots, JSON-LD | `seo` (+ `schema` when choosing or validating a schema type) |
| SEO audit, rankings, indexing, internal links | `seo-audit` → fixes through `seo` |
| Visibility in AI search and answer engines | `ai-seo` → fixes through `seo` |
| Calls to action, contact form, page flow, lead tracking | `wesdevpro-conversion-optimization` → `cro` for general method |
| Accessibility work or audit | `accessibility` + `wesdevpro-production-readiness` (accessibility reference) |
| Performance or Core Web Vitals | `performance` / `core-web-vitals` + `wesdevpro-production-readiness` (performance reference) |
| Whole-site quality audit | `web-quality-audit` |
| UI code review against interface guidelines | `web-design-guidelines` |
| Before calling anything done, before a PR, after a deploy | `wesdevpro-production-readiness` |

**Precedence.** The project's own skills (`wesdevpro-*`, `writing`, `seo`, `nuxt`, `buefy`) and
`docs/BRAND_GUIDELINES.md` beat every vendored skill. The vendored ones are general references
written for other stacks and other businesses; where they assume React, Tailwind, GA4, a SaaS
funnel, A/B testing, a different heading or voice convention, or a generic visual style, the
project rule stands. When one of them suggests running an `npx` tool, adding a file such as
`llms.txt`, or naming a paid product, that is a proposal for Wesley, not a step to take.
`.claude/skills/README.md` lists each skill's source, version and known conflicts.

## Done

Work is done when the gates in `wesdevpro-production-readiness` that apply to the change have
run and passed, or are listed as not run with the reason. The final report says what changed,
which gates ran with their results, and what remains uncertain.

## Reference, read when relevant

- `.github/copilot-instructions.md`: detailed Vue, Nuxt, Nuxt Content and OWASP-aligned
  security conventions for this repo.
- `docs/DESIGN_SYSTEM.md`: what each token and pattern is for, why, and what was retired.
- `docs/BRAND_GUIDELINES.md`: positioning, messaging, banned vocabulary.
- `docs/SEO_STRATEGY.md`, `docs/CONTENT_ROADMAP.md`: page intent, keywords, measurement plan.
- `docs/QA_REPORT.md`: the measured Lighthouse, accessibility and production baseline.
- `docs/compliance/MAINTENANCE_CHECKLIST.md`: what forces a privacy or compliance re-check.
- `CHANGELOG.md`: user-visible changes are recorded here.
