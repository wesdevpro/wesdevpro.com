// RSS 2.0 feed of the blog, prerendered to dist/feed.xml (listed in
// nitro.prerender.routes, since only a <link rel="alternate"> points here).
// Built from the same `blog` collection the pages use, so it can't drift.

import { SITE_URL } from '~~/app/utils/site'

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export default defineEventHandler(async (event) => {
  const posts = (await queryCollection(event, 'blog').all())
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const items = posts.map((post) => {
    const url = `${SITE_URL}${post.path}`
    const categories = [post.category, ...(post.tags ?? [])]
      .filter((value, index, all): value is string => !!value && all.indexOf(value) === index)
      .map((value) => `      <category>${escapeXml(value)}</category>`)
      .join('\n')
    return [
      '    <item>',
      `      <title>${escapeXml(post.title)}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      `      <pubDate>${new Date(post.date).toUTCString()}</pubDate>`,
      post.description ? `      <description>${escapeXml(post.description)}</description>` : '',
      categories,
      '    </item>',
    ].filter(Boolean).join('\n')
  })

  const lastBuild = posts.length
    ? new Date(Math.max(...posts.map((p) => new Date(p.updated || p.date).getTime()))).toUTCString()
    : new Date().toUTCString()

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>wesdevpro blog</title>
    <link>${SITE_URL}/blog</link>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Articles from wesdevpro on custom software, automation, and websites for small businesses, plus notes from maintaining Buefy.</description>
    <language>en-us</language>
    <lastBuildDate>${lastBuild}</lastBuildDate>
${items.join('\n')}
  </channel>
</rss>
`

  setResponseHeader(event, 'content-type', 'application/rss+xml; charset=utf-8')
  return xml
})
