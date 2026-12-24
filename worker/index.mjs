// Receives the contact form, checks the Turnstile token, and emails the
// message. It stores nothing and never logs what a visitor wrote.

const TO = 'wes@wesdevpro.com'
const FROM = { email: 'forms@wesdevpro.com', name: 'Website contact form' }
const SITEVERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

const ORIGIN = /^https:\/\/(?:wesdevpro\.com|deploy-preview-\d+--wesdevpro\.netlify\.app)$/
const EMAIL = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/
const MAX_BYTES = 60_000
const LIMITS = { name: 120, email: 254, message: 4000, service: 60, business: 160, source: 60, cameFrom: 200, token: 2048 }

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') ?? ''
    if (!ORIGIN.test(origin)) return new Response('Not found', { status: 404 })

    const reply = (status, body) =>
      Response.json(body, {
        status,
        headers: { 'Access-Control-Allow-Origin': origin, 'Cache-Control': 'no-store', Vary: 'Origin' },
      })

    if (request.method !== 'POST') return reply(405, { error: 'method' })

    const raw = await request.text()
    if (raw.length > MAX_BYTES) return reply(413, { error: 'too-long' })

    const data = new URLSearchParams(raw)
    const fields = {}
    for (const [key, limit] of Object.entries(LIMITS)) {
      const value = (data.get(key) ?? '').trim()
      if (value.length > limit) return reply(400, { error: 'too-long' })
      // Only the message may span lines, so no field can add a line that
      // looks like another one.
      fields[key] = key === 'message' ? value : value.replace(/\s+/g, ' ')
    }
    if (!fields.name || !fields.message || !EMAIL.test(fields.email)) return reply(400, { error: 'invalid' })

    try {
      if (!(await isHuman(fields.token, new URL(origin).hostname, env))) return reply(403, { error: 'captcha' })
      await env.EMAIL.send({ to: TO, from: FROM, replyTo: fields.email, ...compose(fields) })
    } catch (error) {
      console.error('contact form failed', error.code ?? error.name)
      return reply(502, { error: 'failed' })
    }
    return reply(200, { ok: true })
  },
}

async function isHuman(token, hostname, env) {
  if (!token) return false
  const response = await fetch(SITEVERIFY, {
    method: 'POST',
    body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token }),
  })
  const result = await response.json()
  if (!result.success) {
    const codes = result['error-codes'] ?? []
    // A bad secret is our fault, not the visitor's.
    if (codes.some((code) => code.endsWith('-input-secret'))) throw Object.assign(new Error(), { code: codes.join() })
    return false
  }
  return result.hostname === hostname && result.action === 'contact'
}

function compose(fields) {
  const details = [
    ['Name', fields.name],
    ['Email', fields.email],
    ['Business', fields.business],
    ['Service', fields.service],
    ['Heard about me via', fields.source],
    ['Came from', fields.cameFrom],
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
  return {
    subject: `Project inquiry from ${fields.name}${fields.service ? `: ${fields.service}` : ''}`,
    text: [...details, '', fields.message].join('\n'),
  }
}
