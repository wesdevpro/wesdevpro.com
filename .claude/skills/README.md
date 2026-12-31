# Project Skills

Project-scoped Claude Code skills for wesdevpro.com live here, under `.claude/skills/<skill-name>/`.
They're checked into the repo so they apply for anyone working in this codebase, not just one machine.

## Layout convention

```
.claude/skills/
├── README.md              this file — index + conventions + template
└── <skill-name>/
    ├── SKILL.md            required — frontmatter + instructions
    └── references/         optional — details pulled in on demand, keeps SKILL.md short
```

Only `.claude/skills/<name>/SKILL.md` files are auto-discovered as invokable skills — anything
else in this directory (this README included) is inert documentation. That's deliberate: a
`_template/SKILL.md` was tried here and it got picked up as a real (broken) skill, so the template
lives below as a code block instead of a live file.

- `<skill-name>` is lowercase, hyphenated, matches the `name:` frontmatter field exactly.
- `SKILL.md` frontmatter is just `name` and `description`. The description is what Claude matches
  against a request to decide whether to load the skill, so state **what it covers and when to use
  it**, not just a category label.
- Keep SKILL.md itself short and actionable (steps, gotchas, conventions). Move long reference
  material (full API/prop tables, migration notes) into `references/` and link to it — that content
  only gets pulled into context when actually needed.
- Document what isn't derivable by reading the code: conventions the team has settled on, gotchas
  that cost someone real time, decisions with a non-obvious "why." Don't restate things Claude can
  just discover by grepping the repo.
- When a skill goes stale (library upgraded, convention changed), edit it in place rather than
  leaving it to drift — a wrong skill is worse than no skill.

## Project skills

Written for this repo. They win over every vendored skill, and `AGENTS.md` routes tasks to them.

| Skill | Covers |
|---|---|
| [nuxt](nuxt/SKILL.md) | Project structure, modules, plugin registration, and vendor chunking conventions |
| [buefy](buefy/SKILL.md) | Using the Buefy (Vue 3) component library and Bulma theming in this repo |
| [seo](seo/SKILL.md) | Per-page meta tags, sitemap/robots, structured data, and how content frontmatter feeds SEO |
| [writing](writing/SKILL.md) | Voice and prose rules for blog posts, case studies, and page copy |
| [wesdevpro-style](wesdevpro-style/SKILL.md) | The design system: tokens, typefaces, component guide, review checklist |
| [wesdevpro-code-deslop](wesdevpro-code-deslop/SKILL.md) | Removing generated-code slop from a diff without changing behavior |
| [wesdevpro-design-deslop](wesdevpro-design-deslop/SKILL.md) | Auditing a surface for template design, and telling slop from authored patterns |
| [wesdevpro-content-deslop](wesdevpro-content-deslop/SKILL.md) | Auditing existing copy: banned words, unsourced claims, generated-prose tells |
| [wesdevpro-visual-qa](wesdevpro-visual-qa/SKILL.md) | The browser matrix: viewports, themes, interactions, layout stability |
| [wesdevpro-conversion-optimization](wesdevpro-conversion-optimization/SKILL.md) | The inquiry path, what can be measured, which persuasion tactics are allowed |
| [wesdevpro-production-readiness](wesdevpro-production-readiness/SKILL.md) | The gates before done, PR and deploy; performance and accessibility invariants |

## Vendored skills

Copied by hand from a pinned upstream commit on 2026-12-10, after reading their instructions and
scripts. Their files are unmodified, so an update is a re-copy and a diff. Each folder carries
its upstream license where the repo ships one. None of them installs a hook, an MCP server, or
a dependency.

| Skill | Source | Commit | License | Used for |
|---|---|---|---|---|
| [accessibility](accessibility/SKILL.md) | addyosmani/web-quality-skills `skills/accessibility` | `afa8da9` | MIT | WCAG 2.2 audit method and patterns |
| [performance](performance/SKILL.md) | addyosmani/web-quality-skills `skills/performance` | `afa8da9` | MIT | Load performance, measurement workflow |
| [core-web-vitals](core-web-vitals/SKILL.md) | addyosmani/web-quality-skills `skills/core-web-vitals` | `afa8da9` | MIT | LCP, INP, CLS diagnosis |
| [web-quality-audit](web-quality-audit/SKILL.md) | addyosmani/web-quality-skills `skills/web-quality-audit` | `afa8da9` | MIT | Lighthouse-style whole-site audit |
| [web-design-guidelines](web-design-guidelines/SKILL.md) | vercel-labs/agent-skills `skills/web-design-guidelines` | `5a37a63` | MIT per upstream README (no license file in the repo) | Interface-guideline review of UI code |
| [vue](vue/SKILL.md) | antfu/skills `skills/vue` (generated from vuejs/docs, Vue 3.5) | `4d26183` | MIT | `<script setup>` macros, reactivity, built-ins |
| [seo-audit](seo-audit/SKILL.md) | coreyhaines31/marketingskills `skills/seo-audit` v2.2.13 | `e3c5fbb` | MIT | Technical, on-page and local SEO diagnosis |
| [schema](schema/SKILL.md) | coreyhaines31/marketingskills `skills/schema` v2.0.5 | `e3c5fbb` | MIT | Choosing and validating JSON-LD types |
| [ai-seo](ai-seo/SKILL.md) | coreyhaines31/marketingskills `skills/ai-seo` v2.13.1 | `e3c5fbb` | MIT | AI search and answer-engine visibility |
| [cro](cro/SKILL.md) | coreyhaines31/marketingskills `skills/cro` v2.0.6 | `e3c5fbb` | MIT | General page and form conversion method |

