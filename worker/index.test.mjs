// node --test worker/
import assert from 'node:assert/strict'
import { afterEach, beforeEach, test } from 'node:test'
import worker from './index.mjs'

const SITE = 'https://wesdevpro.com'
const good = { name: 'Ana Ruiz', email: 'ana@example.com', message: 'Line one\nLine two', token: 'tok' }
let sent, verify, sendError
const realFetch = globalThis.fetch
const env = {
  TURNSTILE_SECRET: 's',
  EMAIL: { send: async (mail) => { if (sendError) throw sendError; sent.push(mail) } },
}

beforeEach(() => {
  sent = []
  sendError = null
  verify = { success: true, hostname: 'wesdevpro.com', action: 'contact' }
  globalThis.fetch = async () => Response.json(verify)
  console.error = () => {}
})
afterEach(() => { globalThis.fetch = realFetch })

const post = (fields, origin = SITE) =>
  worker.fetch(new Request('https://forms.wesdevpro.com/', {
    method: 'POST', headers: { Origin: origin }, body: new URLSearchParams(fields),
  }), env)

test('sends a valid message, with replies going to the visitor', async () => {
  const res = await post({ ...good, service: 'Web development' })
  assert.equal(res.status, 200)
  assert.equal(res.headers.get('access-control-allow-origin'), SITE)
  assert.equal(sent[0].to, 'wes@wesdevpro.com')
  assert.equal(sent[0].replyTo, 'ana@example.com')
  assert.equal(sent[0].subject, 'Project inquiry from Ana Ruiz: Web development')
  assert.match(sent[0].text, /Line one\nLine two$/)
})

test('accepts deploy previews and refuses every other site', async () => {
  verify.hostname = 'deploy-preview-58--wesdevpro.netlify.app'
  assert.equal((await post(good, 'https://deploy-preview-58--wesdevpro.netlify.app')).status, 200)
  for (const origin of ['', 'https://evil.example', 'https://wesdevpro.com.evil.example', 'http://wesdevpro.com']) {
    assert.equal((await post(good, origin)).status, 404, origin)
  }
  assert.equal(sent.length, 1)
})

test('refuses missing, malformed and oversized fields', async () => {
  for (const bad of [{ name: ' ' }, { message: '' }, { email: 'ana' }, { email: 'a@b.co, c@d.co' }, { message: 'x'.repeat(4001) }, { message: 'x'.repeat(70_000) }]) {
    const res = await post({ ...good, ...bad })
    assert.ok([400, 413].includes(res.status))
  }
  assert.equal(sent.length, 0)
})

test('a line break in a field cannot add a line to the email', async () => {
  await post({ ...good, name: 'Ana\r\nEmail: fake@example.com' })
  assert.equal(sent[0].subject, 'Project inquiry from Ana Email: fake@example.com')
  assert.equal(sent[0].text.match(/^Email: /gm).length, 1)
})

test('refuses a failed, borrowed or missing captcha', async () => {
  for (const change of [{ success: false, 'error-codes': ['timeout-or-duplicate'] }, { hostname: 'evil.example' }, { action: 'other' }]) {
    verify = { success: true, hostname: 'wesdevpro.com', action: 'contact', ...change }
    assert.equal((await post(good)).status, 403)
  }
  assert.equal((await post({ ...good, token: '' })).status, 403)
  assert.equal(sent.length, 0)
})

test('reports a failure instead of claiming success', async () => {
  sendError = Object.assign(new Error('no'), { code: 'E_DELIVERY_FAILED' })
  assert.equal((await post(good)).status, 502)
  verify = { success: false, 'error-codes': ['invalid-input-secret'] }
  assert.equal((await post(good)).status, 502)
})
