import type { Page } from '@playwright/test'
import { expect, test } from './support/fixtures'

const MESSAGE = 'Test inquiry. Our bookings are copied by hand every week.'

async function fillIn(page: Page) {
  await page.getByLabel('Name', { exact: true }).fill('Test Person')
  await page.getByLabel('Email', { exact: true }).fill('test@example.com')
  await page.getByLabel('What do you need?').fill(MESSAGE)
}

const sendButton = (page: Page) => page.getByRole('button', { name: /^Send/ })
const confirmation = (page: Page) => page.getByRole('heading', { name: 'Your message was sent.' })

test('a message is sent once, with what was typed', async ({ page, open, contact, turnstile }) => {
  await open('/contact?service=web-development')
  await fillIn(page)
  await sendButton(page).click()
  await expect(confirmation(page)).toBeFocused()
  expect(contact.requests).toHaveLength(1)
  expect(Object.fromEntries(contact.requests[0]!)).toMatchObject({
    name: 'Test Person',
    email: 'test@example.com',
    message: MESSAGE,
    service: 'Web development',
    token: 'test-token-1',
  })
  expect(turnstile.scriptLoads).toBe(1)
})

test('the spam check loads only when the form is used', async ({ page, open, turnstile }) => {
  await open('/contact')
  expect(turnstile.scriptLoads).toBe(0)
  await page.getByLabel('Name', { exact: true }).focus()
  await expect.poll(() => turnstile.scriptLoads).toBe(1)
})

for (const status of [400, 403, 429, 500]) {
  test(`a ${status} reply keeps the text, and trying again works`, async ({ page, open, contact }) => {
    await open('/contact')
    await fillIn(page)
    contact.reply({ status })
    await sendButton(page).click()
    await expect(page.getByRole('alert').filter({ hasText: /\S/ })).toBeVisible()
    await expect(page.getByLabel('What do you need?')).toHaveValue(MESSAGE)

    contact.reply({})
    await sendButton(page).click()
    await expect(confirmation(page)).toBeVisible()
    // A token works once.
    expect(contact.requests.map((sent) => sent.get('token'))).toEqual(['test-token-1', 'test-token-2'])
  })
}

test('a broken connection keeps the text', async ({ page, open, contact }) => {
  await open('/contact')
  await fillIn(page)
  contact.reply({ instead: 'drop' })
  await sendButton(page).click()
  await expect(page.getByRole('alert').filter({ hasText: 'can\'t confirm' })).toBeVisible()
  await expect(page.getByLabel('What do you need?')).toHaveValue(MESSAGE)
  expect(contact.requests).toHaveLength(1)
})

test('a reply that never comes stops after 20 seconds', async ({ page, open, contact }) => {
  // AbortSignal.timeout runs outside the page's clock, so shorten it here.
  await page.addInitScript(() => {
    const original = AbortSignal.timeout.bind(AbortSignal)
    AbortSignal.timeout = (ms) => original(ms / 20)
  })
  await open('/contact')
  await fillIn(page)
  contact.reply({ instead: 'never' })
  await sendButton(page).click()
  await expect(page.getByRole('alert').filter({ hasText: 'can\'t confirm' })).toBeVisible()
  await expect(page.getByLabel('What do you need?')).toHaveValue(MESSAGE)
  expect(contact.requests).toHaveLength(1)
})

test('a blocked spam check sends nothing, and trying again works', async ({ page, open, contact, turnstile }) => {
  turnstile.mode = 'blocked'
  await open('/contact')
  await fillIn(page)
  await sendButton(page).click()
  await expect(page.getByRole('alert').filter({ hasText: 'spam check' })).toBeVisible()
  expect(contact.requests).toHaveLength(0)

  await turnstile.passFromNowOn()
  await sendButton(page).click()
  await expect(confirmation(page)).toBeVisible()
})

test('a double click and repeated Enter send one message', async ({ page, open, contact }) => {
  await open('/contact')
  await fillIn(page)
  contact.reply({ delay: 600 })
  await sendButton(page).dblclick()
  await page.getByLabel('Name', { exact: true }).focus()
  await page.keyboard.press('Enter')
  await page.keyboard.press('Enter')
  await expect(confirmation(page)).toBeVisible()
  expect(contact.requests).toHaveLength(1)
})

test('an incomplete form sends nothing and goes to the first problem', async ({ page, open, contact }) => {
  await open('/contact')
  await sendButton(page).click()
  await expect(page.getByLabel('Name', { exact: true })).toBeFocused()
  await expect(page.getByLabel('Name', { exact: true })).toHaveAttribute('aria-invalid', 'true')

  await page.getByLabel('Name', { exact: true }).fill('Test Person')
  await page.getByLabel('Email', { exact: true }).fill('not an address')
  await sendButton(page).click()
  await expect(page.getByLabel('Email', { exact: true })).toBeFocused()
  expect(contact.requests).toHaveLength(0)
})

test('links choose the service and start the message', async ({ page, open }) => {
  await open('/contact?need=no-website')
  await expect(page.getByLabel('Service (optional)')).toHaveValue('web-development')
  await expect(page.getByLabel('What do you need?')).not.toHaveValue('')

  // An address someone edited by hand changes nothing.
  await open('/contact?service=nonsense&need=nonsense')
  await expect(page.getByLabel('Service (optional)')).toHaveValue('')
  await expect(page.getByLabel('What do you need?')).toHaveValue('')
})

test('a campaign link is sent with the message', async ({ page, open, contact }) => {
  await open('/contact?utm_source=newsletter')
  await fillIn(page)
  await sendButton(page).click()
  await expect(confirmation(page)).toBeVisible()
  expect(contact.requests[0]!.get('cameFrom')).toBe('campaign newsletter')
})