Full commit hashes: web-quality-skills `afa8da942115f2961fdbfa80807ea0b232ff6c00`, agent-skills
`5a37a6329fbad3666c3207392a6a7c0110e92efb`, antfu/skills
`4d26183aa3b91563455ad335ddaecd110711b59c`, marketingskills
`e3c5fbbd53ff1d45fd9e868025a78f23064383e3`. The marketing skills were copied without their
`evals/` fixtures.

### Known conflicts, and which side wins

| Vendored skill says | Here |
|---|---|
| `web-design-guidelines`: rules in React and Tailwind idiom; avoid first person; curly quotes; `&` over "and" | Translate to Vue and Bulma. Copy rules come from `writing` and `docs/BRAND_GUIDELINES.md` |
| `web-quality-audit`, `performance`: preconnect to third-party origins, inline critical CSS | One third-party origin exists; `inlineStyles` is off on purpose (`nuxt.config.ts`) |
| `web-quality-audit`: links to `../best-practices/SKILL.md`, which is not installed; `scripts/analyze.sh` needs `bash` and `jq` | Skip the link. `npm run check` is the source smoke test here |
| `vue`: prefer `shallowRef`, avoid reactive props destructure | Follow the surrounding file |
| `cro`: A/B test ideas, pricing-page experiments, exit-intent popups, social-proof headlines, auto-focus on the first field | `wesdevpro-conversion-optimization` decides; most of these are unavailable |
| `seo-audit`: `references/ai-writing-detection.md` house style; engagement metrics; Search Console assumed | `writing` is the house style; Cloudflare Web Analytics has no engagement metrics |
| `schema`: React examples, sample `aggregateRating`, `address` required on LocalBusiness | Emit via `useHead` + `JSON.stringify` (`seo`); no ratings, no street address |
| `ai-seo`: run `npx` scorers, add `llms.txt` and similar files, named paid tools (some are the upstream author's sponsors) | Proposals for Wesley, never automatic. `/.well-known/mcp.json` already exists |
| All four marketing skills: read `.agents/product-marketing.md` if present | It does not exist; positioning lives in `docs/BRAND_GUIDELINES.md` |

## Considered and left out

Impeccable (needs a downloaded native
binary, telemetry on by default, uploads audit reports when signed in); the Superpowers plugin
(its session hook injects a skill-forcing prompt into every session) and its individual skills
(covered by `wesdevpro-production-readiness` and the owner's installed TDD, debugging and review
skills); Cursor `deslop` (15 lines, folded into `wesdevpro-code-deslop`); antfu and onmax `nuxt`
(written for Nuxt 5; onmax is discontinued); `vuejs-ai/vue-best-practices` (six times the size
of `vue` for the same ground); OpenAI `playwright*` and Anthropic `webapp-testing` (Codex-only
paths or Python, unpinned `npx`); `netlify-deploy` (a manual `--prod` deploy path); the
remaining marketing skills (SaaS, GA4/GTM, paid-link or pressure tactics, or a second house
style competing with `writing`).

`microsoft/playwright-cli` could drive the browser for `wesdevpro-visual-qa`, which uses the
`@playwright/test` dev dependency or the session's own browser tool instead. It is not
installed because it needs a global npm install and pre-approves `npx playwright` commands;
that is Wesley's call.

## Adding a new skill

Create `.claude/skills/<name>/SKILL.md` from this template, fill it in, and add a row to the table
above:

```markdown
---
name: <skill-name>
description: <What this skill covers and when Claude should reach for it. Be specific — this is the only text used to decide whether to load the skill for a given request.>
---

# <Skill Title>

<One paragraph: what this skill helps with in this repo, and why it exists — usually because the
default/generic approach would miss something specific to this project.>

## When to use

- <Concrete trigger 1>
- <Concrete trigger 2>

## Conventions

<The actual project-specific rules, patterns, and gotchas. Prefer short, concrete statements over
prose. Link to real files in the repo (`path/to/file.ts`) instead of re-describing their contents.>

## Common pitfalls

| Pitfall | Fix |
|---|---|
| <Something that has actually gone wrong or is non-obvious> | <How to avoid/fix it> |

## References

<Optional — link to references/*.md for anything long: full prop tables, migration notes, etc.>
```
