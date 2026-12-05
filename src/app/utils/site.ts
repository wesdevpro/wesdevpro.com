// Site-wide constants and formatting helpers. Files in app/utils are
// auto-imported by Nuxt, so pages and components use these directly.

export const SITE_URL = 'https://wesdevpro.com'

export const DEFAULT_OG_IMAGE = '/images/wesdevpro-banner.jpg'

/** Turns a site-relative path into the absolute URL that og:image, JSON-LD,
 *  and canonical tags require. Absolute URLs pass through unchanged. */
export function absoluteUrl(path = '/'): string {
  if (/^https?:\/\//.test(path)) return path
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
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
