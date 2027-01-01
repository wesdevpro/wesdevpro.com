import type { H3Event } from 'h3'
import { SITE_URL } from '~~/app/utils/site'

interface McpPageEntry {
  id: string
  path: string
  title: string
  description: string
  section: 'static' | 'blog' | 'work' | 'services'
  tags?: string[]
}

const mcpPageSchema = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    path: { type: 'string' },
    title: { type: 'string' },
    description: { type: 'string' },
    section: { type: 'string', enum: ['static', 'blog', 'work', 'services'] },
    tags: { type: 'array', items: { type: 'string' } },
  },
  required: ['id', 'path', 'title', 'description', 'section'],
} as const

interface StaticPageMeta {
  path: string
  title: string
  description: string
  /** Its questions and answers, if it has any. */
  questions: string
}

/**
 * Static app-router pages have no frontmatter, so title/description are
 * pulled straight from each page's own `useSeoMeta({ title, description })`
 * call via a plain-text scan — that's what keeps this half of the manifest
 * in sync without a hand-maintained list. Only literal string values are
 * matched; pages whose title is computed (e.g. `blog/[slug].vue`) are
 * skipped here because their entries come from the content collection scan
 * in `getContentPages` instead.
 */
async function scanStaticPages(): Promise<StaticPageMeta[]> {
  const { readdir, readFile } = await import('node:fs/promises')
  const { join, relative, sep } = await import('node:path')
  const pagesDir = join(process.cwd(), 'app/pages')

  const files: string[] = []
  async function walk(dir: string) {
    const entries = await readdir(dir, { withFileTypes: true })
    for (const entry of entries) {
      const full = join(dir, entry.name)
      if (entry.isDirectory()) {
        await walk(full)
      } else if (entry.isFile() && entry.name.endsWith('.vue') && !entry.name.includes('[')) {
        files.push(full)
      }
    }
  }
  await walk(pagesDir)

  const pages: StaticPageMeta[] = []
  for (const file of files) {
    const source = await readFile(file, 'utf-8')
    const titleMatch = source.match(/useSeoMeta\(\{[^}]*?title:\s*(['"`])((?:\\.|(?!\1).)*)\1/s)
    if (!titleMatch) continue

    const descriptionMatch = source.match(/useSeoMeta\(\{[^}]*?description:\s*(['"`])((?:\\.|(?!\1).)*)\1/s)
    const relPath = relative(pagesDir, file).split(sep).join('/')
    pages.push({
      path: toRoutePath(relPath),
      title: unescapeQuotes(titleMatch[2]),
      description: unescapeQuotes(descriptionMatch?.[2] ?? ''),
      questions: [...source.matchAll(/(?:question|answer): '((?:\\.|[^'\\])*)'/g)].map((match) => unescapeQuotes(match[1]!)).join(' '),
    })
  }
  return pages
}

/** The scan reads source text, where a quote inside a string is `\'`. */
function unescapeQuotes(text: string): string {
  return text.replace(/\\(['"`])/g, '$1')
}

function toRoutePath(relFile: string): string {
  const withoutExt = relFile.replace(/\.vue$/, '')
  const withoutIndex = withoutExt.replace(/(^|\/)index$/, '')
  return withoutIndex ? `/${withoutIndex}` : '/'
}

/**
 * Blog posts, work/case-study entries, and services each render at a real,
 * distinct route (`[slug].vue`), so they're listed individually. Authors
 * are page metadata rather than pages, so that collection is not scanned.
 * Work entries marked `offline` 404 on the site, so they're left out here
 * too rather than advertising a page that doesn't resolve.
 */
async function getContentPages(event: H3Event): Promise<McpPageEntry[]> {
  const [blogPosts, allWorkItems, services] = await Promise.all([
    queryCollection(event, 'blog').all(),
    queryCollection(event, 'work').all(),
    queryCollection(event, 'services').all(),
  ])
  const workItems = allWorkItems.filter((item) => !item.offline)

  const blogPages: McpPageEntry[] = blogPosts.map((post) => ({
    id: post.path,
    path: post.path,
    title: post.title,
    description: post.description ?? '',
    section: 'blog',
    tags: post.tags,
  }))

  const workPages: McpPageEntry[] = workItems.map((item) => ({
    id: item.path,
    path: item.path,
    title: item.name,
    description: item.description ?? '',
    section: 'work',
    tags: item.tags,
  }))

  const servicePages: McpPageEntry[] = services.map((service) => ({
    id: service.path,
    path: service.path,
    title: service.title,
    description: service.summary ?? service.whoFor ?? '',
    section: 'services',
  }))

  return [...blogPages, ...workPages, ...servicePages]
}

/** Words in Markdown's parsed tree. Code samples and component settings are left out. */
function bodyText(node: unknown): string {
  if (typeof node === 'string') return node
  if (!Array.isArray(node) || node[0] === 'pre' || node[0] === 'style' || node[0] === null) return ''
  return node.slice(2).map(bodyText).join(' ')
}

/** The searchable words of each page, by path. */
export async function getPageText(event: H3Event): Promise<Record<string, string>> {
  const [posts, work, services] = await Promise.all([
    queryCollection(event, 'blog').all(),
    queryCollection(event, 'work').all(),
    queryCollection(event, 'services').all(),
  ])
  const text: Record<string, string> = {}
  for (const page of [...posts, ...work, ...services]) {
    const { value = [] } = page.body as unknown as { value?: unknown[] }
    text[page.path] = value.map(bodyText).join(' ')
  }
  for (const service of services) {
    const faq = (service.faq ?? []).flatMap((item) => [item.question, item.answer])
    text[service.path] = [service.whoFor, ...(service.includes ?? []), service.priceFactors, ...faq, text[service.path]].join(' ')
  }
  // Questions on static pages are written in the page itself.
  for (const { path, questions } of await scanStaticPages()) {
    if (questions) text[path] = questions
  }
  return text
}

export async function getAllPages(event: H3Event): Promise<McpPageEntry[]> {
  const [staticPages, contentPages] = await Promise.all([
    scanStaticPages(),
    getContentPages(event),
  ])

  const staticEntries: McpPageEntry[] = staticPages.map((page) => ({
    id: page.path,
    path: page.path,
    title: page.title,
    description: page.description,
    section: 'static',
  }))

  return [...staticEntries, ...contentPages].sort((a, b) => a.path.localeCompare(b.path))
}

export function searchPages(pages: McpPageEntry[], query: string): McpPageEntry[] {
  const q = query.trim().toLowerCase()
  if (!q) return pages
  return pages.filter((page) => {
    const haystack = [page.title, page.description, ...(page.tags ?? [])].join(' ').toLowerCase()
    return haystack.includes(q)
  })
}

const sectionLabels: Record<McpPageEntry['section'], string> = {
  static: 'Site pages',
  blog: 'Blog posts',
  work: 'Work / case studies',
  services: 'Services',
}

export function getSections(pages: McpPageEntry[]) {
  const bySection = new Map<McpPageEntry['section'], McpPageEntry[]>()
  for (const page of pages) {
    const list = bySection.get(page.section) ?? []
    list.push(page)
    bySection.set(page.section, list)
  }

  return Array.from(bySection.entries()).map(([section, items]) => ({
    id: section,
    label: sectionLabels[section],
    count: items.length,
    paths: items.map((item) => item.path),
  }))
}

export async function buildMcpManifest(event: H3Event) {
  const pages = await getAllPages(event)

  return {
    schema_version: '1.0',
    name: 'wesdevpro.com',
    description: 'The website of wesdevpro: custom software, systems integration, and websites for small businesses. Machine-readable manifest of this site\'s pages and content-lookup actions.',
    site_url: SITE_URL,
    generated_at: new Date().toISOString(),
    pages,
    actions: [
      {
        name: 'list-sections',
        description: 'List the site\'s content sections (static pages, blog, work, services) with a count and the paths in each.',
        endpoint: '/api/mcp/sections',
        method: 'GET',
        input_schema: {
          type: 'object',
          properties: {},
          additionalProperties: false,
        },
        output_schema: {
          type: 'object',
          properties: {
            sections: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  id: { type: 'string' },
                  label: { type: 'string' },
                  count: { type: 'integer' },
                  paths: { type: 'array', items: { type: 'string' } },
                },
                required: ['id', 'label', 'count', 'paths'],
              },
            },
          },
          required: ['sections'],
        },
      },
      {
        name: 'search-content',
        description: 'Search across all pages by keyword, matched against each page\'s title, description, and tags. This site is prerendered to static files with no live backend, so the deployed endpoint always serves its build-time response — an empty `query` (the prerendered default) returns the full page corpus for the agent to filter locally. Run against `nuxt dev`, `query` is matched server-side.',
        endpoint: '/api/mcp/search',
        method: 'GET',
        input_schema: {
          type: 'object',
          properties: {
            query: { type: 'string', description: 'Keyword or phrase to match against title/description/tags.' },
          },
          required: [],
        },
        output_schema: {
          type: 'object',
          properties: {
            query: { type: 'string' },
            results: {
              type: 'array',
              items: { ...mcpPageSchema, properties: { ...mcpPageSchema.properties, text: { type: 'string', description: 'The words on the page, where available.' } } },
            },
          },
          required: ['query', 'results'],
        },
      },
      {
        name: 'get-page-info',
        description: 'Look up a single page\'s metadata by its exact path. Like search-content, the deployed static endpoint has no request-time backend: calling it with no `path` (its prerendered default) returns the full page corpus in `pages` so the agent can match locally; run against `nuxt dev`, a `path` is resolved server-side into `page`.',
        endpoint: '/api/mcp/page-info',
        method: 'GET',
        input_schema: {
          type: 'object',
          properties: {
            path: { type: 'string', description: 'Exact site path, e.g. "/blog/my-post".' },
          },
          required: ['path'],
        },
        output_schema: {
          type: 'object',
          properties: {
            path: { type: ['string', 'null'] },
            page: { ...mcpPageSchema, nullable: true },
            pages: { type: 'array', items: mcpPageSchema, description: 'Present only when `path` did not resolve to a single page server-side.' },
          },
          required: ['path'],
        },
      },
    ],
  }
}
