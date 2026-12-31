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
        if (host && host !== 'wesdevpro.com' && host !== 'www.wesdevpro.com') hosts.add(host)
      }
    }
  }
  return hosts
}

function visibleText(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
}

function check(html, page) {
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
    const description = html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i)?.[1]
    if (!description) problems.push('missing meta description')
    else if (description.length > 170) problems.push(`meta description is ${description.length} chars (aim for 170 or fewer)`)

    if (!/<link[^>]+rel="canonical"[^>]+href="https:\/\/wesdevpro\.com[^"]*"/i.test(html)) problems.push('missing canonical link')

    const h1Count = (html.match(/<h1[\s>]/gi) || []).length
    if (h1Count !== 1) problems.push(`expected exactly one <h1>, found ${h1Count}`)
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

  return problems
}

const files = await walk(root).catch((error) => {
  console.error(`Could not read ${root}. Run \`npm run generate\` first.\n${error.message}`)
  process.exit(1)
})

let failures = 0
for (const file of files.sort()) {
  const html = await readFile(file, 'utf-8')
  // netlify-static redirect stubs, if any, are not pages.
  if (/<meta[^>]+http-equiv="refresh"/i.test(html)) continue
  const page = '/' + relative(root, file).split(sep).join('/').replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '')
  const problems = check(html, page)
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
for (const entry of await readdir(root, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !/\.(?:html|json|txt|xml|js)$|^_(?:headers|redirects)$/.test(entry.name)) continue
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

console.log(`\n${files.length} pages checked, ${failures} problem${failures === 1 ? '' : 's'}.`)
process.exit(failures ? 1 : 0)
