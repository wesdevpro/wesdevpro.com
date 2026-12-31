#!/usr/bin/env node
// Checks a deployed copy of the site (a Netlify deploy preview, or production)
// for the things a local build can't show: response headers, redirects,
// status codes and caching. Zero dependencies; Node 18+ global fetch.
//
//   npm run check:preview -- https://deploy-preview-12--wesdevpro.netlify.app
//
// Read-only: it only sends GET requests. Exits 1 if any check fails.

const base = (process.argv[2] || '').replace(/\/+$/, '')
if (!/^https?:\/\//.test(base)) {
  console.error('Usage: npm run check:preview -- <base URL, e.g. https://deploy-preview-1--site.netlify.app>')
  process.exit(2)
}

const results = []
const record = (ok, name, detail = '') => results.push({ ok, name, detail })

async function get(path, { follow = false } = {}) {
  const res = await fetch(base + path, { redirect: follow ? 'follow' : 'manual' })
  return { res, body: follow || res.status < 300 ? await res.text() : '' }
}

async function checkHeaders() {
  const { res } = await get('/')
  const h = res.headers
  const expect = {
    'strict-transport-security': /max-age=\d+/,
    'x-content-type-options': /^nosniff$/i,
    'x-frame-options': /^deny$/i,
    'referrer-policy': /strict-origin-when-cross-origin/,
    'permissions-policy': /camera=\(\)/,
    'cross-origin-opener-policy': /^same-origin$/,
  }
  for (const [name, re] of Object.entries(expect)) {
    const value = h.get(name)
    record(!!value && re.test(value), `header ${name}`, value ?? 'missing')
  }
  const csp = h.get('content-security-policy') ?? h.get('content-security-policy-report-only')
  const mode = h.has('content-security-policy') ? 'enforced' : h.has('content-security-policy-report-only') ? 'report-only' : 'missing'
  record(!!csp && csp.includes("default-src 'self'"), 'header CSP', mode)
  record(!/fonts\.(googleapis|gstatic)\.com/.test(csp ?? ''), 'CSP has no Google Fonts origins')
}

// The content manager needs GitHub and Netlify; the public pages must not get
// them. If both header rules applied, the browser would enforce both policies.
async function checkAdminHeaders() {
  const [home, admin] = await Promise.all([get('/'), get('/admin/')])
  const policy = (page) => page.res.headers.get('content-security-policy') ?? ''
  const csp = policy(admin)
  record(csp.split('default-src').length === 2, '/admin/ sends one CSP', `${csp.split('default-src').length - 1} found`)
  record(csp.includes('https://api.github.com') && !csp.includes('forms.wesdevpro.com'), '/admin/ has its own CSP')
  const opener = admin.res.headers.get('cross-origin-opener-policy')
  record(opener === 'same-origin-allow-popups', '/admin/ lets the login popup report back', opener ?? 'missing')
  record(!policy(home).includes('github'), 'public pages cannot reach GitHub')
}

async function checkRedirects() {
  const cases = [
    ['/projects', '/work'],
    ['/projects/wesdevpro.com', '/work'],
    ['/projects/buefy', '/work/buefy'],
    ['/blog/introduction-post', '/about'],
    // Trailing-slash variants redirect to the canonical slashless URL.
    ['/about/', '/about'],
  ]
  for (const [from, to] of cases) {
    const { res } = await get(from)
    const location = (res.headers.get('location') || '').replace(base, '')
    const target = location.replace(/\/$/, '')
    record(res.status === 301 && target === to, `redirect ${from}`, `${res.status} -> ${location || '(none)'}`)
  }
}

async function checkStatuses() {
  const pages = ['/', '/services', '/services/custom-software', '/services/systems-integration',
    '/services/web-development', '/work', '/work/buefy', '/work/imagine-land-works', '/blog',
    '/blog/buefy-migration', '/about', '/contact', '/privacy']
  for (const path of pages) {
    // Not followed: the canonical URL itself must answer 200, not redirect
    // to a trailing-slash copy (Netlify does that for folder/index.html).
    const { res, body } = await get(path)
    record(res.status === 200, `200 ${path}`, `${res.status}${res.headers.get('location') ? ` -> ${res.headers.get('location')}` : ''}`)
    if (path === '/') {
      record(!/fonts\.(googleapis|gstatic)\.com/.test(body), 'home HTML has no Google Fonts URL')
      record(/rel="preload"[^>]*\.woff2/.test(body), 'home HTML preloads fonts')
    }
  }
  for (const path of ['/work/bluebird-theatre', '/this-page-does-not-exist']) {
    const { res } = await get(path, { follow: true })
    record(res.status === 404, `404 ${path}`, String(res.status))
  }
}

async function checkSeoFiles() {
  const { res, body } = await get('/sitemap.xml', { follow: true })
  record(res.status === 200, 'sitemap.xml 200', String(res.status))
  record(!body.includes('bluebird-theatre'), 'sitemap omits bluebird-theatre')
  const { body: robots } = await get('/robots.txt', { follow: true })
  const { body: home } = await get('/', { follow: true })
  const blocked = /^Disallow: \/\s*$/m.test(robots)
  const noindex = /<meta name="robots" content="noindex/.test(home)

  // nuxt-site-config keeps Netlify's preview and branch copies out of search
  // and empties their sitemap. Only production lists pages.
  if (new URL(base).hostname !== 'wesdevpro.com') {
    record(blocked && noindex, 'preview is closed to search engines')
    return
  }
  record(!blocked && !noindex, 'live site is open to search engines')
  for (const slug of ['custom-software', 'systems-integration', 'web-development']) {
    record(body.includes(`/services/${slug}</loc>`), `sitemap lists /services/${slug}`)
  }
  record(body.includes('/privacy</loc>'), 'sitemap lists /privacy')
  record(/Sitemap: https:\/\/wesdevpro\.com\/sitemap\.xml/.test(robots), 'robots.txt references sitemap')
}

async function checkAssets() {
  for (const name of ['space-grotesk', 'inter', 'inconsolata']) {
    const { res } = await get(`/fonts/${name}-latin-var.woff2`, { follow: true })
    record(res.status === 200, `font ${name}`, `${res.status} ${res.headers.get('content-type') ?? ''}`)
  }
  const { body } = await get('/', { follow: true })
  const asset = body.match(/\/_nuxt\/[\w.-]+\.(?:js|css)/)?.[0]
  if (asset) {
    const { res } = await get(asset, { follow: true })
    record(/immutable/.test(res.headers.get('cache-control') ?? ''), 'hashed asset cached immutable', `${asset}: ${res.headers.get('cache-control')}`)
  } else {
    record(false, 'hashed asset cached immutable', 'no /_nuxt/ asset found in home HTML')
  }
}

try {
  await checkHeaders()
  await checkAdminHeaders()
  await checkRedirects()
  await checkStatuses()
  await checkSeoFiles()
  await checkAssets()
} catch (error) {
  record(false, 'request failed', error.message)
}

for (const r of results) console.log(`${r.ok ? 'ok  ' : 'FAIL'} ${r.name}${r.detail ? `  (${r.detail})` : ''}`)
const failed = results.filter((r) => !r.ok).length
console.log(`\n${results.length} checks against ${base}, ${failed} failed.`)
process.exit(failed ? 1 : 0)
