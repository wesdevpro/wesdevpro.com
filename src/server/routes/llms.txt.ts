// A short guide to the site for AI assistants, in the format at
// https://llmstxt.org. Prerendered to dist/llms.txt from the pages' own titles
// and descriptions, so it can't drift from them.

import { SITE_URL } from '~~/app/utils/site'

export default defineEventHandler(async (event) => {
  const pages = await getAllPages(event)
  const list = (wanted: typeof pages) =>
    wanted.map((page) => `- [${page.title}](${SITE_URL}${page.path}): ${page.description}`).join('\n')
  const section = (name: (typeof pages)[number]['section']) => list(pages.filter((page) => page.section === name))

  const text = `# wesdevpro

> Custom software, systems integration, and websites for small businesses. wesdevpro is the business of Wesley Ford, a software engineer in South Carolina, who also leads the maintenance of Buefy, an open source component library for Vue.

- The first call and the written scope are free. The scope says what will be built, what is left out, how long it should take, and what it costs. Nothing starts until the customer agrees to it.
- If a product the customer can buy already does the job, wesdevpro says so.
- At handover the customer gets the code, the accounts listed in the scope, and documentation another developer can follow.
- The site lists no fixed prices. Each service page says what the price depends on.
- To start a project, people write through the [contact page](${SITE_URL}/contact).

## Services

${section('services')}

## Work

${section('work')}

## Blog

${section('blog')}

## Site pages

${section('static')}

## Machine-readable files

- [Sitemap](${SITE_URL}/sitemap.xml): Every public page.
- [Blog feed](${SITE_URL}/feed.xml): New posts, as RSS.
- [Page manifest](${SITE_URL}/.well-known/mcp.json): Every page with its description, as JSON.
`

  setResponseHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return text
})
