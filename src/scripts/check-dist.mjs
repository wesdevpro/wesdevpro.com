#!/usr/bin/env node
// Post-generate sanity checks for the static site in dist/.
// Zero dependencies on purpose: plain Node and regular expressions, which is
// enough for the prerendered HTML Nuxt produces. Run after `npm run generate`:
//
//   npm run check
//
// Exits 1 and lists every failure if any page breaks a rule.

import { readdir, readFile } from 'node:fs/promises'
import { basename, join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gunzipSync } from 'node:zlib'

const root = fileURLToPath(new URL('../dist', import.meta.url))

const ORIGIN = 'https://wesdevpro.com'
const OWN_HOSTS = new Set(['wesdevpro.com', 'www.wesdevpro.com'])
const MAX_SHARE_IMAGE_BYTES = 200 * 1024

// Nuxt's generated fallbacks are not real pages.
const SKIP = new Set(['200.html', '404.html'])

async function walk(dir) {
  const out = []
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === '_nuxt' || entry.name === 'api' || entry.name.startsWith('.')) continue
      out.push(...(await walk(full)))
    } else if (entry.name.endsWith('.html') && !SKIP.has(entry.name)) {
      out.push(full)
    }
  }
  return out
}

// Third-party hosts a page may load anything from, and why. The site is
// cookieless and needs no consent banner only while this list stays this
// short (docs/compliance/COOKIE_INVENTORY.md). Adding a host here means
// updating that inventory and the privacy notice in the same change, and
// re-checking whether consent is now required.
const ALLOWED_THIRD_PARTY_HOSTS = new Map([
  ['static.cloudflareinsights.com', 'Cloudflare Web Analytics beacon (cookieless)'],
  ['challenges.cloudflare.com', 'Turnstile spam check, loaded on /contact once a visitor starts the form'],
])

