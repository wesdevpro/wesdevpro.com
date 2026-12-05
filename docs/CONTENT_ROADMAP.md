# Content Roadmap (12 months)

**Covers:** January to December 2027. **Cadence:** one substantial post a month. That pace is sustainable alongside client work and full-time employment, and it beats sporadic bursts.

## Rules

- **Wesley writes or substantially rewrites every post.** AI can help outline or edit, but nothing ships unreviewed or in a generic voice. Follow `.claude/skills/writing/SKILL.md`.
- **Every post answers one real question** a small business owner would type into a search box, then links to the one service page it relates to.
- **Use real specifics** from client work (with permission), Buefy, or tested examples. Never invent case studies or numbers.
- Set `category` in frontmatter (the schema enforces the list below) and fill in `description` and `coverImage`.

## Categories

These are enforced by the `blog` schema in `src/content.config.ts`:

| Category | Purpose |
|---|---|
| AI for small businesses | Practical, responsible AI use. Builds trust for the AI work inside the services. |
| Business automation | Workflow and integration how-tos and explainers. Feeds `/services/systems-integration`. |
| Website strategy | Costs, planning and local search. Feeds `/services/web-development`. |
| Software engineering | Build vs buy and maintainability. Feeds `/services/custom-software`. |
| Open source | Buefy and maintenance lessons. This is the credibility channel. |
| Business technology | Tool choices and security basics. |
| Behind the build | Case-study companion posts. |

## Calendar

| Month | Working title | Category | Search intent | Links to |
|---|---|---|---|---|
| Jan | Five repetitive tasks a small business can automate this year | Business automation | "what can I automate in my small business" | /services/systems-integration |
| Feb | What does a professional small business website actually cost? | Website strategy | "how much does a small business website cost" | /services/web-development |
| Mar | How to use AI without exposing sensitive business information | AI for small businesses | "is it safe to use ChatGPT for business data" | /services/custom-software |
| Apr | When should a business invest in custom software? | Software engineering | "custom software vs off the shelf" | /services/custom-software |
| May | Why your business software should talk to each other (and what it costs when it doesn't) | Business automation | "integrate CRM and accounting software" | /services/systems-integration |
| Jun | Behind the build: Imagine Land Works | Behind the build | brand and referral | /work/imagine-land-works |
| Jul | What maintaining an open-source library taught me about reliable software | Open source | brand and developer referral | /work/buefy |
| Aug | When to automate and when to keep a person involved | AI for small businesses | "human in the loop automation" | /services/systems-integration |
| Sep | Connecting your website contact form to a CRM: options and tradeoffs | Business automation | "connect website form to CRM" | /services/systems-integration |
| Oct | Local search basics for service businesses (what a developer can and can't do) | Website strategy | "how to show up on Google maps small business" | /services/web-development |
| Nov | Questions to ask before hiring a developer for your business | Business technology | "how to hire a web developer" | /contact |
| Dec | A year of Buefy on Vue 3: what changed and what's next | Open source | developer audience | /work/buefy |

### Backlog

- Turning invoices into accounting records automatically: a walkthrough
- Who should own your website's domain and hosting (hint: you)
- Spreadsheet to web app: signs you've outgrown the spreadsheet
- What "accessible website" means and why it matters for small businesses
- Rewrite `introduction-post.md` to the current positioning and in first person (the writing skill flags its third-person drift)

## Publishing checklist

- [ ] It answers one question. The first paragraph states the answer.
- [ ] First person, no em dashes, no banned words. `npm run check` passes.
- [ ] `title`, `description` (170 characters or fewer), `category`, `tags`, `date`, `coverImage` and `author` are set.
- [ ] It links to one service page and one related post or case study.
- [ ] Any figures are cited with a source and date.
- [ ] Reviewed by Wesley before publishing.
