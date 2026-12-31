#!/usr/bin/env node
// Records what search engines and visitors get from a build, so a change can
// be compared with the build before it:
//
//   node scripts/snapshot-dist.mjs dist before.json
//   node scripts/snapshot-dist.mjs --diff before.json after.json
//
// Asset names and Vue's scope ids change with every edit and are left out.

import { gzipSync } from 'node:zlib'
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join, relative } from 'node:path'

const SITE = 'https://wesdevpro.com'

const decode = (text) => text
  .replace(/&quot;/g, '"').replace(/&#39;/g, '\'').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')

const textOf = (html) => decode(html
  .replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/gi, ' ')
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/<[^>]+>/g, ' '))
  .replace(/\s+/g, ' ')
  .trim()

const attribute = (tag, name) => {
  const value = tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'))?.[1]
  return value === undefined ? undefined : decode(value)
}

function readPage(html) {
  const tags = (name) => html.match(new RegExp(`<${name}\\b[^>]*>`, 'gi')) ?? []
  return {
    title: textOf(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? ''),
    canonical: tags('link').filter((tag) => attribute(tag, 'rel') === 'canonical').map((tag) => attribute(tag, 'href')),
    meta: tags('meta')
      .map((tag) => [attribute(tag, 'name') ?? attribute(tag, 'property'), attribute(tag, 'content')])
      .filter(([name]) => name)
      .map((pair) => pair.join(': '))
      .sort(),
    headings: [...html.matchAll(/<(h[1-6])\b[^>]*>([\s\S]*?)<\/\1>/gi)].map(([, level, body]) => `${level}: ${textOf(body)}`),
    structuredData: [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map(([, json]) => JSON.stringify(JSON.parse(json))).sort(),
    links: [...html.matchAll(/(<a\b[^>]*>)([\s\S]*?)<\/a>/gi)].map(([, tag, body]) => `${textOf(body) || attribute(tag, 'aria-label')} -> ${attribute(tag, 'href')}`),
    ids: [...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id),
    analytics: tags('script').filter((tag) => /cloudflareinsights/.test(tag)).length,
    text: textOf(html.match(/<body[\s\S]*<\/body>/i)?.[0] ?? ''),
  }
}

/** Links to a page or section that doesn't exist. */
function brokenLinks(pages, root) {
  const broken = []
  for (const [path, page] of Object.entries(pages)) {
    for (const link of page.links) {
      const href = link.slice(link.lastIndexOf(' -> ') + 4)
      if (!/^[/#]/.test(href)) continue
      const url = new URL(href, SITE + path)
      const target = pages[url.pathname]
      if (!target && !existsSync(join(root, url.pathname))) broken.push(`${path}: ${href}`)
      else if (target && url.hash && !target.ids.includes(decodeURIComponent(url.hash.slice(1)))) broken.push(`${path}: ${href}`)
    }
  }
  return broken
}

async function snapshot(root) {
  const files = (await readdir(root, { recursive: true, withFileTypes: true }))
    .filter((entry) => entry.isFile())
    .map((entry) => relative(root, join(entry.parentPath, entry.name)))
    .sort()
  const read = (file) => readFile(join(root, file), 'utf-8').catch(() => '')

  const pages = {}
  for (const file of files.filter((name) => name.endsWith('.html') && !/^(?:200|admin\/)/.test(name))) {
    pages[`/${file.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '')}`] = readPage(await read(file))
  }

  const sizes = {}
  for (const type of ['js', 'css']) {
    const assets = await Promise.all(files.filter((name) => name.endsWith(`.${type}`) && name.startsWith('_nuxt/')).map((name) => readFile(join(root, name))))
    sizes[type] = {
      bytes: assets.reduce((total, asset) => total + asset.length, 0),
      gzip: assets.reduce((total, asset) => total + gzipSync(asset, { level: 9 }).length, 0),
    }
  }

  return {
    pages,
    broken: brokenLinks(pages, root),
    robots: await read('robots.txt'),
    sitemap: (await read('sitemap.xml')).match(/<loc>[^<]*/g)?.sort(),
    feed: (await read('feed.xml')).replace(/<lastBuildDate>[^<]*<\/lastBuildDate>/, ''),
    redirects: await read('_redirects'),
    headers: (await read('_headers')).replace(/X-Sitemap-Prerendered:.*/g, ''),
    sizes,
  }
}

function differences(before, after, path = '') {
  if (JSON.stringify(before) === JSON.stringify(after)) return []
  if (Array.isArray(before) && Array.isArray(after)) {
    const removed = before.filter((item) => !after.includes(item)).map((item) => `- ${item}`)
    const added = after.filter((item) => !before.includes(item)).map((item) => `+ ${item}`)
    return [`${path}\n    ${[...removed, ...added].join('\n    ') || 'order or count changed'}`]
  }
  if (before && after && typeof before === 'object' && typeof after === 'object') {
    return [...new Set([...Object.keys(before), ...Object.keys(after)])]
      .flatMap((key) => differences(before[key], after[key], path ? `${path} ${key}` : key))
  }
  return [`${path}\n    - ${JSON.stringify(before)}\n    + ${JSON.stringify(after)}`]
}

const [first, second, third] = process.argv.slice(2)
if (first === '--diff') {
  const [before, after] = await Promise.all([second, third].map(async (file) => JSON.parse(await readFile(file, 'utf-8'))))
  for (const type of ['js', 'css']) {
    const [old, now] = [before.sizes[type], after.sizes[type]]
    const change = (((now.gzip - old.gzip) / old.gzip) * 100).toFixed(2)
    console.log(`${type}: ${old.bytes} -> ${now.bytes} bytes, ${old.gzip} -> ${now.gzip} gzipped (${change}%)`)
  }
  const found = differences({ ...before, sizes: null }, { ...after, sizes: null })
  console.log(found.length ? `\n${found.join('\n')}` : 'No other differences.')
  // Not process.exit(): that cuts off output still going into a pipe.
  process.exitCode = found.length ? 1 : 0
} else {
  await writeFile(second, JSON.stringify(await snapshot(first), null, 2))
  console.log(`Wrote ${second}`)
}
