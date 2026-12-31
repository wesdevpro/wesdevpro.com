import { test as base, expect } from '@playwright/test'
import { FakeContact } from './contact'
import { FakeTurnstile } from './turnstile'

interface Fixtures {
  contact: FakeContact
  turnstile: FakeTurnstile
  /** Requests that tried to leave this computer. Any entry fails the test. */
  blocked: string[]
  /** Opens a page and waits until it responds to input. */
  open: (path: string) => Promise<void>
}

const TURNSTILE = 'https://challenges.cloudflare.com/turnstile/'

export const test = base.extend<Fixtures>({
  // eslint-disable-next-line no-empty-pattern -- Playwright requires the pattern.
  contact: async ({}, use) => use(new FakeContact()),

  turnstile: async ({ page }, use) => use(new FakeTurnstile(page)),

  // Deny by default. Only this server, the fake Worker and the fake spam
  // check are reachable, so no test can deliver a message or record a visit.
  blocked: [async ({ context, baseURL, contact, turnstile }, use) => {
    const blocked: string[] = []
    await context.route(/^(?!data:|blob:)/, (route) => {
      const request = route.request()
      const url = request.url()
      if (url === `${baseURL}/__contact`) return contact.handle(route)
      if (url.startsWith(TURNSTILE)) return turnstile.handle(route)
      if (url.startsWith(`${baseURL}/`) && ['GET', 'HEAD'].includes(request.method())) return route.continue()
      blocked.push(`${request.method()} ${url}`)
      return route.abort('blockedbyclient')
    })
    await use(blocked)
    expect(blocked, 'requests that tried to leave this computer').toEqual([])
  }, { auto: true }],

  open: async ({ page }, use) => use(async (path) => {
    await page.goto(path)
    await page.waitForFunction(() => {
      const app = document.querySelector('#__nuxt') as unknown as { __vue_app__?: { $nuxt?: { isHydrating: boolean } } }
      return app?.__vue_app__?.$nuxt?.isHydrating === false
    })
  }),
})

export { expect }