// Known tracking and advertising signatures, caught even when inlined.
const TRACKER_PATTERN = /googletagmanager\.com|google-analytics\.com|\bgtag\(|connect\.facebook\.net|\bfbq\(|clarity\.ms|hotjar\.com|doubleclick\.net|snap\.licdn\.com|analytics\.tiktok\.com/i

// Hosts of resources the browser fetches on page load. Plain links
// (<a href>) are excluded: following one is the visitor's choice.
function thirdPartyHosts(html) {
  const hosts = new Set()
  for (const [tag, name] of html.matchAll(/<(script|iframe|img|embed|object|video|audio|source|link)\b[^>]*>/gi)) {
    if (name.toLowerCase() === 'link' && !/\srel="(?:stylesheet|preload|modulepreload|prefetch|preconnect|dns-prefetch|icon|apple-touch-icon|manifest)"/i.test(tag)) continue
    for (const [, value] of tag.matchAll(/\s(?:src|href|data|srcset|poster)="([^"]+)"/gi)) {
      for (const candidate of value.split(',')) {
        const host = candidate.trim().match(/^(?:https?:)?\/\/([^/\s:]+)/i)?.[1]?.toLowerCase()
        if (host && !OWN_HOSTS.has(host)) hosts.add(host)
      }
    }
  }
  return hosts
}

// The tags and text of a page, without anything a script or style only quotes.
function markup(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
}

function visibleText(html) {
  return markup(html)
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
}

function meta(html, key) {
  return html.match(new RegExp(`<meta[^>]+(?:name|property)="${key}"[^>]+content="([^"]*)"`, 'i'))?.[1]
}

// The file in dist/ that answers a path, as Netlify looks for it.
function fileFor(path) {
  return [path, `${path}.html`, `${path.replace(/\/$/, '')}/index.html`].find((file) => files.has(file))
}

const idCache = new Map()
async function idsIn(file) {
  if (!idCache.has(file)) {
    const html = markup(await readFile(root + file, 'utf-8'))
    idCache.set(file, new Set([...html.matchAll(/<[a-z][^>]*?\sid="([^"]*)"/gi)].map(([, id]) => id)))
  }
  return idCache.get(file)
}

// Every link to this site must reach a page, a file or a redirect, and its
// #anchor must be an id on that page.
async function brokenLinks(html, page) {
  const problems = []
  const hrefs = new Set([...markup(html).matchAll(/<a\b[^>]*?\shref="([^"]*)"/gi)].map(([, href]) => href.replaceAll('&amp;', '&')))
  for (const href of hrefs) {
    const url = new URL(href, ORIGIN + page)
    if (!/^https?:$/.test(url.protocol) || !OWN_HOSTS.has(url.hostname)) continue
    const path = decodeURIComponent(url.pathname)
    if (redirects.has(path)) continue
    const file = fileFor(path)
    const anchor = decodeURIComponent(url.hash.slice(1))
    if (!file) problems.push(`broken link to ${href}`)
    // "#top" scrolls to the top without an element to match.
    else if (anchor && anchor !== 'top' && file.endsWith('.html') && !(await idsIn(file)).has(anchor)) problems.push(`link to ${href}, but that page has no id "${anchor}"`)
  }
  return problems
}

// An object with only an @id points at a node; anything more describes it.
function collectNodes(value, defined, referenced) {
  if (!value || typeof value !== 'object') return
  if (value['@id']) (Object.keys(value).length > 1 ? defined : referenced).add(value['@id'])
  for (const child of Object.values(value)) collectNodes(child, defined, referenced)
}

function structuredDataProblems(html) {
  const problems = []
  const defined = new Set()
  const referenced = new Set()
  for (const [, block] of html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      collectNodes(JSON.parse(block), defined, referenced)
    } catch (error) {
      problems.push(`JSON-LD does not parse: ${error.message}`)
    }
  }
  for (const id of referenced) {
    const own = id.startsWith(ORIGIN) || /^[#/]/.test(id)
    if (own && !defined.has(id)) problems.push(`JSON-LD refers to ${id}, which this page does not describe`)
  }
  return problems
}

// Pixel size from the header of a PNG, JPEG or WebP file.
function imageSize(data) {
  if (data.toString('latin1', 1, 4) === 'PNG') return [data.readUInt32BE(16), data.readUInt32BE(20)]
  if (data.toString('latin1', 8, 12) === 'WEBP') {
    const format = data.toString('latin1', 12, 16)
    if (format === 'VP8 ') return [data.readUInt16LE(26) & 0x3fff, data.readUInt16LE(28) & 0x3fff]
    if (format === 'VP8L') return [(data.readUInt32LE(21) & 0x3fff) + 1, ((data.readUInt32LE(21) >>> 14) & 0x3fff) + 1]
    if (format === 'VP8X') return [data.readUIntLE(24, 3) + 1, data.readUIntLE(27, 3) + 1]
  }
  if (data.readUInt16BE(0) === 0xffd8) {
    // Walk the segments to the frame header, which holds the size.
    for (let at = 2; at + 9 < data.length; at += 2 + data.readUInt16BE(at + 2)) {
      const marker = data[at + 1]
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return [data.readUInt16BE(at + 7), data.readUInt16BE(at + 5)]
    }
  }
}

async function shareImageProblems(html) {
  const image = meta(html, 'og:image')
  if (image === undefined) return []
  const url = new URL(image, ORIGIN)
  const path = decodeURIComponent(url.pathname)
  if (!OWN_HOSTS.has(url.hostname) || !files.has(path)) return [`og:image ${image} is not a file in dist/`]

  const problems = []
  const data = await readFile(root + path)
  if (data.length > MAX_SHARE_IMAGE_BYTES) problems.push(`og:image ${path} is ${Math.round(data.length / 1024)}KB (keep it at 200KB or less)`)
  const declared = [meta(html, 'og:image:width'), meta(html, 'og:image:height')]
  const actual = imageSize(data)
  if (declared.some((value, side) => value !== undefined && Number(value) !== actual?.[side])) {
    problems.push(`og:image ${path} is declared ${declared.join('x')} but is ${actual?.join('x') ?? 'not a PNG, JPEG or WebP'}`)
  }
  return problems
}

// Search results need a different title and description for each page.
const seen = { title: new Map(), description: new Map() }
function duplicates(page, values) {
  const problems = []
  for (const [name, value] of Object.entries(values)) {
    if (!value) continue
    const first = seen[name].get(value)
    if (first) problems.push(`same ${name} as ${first}`)
    else seen[name].set(value, page)
  }
  return problems
}

async function check(html, page) {
  const problems = []
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim()
  if (!title) problems.push('missing or empty <title>')

  // Search rules apply to pages meant for search. The /admin/ content
  // manager is not one: it is noindex and has no description, canonical or
  // H1. It is exempted by path, not by its robots meta, so a public page that
  // is noindex by mistake still fails here. Every other rule below still
  // applies to it.
  const isAdmin = page === '/admin' || page.startsWith('/admin/')
  if (!isAdmin) {
    const description = meta(html, 'description')
    if (!description) problems.push('missing meta description')
    else if (description.length > 170) problems.push(`meta description is ${description.length} chars (aim for 170 or fewer)`)

    if (!/<link[^>]+rel="canonical"[^>]+href="https:\/\/wesdevpro\.com[^"]*"/i.test(html)) problems.push('missing canonical link')

    const h1Count = (html.match(/<h1[\s>]/gi) || []).length
    if (h1Count !== 1) problems.push(`expected exactly one <h1>, found ${h1Count}`)

    if (!meta(html, 'robots')?.includes('noindex')) problems.push(...duplicates(page, { title, description }))
  }
  if (!/<html[^>]+lang="en"/i.test(html)) problems.push('missing <html lang="en">')

  for (const img of html.match(/<img\b[^>]*>/gi) || []) {
    // Vue renders alt="" as a bare `alt`, which HTML treats as empty alt
    // (a decorative image), so accept the attribute with or without a value.
    if (!/\salt(?=[\s=>/])/.test(img)) problems.push(`<img> without alt: ${img.slice(0, 80)}`)
  }

  for (const host of thirdPartyHosts(html)) {
    if (!ALLOWED_THIRD_PARTY_HOSTS.has(host)) problems.push(`loads from unregistered third-party host ${host} (register it in check-dist.mjs and docs/compliance/COOKIE_INVENTORY.md, and update /privacy)`)
  }
  const tracker = html.match(TRACKER_PATTERN)?.[0]
  if (tracker) problems.push(`tracking or advertising code found (${tracker}); the site has no consent banner, so this cannot ship as is`)

  // The privacy notice must be one click away from every page (CalOPPA
  // "conspicuously posted"). The footer carries the link.
  if (!/<a\b[^>]*\shref="\/privacy"/i.test(html)) problems.push('no link to /privacy')

  const text = visibleText(html)
  if (text.includes('—')) problems.push('em dash in visible text (house style: none)')
  if (/\bTODO\b/.test(text)) problems.push('visible TODO text')
  if (/lorem ipsum/i.test(text)) problems.push('placeholder lorem ipsum text')

  problems.push(...await brokenLinks(html, page), ...structuredDataProblems(html), ...await shareImageProblems(html))

  return problems
}

const pageFiles = await walk(root).catch((error) => {
  console.error(`Could not read ${root}. Run \`npm run generate\` first.\n${error.message}`)
  process.exit(1)
})

const entries = (await readdir(root, { recursive: true, withFileTypes: true })).filter((entry) => entry.isFile())
// Every file in dist/ by its address.
const files = new Set(entries.map((entry) => '/' + relative(root, join(entry.parentPath, entry.name)).split(sep).join('/')))
const redirects = new Set((await readFile(join(root, '_redirects'), 'utf-8').catch(() => ''))
  .split('\n')
  .map((line) => line.trim().split(/\s+/))
  .filter(([from, , status]) => from && !from.includes('*') && /^30\d$/.test(status))
  .map(([from]) => from))

let failures = 0
for (const file of pageFiles.sort()) {
  const html = await readFile(file, 'utf-8')
  // netlify-static redirect stubs, if any, are not pages.
  if (/<meta[^>]+http-equiv="refresh"/i.test(html)) continue
  const page = '/' + relative(root, file).split(sep).join('/').replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '')
  const problems = await check(html, page)
  if (problems.length) {
    failures += problems.length
    console.log(`FAIL ${page}`)
    for (const problem of problems) console.log(`  - ${problem}`)
  } else {
    console.log(`ok   ${page}`)
  }
}

// Work entries marked `offline: true` must not reach a visitor in any file,
// including the content dumps, which are gzipped and base64 encoded.
const workDir = fileURLToPath(new URL('../content/work', import.meta.url))
const offlinePaths = []
for (const file of await readdir(workDir)) {
  const frontmatter = (await readFile(join(workDir, file), 'utf-8')).split(/^---\s*$/m)[1] ?? ''
  if (/^offline:\s*true\b/m.test(frontmatter)) offlinePaths.push(`/work/${basename(file, '.md')}`)
}
let dumps = 0
for (const entry of entries) {
  if (!/\.(?:html|json|txt|xml|js)$|^_(?:headers|redirects)$/.test(entry.name)) continue
  const file = join(entry.parentPath, entry.name)
  let text = await readFile(file, 'utf-8')
  if (entry.name === 'sql_dump.txt') {
    text = gunzipSync(Buffer.from(text, 'base64')).toString()
    dumps++
  }
  for (const path of offlinePaths.filter((path) => text.includes(path))) {
    failures++
    console.log(`FAIL ${relative(root, file)}\n  - contains the unpublished work entry ${path}`)
  }
}
if (!dumps) {
  failures++
  console.log('FAIL no content dump found, so unpublished work entries could not be checked')
}

console.log(`\n${pageFiles.length} pages checked, ${failures} problem${failures === 1 ? '' : 's'}.`)
process.exit(failures ? 1 : 0)
