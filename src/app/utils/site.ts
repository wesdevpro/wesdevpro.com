// Site-wide constants and formatting helpers. Files in app/utils are
// auto-imported by Nuxt, so pages and components use these directly.

export const SITE_URL = 'https://wesdevpro.com'

// 1200x630 share cards, rendered from the brand tokens by
// docs/brand/render-share-cards.py. Any other image passed to ogImageMeta()
// gets no width/height, since its size isn't known here.
export const DEFAULT_OG_IMAGE = '/images/og-default.png'

const OG_CARD_SIZE = { width: 1200, height: 630 }
const OG_CARDS: Record<string, string> = {
  '/images/og-default.png': 'wesdevpro: software and websites for small businesses',
  '/images/og-about.png': 'Wesley Ford, software engineer in South Carolina',
  '/images/og-custom-software.png': 'wesdevpro Custom Software',
  '/images/og-systems-integration.png': 'wesdevpro Systems Integration',
  '/images/og-web-development.png': 'wesdevpro Web Development',
}

/** og:image plus its alt text and, for the share cards, its size.
 *  Spread into useSeoMeta: `useSeoMeta({ ...ogImageMeta(path, alt), ... })`. */
export function ogImageMeta(path: string = DEFAULT_OG_IMAGE, alt?: string) {
  const isCard = path in OG_CARDS
  return {
    ogImage: absoluteUrl(path),
    ogImageAlt: alt ?? OG_CARDS[path] ?? 'wesdevpro',
    ...(isCard ? { ogImageWidth: OG_CARD_SIZE.width, ogImageHeight: OG_CARD_SIZE.height } : {}),
    twitterCard: 'summary_large_image' as const,
  }
}

/** Turns a site-relative path into the absolute URL that og:image, JSON-LD,
 *  and canonical tags require. Absolute URLs pass through unchanged. */
export function absoluteUrl(path = '/'): string {
  if (/^https?:\/\//.test(path)) return path
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

/** Word count of a Nuxt Content body (minimark: nested [tag, props, ...children]
 *  arrays with plain strings as text). Code blocks count too, which slightly
 *  overstates prose; good enough for a reading-time estimate. */
export function countWords(body: unknown): number {
  let words = 0
  const walk = (node: unknown) => {
    if (typeof node === 'string') {
      words += node.split(/\s+/).filter(Boolean).length
    } else if (Array.isArray(node)) {
      // Element: [tag, props, ...children]. Skip the tag name and props.
      const children = typeof node[0] === 'string' && node.length >= 2 && !Array.isArray(node[1]) && typeof node[1] === 'object'
        ? node.slice(2)
        : node
      children.forEach(walk)
    }
  }
  const value = (body as { value?: unknown } | null)?.value
  walk(value)
  return words
}

/** Minutes to read at about 230 words a minute, never less than 1. */
export function readingMinutes(body: unknown): number {
  return Math.max(1, Math.round(countWords(body) / 230))
}

/** Dates in content are calendar dates, so format in UTC to keep a
 *  "2025-09-07" from rendering as Sep 6 in US time zones. */
export function formatDate(date: string | Date, month: 'short' | 'long' = 'long'): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month,
    day: 'numeric',
    timeZone: 'UTC',
  })
}

/** The contact page, with the service chosen when a page relates to only one. */
export function contactPath(services: { path: string }[]) {
  const [only, ...others] = services
  return only && !others.length ? `/contact?service=${only.path.split('/').pop()}` : '/contact'
}
