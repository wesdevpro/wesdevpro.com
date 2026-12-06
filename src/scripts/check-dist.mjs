#!/usr/bin/env node
// Post-generate sanity checks for the static site in dist/.
// Zero dependencies on purpose: plain Node and regular expressions, which is
// enough for the prerendered HTML Nuxt produces. Run after `npm run generate`:
//
//   npm run check
//
// Exits 1 and lists every failure if any page breaks a rule.

import { readdir, readFile } from 'node:fs/promises'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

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

function visibleText(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
}

function check(html) {
  const problems = []
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim()
  if (!title) problems.push('missing or empty <title>')

  const description = html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i)?.[1]
  if (!description) problems.push('missing meta description')
  else if (description.length > 170) problems.push(`meta description is ${description.length} chars (aim for 170 or fewer)`)

  if (!/<link[^>]+rel="canonical"[^>]+href="https:\/\/wesdevpro\.com[^"]*"/i.test(html)) problems.push('missing canonical link')
  if (!/<html[^>]+lang="en"/i.test(html)) problems.push('missing <html lang="en">')

  const h1Count = (html.match(/<h1[\s>]/gi) || []).length
  if (h1Count !== 1) problems.push(`expected exactly one <h1>, found ${h1Count}`)

  for (const img of html.match(/<img\b[^>]*>/gi) || []) {
    // Vue renders alt="" as a bare `alt`, which HTML treats as empty alt
    // (a decorative image), so accept the attribute with or without a value.
    if (!/\salt(?=[\s=>/])/.test(img)) problems.push(`<img> without alt: ${img.slice(0, 80)}`)
  }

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
  const problems = check(html)
  const page = '/' + relative(root, file).split(sep).join('/').replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '')
  if (problems.length) {
    failures += problems.length
    console.log(`FAIL ${page}`)
    for (const problem of problems) console.log(`  - ${problem}`)
  } else {
    console.log(`ok   ${page}`)
  }
}

console.log(`\n${files.length} pages checked, ${failures} problem${failures === 1 ? '' : 's'}.`)
process.exit(failures ? 1 : 0)
