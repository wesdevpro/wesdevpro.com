#!/usr/bin/env node
// Serves the generated site the way Netlify does, for the browser tests:
// clean addresses, `_redirects`, a real 404 and the CSP from netlify.toml.
//
//   node scripts/serve-dist.mjs            serves dist/ on port 4173
//   DIST_DIR=../other PORT=4180 node scripts/serve-dist.mjs

import { createServer } from 'node:http'
import { readdir, readFile } from 'node:fs/promises'
import { extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const project = fileURLToPath(new URL('..', import.meta.url))
const root = resolve(project, process.env.DIST_DIR ?? 'dist')
const port = Number(process.env.PORT ?? 4173)

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.wasm': 'application/wasm',
}

const files = new Set(
  (await readdir(root, { recursive: true, withFileTypes: true }))
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name).slice(root.length)),
)

// The production form address must never be reachable from a test.
for (const file of files) {
  if (!/\.(?:html|js|json)$/.test(file)) continue
  if ((await readFile(root + file, 'utf-8')).includes('forms.wesdevpro.com')) {
    console.error(`${file} contains the production form address. Run \`npm run test:build\` before the browser tests.`)
    process.exit(1)
  }
}

const redirects = (await readFile(join(root, '_redirects'), 'utf-8').catch(() => ''))
  .split('\n')
  .map((line) => line.trim().split(/\s+/))
  .filter(([from, , status]) => from && !from.includes('*') && /^30\d$/.test(status))

const netlify = await readFile(join(project, '../netlify.toml'), 'utf-8')
const policy = netlify.match(/^\s*Content-Security-Policy = "(.+)"$/m)[1]
  .replace('https://forms.wesdevpro.com', '')
  .replace(/;\s*upgrade-insecure-requests/, '')

function find(path) {
  return [path, `${path}.html`, `${path.replace(/\/$/, '')}/index.html`].find((file) => files.has(file))
}

createServer(async (request, response) => {
  const { pathname, search } = new URL(request.url, 'http://localhost')
  const path = decodeURIComponent(pathname)

  const redirect = redirects.find(([from]) => from === path)
  if (redirect) {
    response.writeHead(Number(redirect[2]), { Location: redirect[1] + search }).end()
    return
  }

  const file = find(path)
  const type = file && !extname(file) ? TYPES['.json'] : TYPES[extname(file ?? '404.html')]
  response.writeHead(file ? 200 : 404, {
    'Content-Type': type ?? 'application/octet-stream',
    'Content-Security-Policy': policy,
  })
  response.end(request.method === 'HEAD' ? undefined : await readFile(root + (file ?? '/404.html')))
}).listen(port, '127.0.0.1', () => console.log(`Serving ${root} on http://127.0.0.1:${port}`))
