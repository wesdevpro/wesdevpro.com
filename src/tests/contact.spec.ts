import type { Page } from '@playwright/test'
import { expect, test } from './support/fixtures'
import { accessibilityProblems, documentTop, overflow, recordShift } from './support/measure'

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

const alert = (page: Page) => page.getByRole('alert').filter({ hasText: /\S/ })

for (const [status, reason] of [
  [400, 'wasn\'t sent'],
  [403, 'nothing was sent'],
  [429, 'wasn\'t sent'],
  // The email may have gone out before the Worker failed.
  [500, 'can\'t confirm'],
] as const) {
  test(`a ${status} reply keeps the text, and trying again works`, async ({ page, open, contact }) => {
    await open('/contact')
    await fillIn(page)
    contact.reply({ status })
    await sendButton(page).click()
    await expect(alert(page)).toContainText(reason)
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

  contact.reply({})
  await sendButton(page).click()
  await expect(confirmation(page)).toBeVisible()
  expect(contact.requests).toHaveLength(2)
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
  contact.reply({ delay: 2000 })
  await sendButton(page).dblclick()
  await page.getByLabel('Name', { exact: true }).focus()
  await page.keyboard.press('Enter')
  await page.keyboard.press('Enter')
  await expect(confirmation(page)).toBeVisible()
  expect(contact.requests).toHaveLength(1)
})

for (const height of [664, 844]) {
  test(`sending with Enter shows the confirmation on a ${height}px high phone`, async ({ page, open }) => {
    await page.setViewportSize({ width: 390, height })
    await open('/contact')
    await fillIn(page)
    await page.getByLabel('Name', { exact: true }).press('Enter')
    await expect(confirmation(page)).toBeFocused()
    await expect(confirmation(page)).toBeInViewport({ ratio: 1 })
  })
}

for (const edge of ['top', 'bottom'] as const) {
  test(`the confirmation is in view after scrolling to the ${edge} while sending`, async ({ page, open, contact }) => {
    await page.setViewportSize({ width: 390, height: 664 })
    await open('/contact')
    await fillIn(page)
    contact.reply({ delay: 700 })
    await sendButton(page).click()
    await page.evaluate((to) => window.scrollTo({ top: to === 'top' ? 0 : document.body.scrollHeight, behavior: 'instant' }), edge)
    await expect(confirmation(page)).toBeFocused()
    await expect(confirmation(page)).toBeInViewport({ ratio: 1 })
    const top = await confirmation(page).evaluate((heading) => heading.getBoundingClientRect().top)
    const header = (await page.locator('.site-navbar').boundingBox())!
    expect(top).toBeGreaterThanOrEqual(header.y + header.height)
  })
}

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

test('the service in a link wins over the one its question suggests', async ({ page, open }) => {
  await open('/contact?service=custom-software&need=no-website')
  await expect(page.getByLabel('Service (optional)')).toHaveValue('custom-software')
})

for (const slug of ['custom-software', 'systems-integration', 'web-development']) {
  test(`the ${slug} page leads to the form with its service chosen`, async ({ page, open }) => {
    await open(`/services/${slug}`)
    await page.getByRole('main').locator(`a[href^="/contact?service=${slug}"]`).last().click()
    await expect(page.getByLabel('Service (optional)')).toHaveValue(slug)
  })
}

for (const [width, label] of [[320, 'Contact'], [390, 'Discuss Your Project'], [1440, 'Discuss Your Project']] as const) {
  test(`the header button at ${width}px leads to the form and keeps typed text there`, async ({ page, open }) => {
    await page.setViewportSize({ width, height: 844 })
    await open('/about')
    const button = page.locator('.site-navbar').getByRole('link', { name: label })
    await button.click()
    await expect(page).toHaveURL('/contact')
    await fillIn(page)
    await button.click()
    await expect(page.getByLabel('What do you need?')).toHaveValue(MESSAGE)
  })
}

for (const query of ['', '?service=web-development', '?need=portal']) {
  test(`text typed before the scripts load is kept on /contact${query}`, async ({ page, contact }) => {
    let release = () => {}
    const held = new Promise<void>((resolve) => { release = resolve })
    await page.route('**/_nuxt/*.js', async (route) => {
      await held
      await route.fallback()
    })
    await page.goto(`/contact${query}`, { waitUntil: 'commit' })
    await fillIn(page)
    await page.getByLabel('Service (optional)').selectOption('not-sure')
    release()
    await expect(sendButton(page)).toBeEnabled()
    await expect(page.getByLabel('What do you need?')).toHaveValue(MESSAGE)
    await sendButton(page).click()
    await expect(confirmation(page)).toBeVisible()
    expect(Object.fromEntries(contact.requests[0]!)).toMatchObject({
      name: 'Test Person', email: 'test@example.com', message: MESSAGE, service: 'Not sure yet',
    })
  })
}

// Firefox puts the name and message back after a reload. Without the email
// address, the form can't send them again by accident.
test('a reload doesn\'t leave the form ready to send', async ({ page, open, contact }) => {
  await open('/contact')
  await fillIn(page)
  await page.reload()
  await expect(sendButton(page)).toBeEnabled()
  await expect(page.getByLabel('Email', { exact: true })).toHaveValue('')
  await sendButton(page).click()
  await expect(page.locator('.contact-field-error').first()).toBeVisible()
  expect(contact.requests).toHaveLength(0)
})

test('a campaign link is sent with the message', async ({ page, open, contact }) => {
  await open('/contact?utm_source=newsletter')
  await fillIn(page)
  await sendButton(page).click()
  await expect(confirmation(page)).toBeVisible()
  expect(contact.requests[0]!.get('cameFrom')).toBe('campaign newsletter')
})

test('the form stays still when sending fails, and the error is in view', async ({ page, open, contact }) => {
  await open('/contact')
  await fillIn(page)
  const top = await documentTop(sendButton(page))
  contact.reply({ status: 500 })
  await sendButton(page).click()
  await expect(alert(page)).toBeInViewport({ ratio: 0.99 })
  expect(Math.abs(await documentTop(sendButton(page)) - top)).toBeLessThanOrEqual(1)
})

test('the error and the confirmation pass axe @chromium', async ({ page, open, contact }) => {
  await open('/contact')
  await fillIn(page)
  contact.reply({ status: 500 })
  await sendButton(page).click()
  await expect(alert(page)).toBeVisible()
  expect(await accessibilityProblems(page)).toEqual([])
  contact.reply({})
  await sendButton(page).click()
  await expect(confirmation(page)).toBeVisible()
  expect(await accessibilityProblems(page)).toEqual([])
})

test('being offline sends nothing', async ({ page, open, contact, context }) => {
  await open('/contact')
  await fillIn(page)
  await expect.poll(() => page.locator('.contact-captcha > div').count()).toBe(1)
  await context.setOffline(true)
  await sendButton(page).click()
  await expect(alert(page)).toContainText('offline')
  expect(contact.requests).toHaveLength(0)

  await context.setOffline(false)
  await sendButton(page).click()
  await expect(confirmation(page)).toBeVisible()
  expect(contact.requests).toHaveLength(1)
})

test.describe('spam check', () => {
  // The page's clock, so a two-minute limit doesn't take two minutes.
  test.beforeEach(({ page }) => page.clock.install())

  test('a script that never arrives stops after 15 seconds, and is not loaded twice', async ({ page, open, contact, turnstile }) => {
    turnstile.mode = 'hanging'
    await open('/contact')
    await fillIn(page)
    await sendButton(page).click()
    await expect(sendButton(page)).toHaveText('Sending')
    await page.clock.runFor(14_000)
    await expect(alert(page)).toBeHidden()
    await page.clock.runFor(1_500)
    await expect(alert(page)).toContainText('nothing was sent')
    await expect(sendButton(page)).toHaveText('Send Message')

    await sendButton(page).click()
    await turnstile.release()
    await page.clock.runFor(100)
    await expect(confirmation(page)).toBeVisible()
    expect(turnstile.scriptLoads).toBe(1)
    expect(await turnstile.counts()).toMatchObject({ renders: 1 })
    expect(contact.requests).toHaveLength(1)
  })

  test('an empty script counts as a failure and is loaded again', async ({ page, open, contact, turnstile }) => {
    turnstile.mode = 'empty'
    await open('/contact')
    await fillIn(page)
    await sendButton(page).click()
    await expect(alert(page)).toContainText('nothing was sent')
    turnstile.mode = 'pass'
    await sendButton(page).click()
    await page.clock.runFor(100)
    await expect(confirmation(page)).toBeVisible()
    expect(contact.requests).toHaveLength(1)
    await expect(page.locator('script[src*="turnstile"]')).toHaveCount(1)
  })

  test('a check that never answers stops, and a late answer sends nothing', async ({ page, open, contact, turnstile }) => {
    turnstile.mode = 'wait'
    await open('/contact')
    await fillIn(page)
    await sendButton(page).click()
    await page.clock.runFor(15_500)
    await expect(alert(page)).toContainText('nothing was sent')
    await turnstile.fire('callback')
    await page.clock.runFor(1_000)
    expect(contact.requests).toHaveLength(0)

    await sendButton(page).click()
    await expect(confirmation(page)).toBeVisible()
    expect(contact.requests).toHaveLength(1)
  })

  test('a browser that can\'t run the check is told at once, and can try again', async ({ page, open, contact, turnstile }) => {
    turnstile.mode = 'wait'
    await open('/contact')
    await fillIn(page)
    await sendButton(page).click()
    await turnstile.fire('unsupported-callback')
    await expect(alert(page)).toContainText('nothing was sent')
    await turnstile.passFromNowOn()
    await turnstile.fire('callback')
    await sendButton(page).click()
    await expect(confirmation(page)).toBeVisible()
    expect(contact.requests).toHaveLength(1)
  })

  test('an error is left to Turnstile, which tries again', async ({ page, open, contact, turnstile }) => {
    turnstile.mode = 'wait'
    await open('/contact')
    await fillIn(page)
    await sendButton(page).click()
    await turnstile.fire('error-callback')
    await page.clock.runFor(8_000)
    await expect(alert(page)).toBeHidden()
    await turnstile.fire('callback')
    await expect(confirmation(page)).toBeVisible()
    expect(contact.requests).toHaveLength(1)
  })

  test('an expired token is not used', async ({ page, open, contact, turnstile }) => {
    turnstile.mode = 'wait'
    await open('/contact')
    await fillIn(page)
    await turnstile.fire('callback')
    await turnstile.fire('expired-callback')
    await sendButton(page).click()
    await expect(sendButton(page)).toHaveText('Sending')
    await turnstile.fire('callback')
    await expect(confirmation(page)).toBeVisible()
    expect(contact.requests[0]!.get('token')).toBe('test-token-2')
  })

  test('a challenge comes into view after sending with Enter', async ({ page, open, turnstile }) => {
    await page.setViewportSize({ width: 390, height: 664 })
    turnstile.mode = 'wait'
    await open('/contact')
    await fillIn(page)
    await page.getByLabel('Name', { exact: true }).press('Enter')
    await turnstile.fire('before-interactive-callback')
    await expect(page.getByText('Complete this check')).toBeInViewport({ ratio: 1 })
  })

  test('a visitor working on a challenge gets two minutes', async ({ page, open, contact, turnstile }) => {
    turnstile.mode = 'wait'
    await open('/contact')
    await fillIn(page)
    await sendButton(page).click()
    await turnstile.fire('before-interactive-callback')
    await expect(page.getByText('Complete this check')).toBeVisible()
    await page.clock.runFor(90_000)
    await expect(alert(page)).toBeHidden()
    await turnstile.fire('after-interactive-callback')
    await turnstile.fire('callback')
    await expect(confirmation(page)).toBeVisible()
    expect(contact.requests).toHaveLength(1)
  })

  test('an unsolved challenge ends, even one that keeps restarting', async ({ page, open, contact, turnstile }) => {
    turnstile.mode = 'wait'
    await open('/contact')
    await fillIn(page)
    await sendButton(page).click()
    await turnstile.fire('before-interactive-callback')
    await turnstile.fire('timeout-callback')
    await expect(alert(page)).toContainText('nothing was sent')

    await sendButton(page).click()
    for (let round = 0; round < 13; round++) {
      await turnstile.fire('before-interactive-callback')
      await page.clock.runFor(5_000)
      await turnstile.fire('after-interactive-callback')
      await page.clock.runFor(5_000)
    }
    await expect(alert(page)).toContainText('nothing was sent')
    expect(contact.requests).toHaveLength(0)
  })

  test('leaving the page while it runs sends nothing', async ({ page, open, contact, turnstile }) => {
    page.on('dialog', (dialog) => dialog.accept())
    turnstile.mode = 'wait'
    await open('/contact')
    await fillIn(page)
    await sendButton(page).click()
    await page.locator('form').getByRole('link', { name: 'privacy notice' }).click()
    await expect(page).toHaveURL('/privacy')
    expect(await turnstile.counts()).toMatchObject({ removes: 1 })
    // Cloudflare answers a moment too late.
    await turnstile.fire('callback')
    await page.clock.runFor(130_000)
    expect(contact.requests).toHaveLength(0)
  })
})

test.describe('a spam check the visitor has to complete', () => {
  test.beforeEach(async ({ page, open, turnstile }) => {
    await page.clock.install()
    turnstile.mode = 'wait'
    await open('/contact')
    await fillIn(page)
  })

  const instruction = (page: Page) => page.getByText('Complete this check')

  test('says what to do instead of "Sending", then sends by itself', async ({ page, contact, turnstile }) => {
    await sendButton(page).click()
    await expect(sendButton(page)).toHaveText('Sending')
    await turnstile.fire('before-interactive-callback')
    await expect(instruction(page)).toBeFocused()
    await expect(instruction(page)).toContainText('it sends by itself')
    await expect(sendButton(page)).toHaveText('Send Message')
    await expect(sendButton(page)).not.toHaveAttribute('aria-disabled')
    await expect(page.locator('.contact-panel form')).toHaveAttribute('aria-busy', 'false')

    // Pressing Send again leads back to the check.
    await sendButton(page).click()
    await expect(instruction(page)).toBeFocused()
    expect(contact.requests).toHaveLength(0)

    await turnstile.fire('after-interactive-callback')
    await turnstile.fire('callback')
    await expect(confirmation(page)).toBeFocused()
    expect(contact.requests).toHaveLength(1)
  })

  test('is explained before Send too, without moving focus or the button', async ({ page, turnstile }) => {
    const before = await documentTop(sendButton(page))
    await turnstile.fire('before-interactive-callback')
    await expect(instruction(page)).toContainText('before you send')
    await expect(page.getByLabel('What do you need?')).toBeFocused()
    expect(await documentTop(sendButton(page))).toBe(before)
  })

  test('sends the text as it is when the check is completed', async ({ page, contact, turnstile }) => {
    await sendButton(page).click()
    await turnstile.fire('before-interactive-callback')
    await page.getByLabel('What do you need?').fill('A different message')
    await turnstile.fire('callback')
    await turnstile.fire('after-interactive-callback')
    await expect(confirmation(page)).toBeVisible()
    expect(contact.requests.map((sent) => sent.get('message'))).toEqual(['A different message'])
  })

  test('sends nothing if a field was emptied meanwhile', async ({ page, contact, turnstile }) => {
    await sendButton(page).click()
    await turnstile.fire('before-interactive-callback')
    await page.getByLabel('Name', { exact: true }).fill('')
    await turnstile.fire('callback')
    await turnstile.fire('after-interactive-callback')
    await expect(page.getByText('Enter your name.')).toBeVisible()
    await expect(page.getByLabel('Name', { exact: true })).toBeFocused()
    expect(contact.requests).toHaveLength(0)

    await page.getByLabel('Name', { exact: true }).fill('Test Person')
    await sendButton(page).click()
    await expect(confirmation(page)).toBeVisible()
    expect(contact.requests).toHaveLength(1)
  })

  test('leaving while it waits asks nothing and sends nothing', async ({ page, contact, turnstile }) => {
    const asked: string[] = []
    page.on('dialog', (dialog) => {
      asked.push(dialog.message())
      return dialog.accept()
    })
    await sendButton(page).click()
    await turnstile.fire('before-interactive-callback')
    await expect(instruction(page)).toBeVisible()
    await page.locator('form').getByRole('link', { name: 'privacy notice' }).click()
    await expect(page).toHaveURL('/privacy')
    expect(asked).toEqual([])
    expect(contact.requests).toHaveLength(0)
  })

  test('an error in the middle of it is reported within 15 seconds', async ({ page, contact, turnstile }) => {
    await sendButton(page).click()
    await turnstile.fire('before-interactive-callback')
    await expect(instruction(page)).toBeVisible()
    await turnstile.fire('error-callback', '300030')
    await expect(instruction(page)).toBeHidden()
    await page.clock.runFor(15_500)
    await expect(alert(page)).toContainText('The spam check failed, so nothing was sent.')
    await expect(alert(page)).toContainText('Problem code: check-300030')
    expect(contact.requests).toHaveLength(0)
  })

  test('an error that trying again can\'t fix is reported at once', async ({ page, turnstile }) => {
    await sendButton(page).click()
    await turnstile.fire('error-callback', '110200')
    await expect(alert(page)).toContainText('Problem code: check-110200')
    // And when it happened before Send.
    await turnstile.fire('error-callback', '110200')
    await sendButton(page).click()
    await expect(alert(page)).toContainText('Problem code: check-110200')
  })

  test('is not covered by a phone\'s keyboard', async ({ page, turnstile }) => {
    await page.setViewportSize({ width: 390, height: 664 })
    await page.evaluate(() => Object.defineProperty(window, 'visualViewport', { value: { offsetTop: 0, height: 320 } }))
    await page.getByLabel('Name', { exact: true }).press('Enter')
    await turnstile.fire('before-interactive-callback')
    await expect(instruction(page)).toBeFocused()
    await expect.poll(() => page.locator('.fake-turnstile').evaluate((box) => box.getBoundingClientRect().bottom)).toBeLessThanOrEqual(320)
  })

  test('has no accessibility problems, and neither does its failure @chromium', async ({ page, turnstile }) => {
    await sendButton(page).click()
    await turnstile.fire('before-interactive-callback')
    await expect(instruction(page)).toBeVisible()
    expect(await accessibilityProblems(page)).toEqual([])
    await turnstile.fire('timeout-callback')
    await expect(alert(page)).toContainText('wasn\'t completed in time')
    expect(await accessibilityProblems(page)).toEqual([])
  })
})

test('the spam check fits a narrow phone', async ({ page, open, turnstile }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  turnstile.mode = 'wait'
  await open('/contact')
  await fillIn(page)
  await turnstile.fire('before-interactive-callback')
  expect(await turnstile.sizes()).toEqual(['compact'])
  const right = (selector: string) => page.locator(selector).evaluate((element) => element.getBoundingClientRect().right)
  expect(await right('.fake-turnstile')).toBeLessThanOrEqual(await right('.contact-panel'))
  expect(await overflow(page)).toBe(0)
})

test('a failed send offers an email with the message and the problem code', async ({ page, open, contact, turnstile }) => {
  turnstile.mode = 'blocked'
  await open('/contact')
  await fillIn(page)
  await sendButton(page).click()
  await expect(alert(page)).toContainText('Problem code: check-load')
  const email = page.getByRole('link', { name: 'Email It Instead' })
  const href = decodeURIComponent((await email.getAttribute('href'))!)
  expect(href).toContain(MESSAGE)
  expect(href).toContain('Form problem: check-load')

  // It may have arrived, so the button doesn't ask for it a second time.
  await turnstile.passFromNowOn()
  contact.reply({ status: 500 })
  await sendButton(page).click()
  await expect(alert(page)).toContainText('Problem code: send-unknown')
  await expect(page.getByRole('link', { name: 'Email Me to Check' })).toBeVisible()
  await expect(email).toBeHidden()
})

test.describe('leaving while a message is sending', () => {
  for (const [name, leave] of [
    ['a link', (page: Page) => page.locator('form').getByRole('link', { name: 'privacy notice' }).click()],
    ['Back', (page: Page) => page.evaluate(() => window.history.back())],
  ] as const) {
    test(`${name} asks first, and staying shows the result`, async ({ page, open, contact }) => {
      const asked: string[] = []
      page.on('dialog', (dialog) => {
        asked.push(dialog.message())
        return dialog.dismiss()
      })
      await open('/about')
      await page.getByRole('contentinfo').getByRole('link', { name: 'Contact', exact: true }).click()
      await expect(page).toHaveURL('/contact')
      await fillIn(page)
      contact.reply({ delay: 1500 })
      await sendButton(page).click()
      await expect.poll(() => contact.requests.length).toBe(1)
      await leave(page)
      await expect(confirmation(page)).toBeFocused()
      await expect(page).toHaveURL('/contact')
      expect(asked).toEqual([expect.stringContaining('still sending')])

      // Nothing to lose any more.
      await page.getByRole('link', { name: 'Privacy Notice', exact: true }).click()
      await expect(page).toHaveURL('/privacy')
      expect(asked).toHaveLength(1)
      expect(contact.requests).toHaveLength(1)
    })
  }

  test('closing the tab asks first, and only then', async ({ page, open, contact }) => {
    const asks = () => page.evaluate(() => !window.dispatchEvent(new Event('beforeunload', { cancelable: true })))
    await open('/contact')
    await fillIn(page)
    expect(await asks()).toBe(false)
    contact.reply({ status: 500, delay: 1000 })
    await sendButton(page).click()
    expect(await asks()).toBe(true)
    await expect(alert(page)).toBeVisible()
    expect(await asks()).toBe(false)
  })
})

test.describe('what was sent', () => {
  test('changes made while sending are not sent, and are not lost', async ({ page, open, contact, turnstile }) => {
    turnstile.mode = 'wait'
    await open('/contact')
    await fillIn(page)
    await sendButton(page).click()
    await page.getByLabel('Email', { exact: true }).fill('later@example.com')
    await page.getByLabel('What do you need?').fill('A different message')
    await turnstile.fire('callback')
    await expect(confirmation(page)).toBeVisible()
    expect(contact.requests[0]!.get('email')).toBe('test@example.com')
    expect(contact.requests[0]!.get('message')).toBe(MESSAGE)
    const panel = page.locator('.contact-panel')
    await expect(panel).toContainText('reply to test@example.com')
    await expect(panel).toContainText(MESSAGE)
    await expect(panel).toContainText('I didn\'t get those changes')
    await expect(confirmation(page)).toHaveAccessibleDescription(/I didn't get those changes/)
    await expect(page.getByRole('link', { name: 'Email me the new version' })).toHaveAttribute('href', /A%20different%20message/)
  })

  test('the record is plain text, with every address and detail', async ({ page, open, contact }) => {
    await open('/contact?service=custom-software')
    await fillIn(page)
    await page.getByLabel('Email', { exact: true }).fill('one@example.com, two@example.com, three@example.com')
    await page.getByLabel('What do you need?').fill(`<img src=x onerror="alert(1)">\n${'Long line of text. '.repeat(200)}`)
    await page.getByText('Add more details').click()
    await page.getByLabel('Business name').fill('A'.repeat(160))
    await page.getByLabel('How did you hear about me?').selectOption('referral')
    await sendButton(page).click()
    await expect(confirmation(page)).toBeFocused()
    await expect(confirmation(page)).toBeInViewport()
    const record = page.locator('.contact-panel dl')
    // Longer than the form was, so it scrolls in its own box.
    const box = page.getByRole('group', { name: 'What You Sent' })
    await box.focus()
    await page.keyboard.press('End')
    await expect.poll(() => box.evaluate((element) => element.scrollTop)).toBeGreaterThan(0)
    await expect(record).toContainText('<img src=x')
    await expect(record.locator('img')).toHaveCount(0)
    await expect(record).toContainText('one@example.com, two@example.com, three@example.com')
    await expect(record).toContainText('Someone recommended you')
    await expect(page.getByText('I didn\'t get those changes')).toBeHidden()
    await page.setViewportSize({ width: 320, height: 640 })
    expect(await overflow(page)).toBe(0)
    // Nothing about the visitor outlives the page.
    expect(page.url()).not.toContain('example.com')
    expect(await page.evaluate(() => JSON.stringify([{ ...localStorage }, { ...sessionStorage }]))).not.toContain('example.com')
    expect(contact.requests).toHaveLength(1)
  })

  for (const [width, message, length] of [
    [390, MESSAGE, 'short'],
    [390, 'Long line of text. '.repeat(64), '1,200 character'],
    [390, 'Long line of text. '.repeat(210), '4,000 character'],
    [1440, MESSAGE, 'short'],
    [1440, 'Long line of text. '.repeat(210), '4,000 character'],
  ] as const) {
    test(`a slow success hardly moves the page at ${width}px with a ${length} message @chromium`, async ({ page, open, contact }) => {
      await page.setViewportSize({ width, height: 844 })
      await open('/contact')
      await fillIn(page)
      await page.getByLabel('What do you need?').fill(message)
      await sendButton(page).scrollIntoViewIfNeeded()
      contact.reply({ delay: 900 })
      const shift = await recordShift(page)
      await sendButton(page).click()
      await expect(confirmation(page)).toBeFocused()
      await expect(confirmation(page)).toBeInViewport()
      await page.waitForTimeout(200)
      expect(await shift()).toBeLessThanOrEqual(0.02)
    })
  }
})
