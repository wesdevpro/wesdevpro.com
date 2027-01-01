import type { Page } from '@playwright/test'
import { expect, test } from './support/fixtures'
import { accessibilityProblems, overflow } from './support/measure'

const business = (page: Page) => page.getByRole('textbox', { name: 'Our business is' })
const need = (page: Page) => page.getByRole('textbox', { name: 'and we need help with' })
const next = (page: Page) => page.getByRole('button', { name: 'Continue', exact: true })
const message = (page: Page) => page.getByLabel('What do you need?')

test('the sentence starts the message, and only Send sends it', async ({ page, open, contact }) => {
  await open('/')
  await business(page).fill('an electrical contractor ')
  await need(page).fill('quotes in a spreadsheet.')
  await next(page).click()
  // Nothing the visitor typed is in the address.
  await expect(page).toHaveURL('/contact')
  await expect(message(page)).toHaveValue('Our business is an electrical contractor. We need help with: quotes in a spreadsheet.\n\n')
  await expect(page.getByRole('status').filter({ hasText: 'Your message was started' })).toContainText('an electrical contractor')
  expect(contact.requests).toHaveLength(0)

  await page.getByLabel('Name', { exact: true }).fill('Test Person')
  await page.getByLabel('Email', { exact: true }).fill('test@example.com')
  await page.getByRole('button', { name: /^Send/ }).click()
  await expect(page.getByRole('heading', { name: 'Your message was sent.' })).toBeVisible()
  expect(contact.requests).toHaveLength(1)
  expect(contact.requests[0]!.get('message')).toContain('an electrical contractor. We need help with: quotes')

  // A sent message doesn't come back.
  await page.getByRole('link', { name: 'Privacy Notice', exact: true }).click()
  await expect(page).toHaveURL('/privacy')
  await page.getByRole('contentinfo').getByRole('link', { name: 'Contact' }).first().click()
  await expect(message(page)).toHaveValue('')
})

for (const [words, expected] of [
  [['We are a roofing company.', 'I need help with my website!'], 'We are a roofing company. I need help with my website.'],
  [['IT consulting', 'our website is broken'], 'Our business is IT consulting. We need help with: our website is broken.'],
  [['a bakery', 'it takes forever to make quotes'], 'Our business is a bakery. We need help with: it takes forever to make quotes.'],
  [['?', 'invoices?'], 'We need help with: invoices.'],
] as const) {
  test(`"${words.join(' / ')}" makes a sentence that reads well`, async ({ page, open }) => {
    await open('/')
    await business(page).fill(words[0])
    await need(page).fill(words[1])
    await next(page).click()
    await expect(message(page)).toHaveValue(`${expected}\n\n`)
  })
}

const EXAMPLE_COUNT = 12
const shown = (page: Page) => page.locator('.home-hero__examples').allTextContents()

test.describe('the examples in the blanks', () => {
  test.beforeEach(({ page }) => page.clock.install())

  /** Runs the page's clock past the next change and the end of its motion. */
  const nextExample = async (page: Page) => {
    await page.clock.runFor(3_500)
    await expect.poll(async () => (await page.locator('.home-hero__examples > span').count())).toBe(2)
  }

  test('change in pairs, fit their blanks and move nothing', async ({ page, open }) => {
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 800 })
      await open('/')
      await expect.poll(() => shown(page)).toEqual(['a roofing company', 'scheduling jobs'])
      const heroHeight = () => page.locator('.home-hero').evaluate((hero) => hero.getBoundingClientRect().height)
      const height = await heroHeight()
      const seen = new Set<string>()
      for (let step = 0; step < EXAMPLE_COUNT; step++) {
        seen.add((await shown(page)).join(' / '))
        const cut = await page.locator('.home-hero__examples > span').evaluateAll((texts) =>
          texts.filter((text) => text.scrollWidth > text.clientWidth).map((text) => text.textContent))
        expect(cut, `cut off at ${width}px`).toEqual([])
        await nextExample(page)
      }
      expect(seen.size).toBe(EXAMPLE_COUNT)
      expect(await shown(page)).toEqual(['a roofing company', 'scheduling jobs'])
      expect(await heroHeight()).toBe(height)
    }
  })

  for (const [name, blank] of [['first', business], ['second', need]] as const) {
    test(`stop for good when the ${name} blank is selected`, async ({ page, open }) => {
      await open('/')
      await nextExample(page)
      await blank(page).click()
      await expect(page.locator('.home-hero__examples')).toHaveCount(0)
      await expect(business(page)).toHaveAttribute('placeholder', 'a coffee shop')
      await expect(need(page)).toHaveAttribute('placeholder', 'online orders')
      await expect(page.getByRole('button', { name: 'Pause Examples' })).toBeHidden()
      await page.locator('h1').click()
      await page.clock.runFor(10_000)
      await expect(business(page)).toHaveAttribute('placeholder', 'a coffee shop')
      // An example is never an answer.
      await expect(business(page)).toHaveValue('')
      await next(page).click()
      await expect(message(page)).toHaveValue('')
    })
  }

  test('pause and play with the button', async ({ page, open }) => {
    await open('/')
    await page.getByRole('button', { name: 'Pause Examples' }).click()
    await page.clock.runFor(10_000)
    await expect(business(page)).toHaveAttribute('placeholder', 'a roofing company')
    await expect(page.locator('.home-hero__examples')).toHaveCount(0)
    await page.getByRole('button', { name: 'Play Examples' }).click()
    await nextExample(page)
    expect(await shown(page)).toEqual(['a coffee shop', 'online orders'])
  })

  test('don\'t run over words the visitor already typed', async ({ page, open }) => {
    await open('/')
    await business(page).fill('a bakery')
    await page.locator('.home-hero').getByRole('link', { name: 'read about the services' }).click()
    await expect(page).toHaveURL('/services')
    await page.goBack()
    await expect(business(page)).toHaveValue('a bakery')
    await expect(page.locator('.home-hero__examples')).toHaveCount(0)
  })

  test('stay still with reduced motion', async ({ page, open }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await open('/')
    await page.clock.runFor(10_000)
    await expect(page.locator('.home-hero__examples')).toHaveCount(0)
    await expect(business(page)).toHaveAttribute('placeholder', 'a roofing company')
    await expect(page.getByRole('button', { name: 'Pause Examples' })).toBeHidden()
  })
})

test('the words follow the visitor however they leave', async ({ page, open }) => {
  await open('/')
  await business(page).fill('a bakery')
  await need(page).fill('orders by phone')
  await page.locator('.home-hero').getByRole('link', { name: 'Answer two questions' }).click()
  await expect(page).toHaveURL(/\/services#fit-guide/)
  await page.goBack()
  await expect(need(page)).toHaveValue('orders by phone')
  await page.locator('.site-navbar').getByRole('link', { name: 'Discuss Your Project' }).filter({ visible: true }).first().click()
  await expect(message(page)).toHaveValue(/^Our business is a bakery\. We need help with: orders by phone/)
  await page.goBack()
  await business(page).fill('a cafe')
  await page.goForward()
  await expect(message(page)).toHaveValue(/^Our business is a cafe/)
})

test.describe('an unsent message', () => {
  test.beforeEach(async ({ page, open }) => {
    await open('/')
    await business(page).fill('a bakery')
    await next(page).click()
    await page.getByLabel('Name', { exact: true }).fill('Test Person')
    await page.getByLabel('Email', { exact: true }).fill('test@example.com')
    await message(page).press('ControlOrMeta+End')
    await message(page).pressSequentially('We open in May.')
  })

  const unchanged = async (page: Page, opening: string) => {
    await expect(message(page)).toHaveValue(`${opening}\n\nWe open in May.`)
    await expect(page.getByLabel('Name', { exact: true })).toHaveValue('Test Person')
    await expect(page.getByLabel('Email', { exact: true })).toHaveValue('test@example.com')
  }

  test('survives reading the privacy notice', async ({ page }) => {
    await page.locator('form').getByRole('link', { name: 'privacy notice' }).click()
    await expect(page).toHaveURL('/privacy')
    await page.goBack()
    await unchanged(page, 'Our business is a bakery.')
  })

  test('keeps the rest when the first answer changes', async ({ page }) => {
    await page.goBack()
    await business(page).fill('a cafe')
    await next(page).click()
    await unchanged(page, 'Our business is a cafe.')
  })

  test('keeps one opening when the visitor reworded it', async ({ page }) => {
    await message(page).fill('We run a cake shop in town.')
    await page.goBack()
    await business(page).fill('a cafe')
    await next(page).click()
    await expect(message(page)).toHaveValue('We run a cake shop in town.')
  })

  test('is never written to storage or the address', async ({ page }) => {
    await page.goBack()
    await page.goForward()
    await unchanged(page, 'Our business is a bakery.')
    const kept = await page.evaluate(() => JSON.stringify([location.href, history.state, { ...localStorage }, { ...sessionStorage }, document.cookie]))
    expect(kept).not.toMatch(/bakery|Test Person|example\.com|May/)
  })

  test('stays empty once the visitor empties it', async ({ page }) => {
    await message(page).fill('')
    await page.locator('form').getByRole('link', { name: 'privacy notice' }).click()
    await expect(page).toHaveURL('/privacy')
    await page.goBack()
    await expect(page.getByLabel('Name', { exact: true })).toHaveValue('Test Person')
    await expect(message(page)).toHaveValue('')
  })

  test('takes the service from the latest link', async ({ page }) => {
    await page.getByLabel('Service (optional)').selectOption('not-sure')
    for (const slug of ['custom-software', 'web-development']) {
      await page.locator(`footer a[href="/services/${slug}"]`).first().click()
      await page.locator(`main a[href="/contact?service=${slug}"]`).first().click()
      await expect(page.getByLabel('Service (optional)')).toHaveValue(slug)
      await unchanged(page, 'Our business is a bakery.')
    }
  })
})

test("the guide's sentence survives another page and the header button", async ({ page, open }) => {
  await open('/services')
  const guide = page.getByRole('region', { name: 'Find the Right Service' })
  await guide.getByRole('link').first().click()
  await guide.getByRole('listitem').getByRole('button').first().click()
  const sentence = await guide.locator('q').innerText()
  await guide.getByRole('link', { name: 'Discuss Your Project' }).click()
  await expect(message(page)).toHaveValue(`${sentence}\n\n`)
  await page.getByRole('link', { name: 'Privacy Notice', exact: true }).click()
  await expect(page).toHaveURL('/privacy')
  await page.locator('.site-navbar').getByRole('link', { name: 'Discuss Your Project' }).filter({ visible: true }).first().click()
  await expect(message(page)).toHaveValue(`${sentence}\n\n`)
})

test("the guide's answer replaces the need typed on the homepage, and the other way round", async ({ page, open }) => {
  await open('/')
  await business(page).fill('a bakery')
  await need(page).fill('something')
  await page.locator('.home-hero').getByRole('link', { name: 'Answer two questions' }).click()
  const guide = page.getByRole('region', { name: 'Find the Right Service' })
  await guide.getByRole('link').first().click()
  await guide.getByRole('listitem').getByRole('button').first().click()
  const sentence = await guide.locator('q').innerText()
  await guide.getByRole('link', { name: 'Discuss Your Project' }).click()
  await expect(message(page)).toHaveValue(`Our business is a bakery.\n\n${sentence}\n\n`)

  await page.locator('.site-navbar').getByRole('link', { name: 'wesdevpro' }).first().click()
  await need(page).fill('a new website')
  await next(page).click()
  await expect(message(page)).toHaveValue(/^Our business is a bakery\. We need help with: a new website\.\s*$/)
})

for (const [status, result] of [[200, 'Your message was sent.'], [500, 'can\'t confirm']] as const) {
  test(`coming back during a slow send shows how it ended (${status})`, async ({ page, open, contact }) => {
    page.on('dialog', (dialog) => dialog.accept())
    await open('/contact')
    await page.getByLabel('Name', { exact: true }).fill('Test Person')
    await page.getByLabel('Email', { exact: true }).fill('test@example.com')
    await message(page).fill('We need a website.')
    contact.reply({ status, delay: 3000 })
    await page.getByRole('button', { name: /^Send/ }).click()
    await expect.poll(() => contact.requests.length).toBe(1)
    await page.locator('form').getByRole('link', { name: 'privacy notice' }).click()
    await expect(page).toHaveURL('/privacy')
    await page.goBack()
    await expect(page.getByRole('button', { name: 'Sending' })).toBeVisible()
    await expect(page.locator('.contact-panel')).toContainText(result)
    await expect(page.locator('.contact-panel')).not.toContainText('You changed the form')
    expect(contact.requests).toHaveLength(1)
  })
}

test('a send that fails after the visitor left says so on return', async ({ page, open, contact }) => {
  page.on('dialog', (dialog) => dialog.accept())
  await open('/contact')
  await page.getByLabel('Name', { exact: true }).fill('Test Person')
  await page.getByLabel('Email', { exact: true }).fill('test@example.com')
  await message(page).fill('We need a website.')
  contact.reply({ status: 500, delay: 1000 })
  await page.getByRole('button', { name: /^Send/ }).click()
  await expect.poll(() => contact.requests.length).toBe(1)
  const answered = page.waitForResponse('**/__contact')
  await page.locator('form').getByRole('link', { name: 'privacy notice' }).click()
  await expect(page).toHaveURL('/privacy')
  await answered
  await page.goBack()
  await expect(page.locator('.contact-panel')).toContainText('can\'t confirm')
  await expect(message(page)).toHaveValue('We need a website.')
})

test('an emptied message can be started again', async ({ page, open }) => {
  await open('/')
  for (const words of ['a bakery', 'a bakery']) {
    await business(page).fill(words)
    await next(page).click()
    await expect(message(page)).toHaveValue('Our business is a bakery.\n\n')
    await message(page).fill('')
    await page.goBack()
    await expect(business(page)).toHaveValue('')
  }
})

test('a long answer arrives whole', async ({ page, open }) => {
  await open('/')
  const long = 'typing orders '.repeat(60).trim()
  await need(page).fill(long)
  await next(page).click()
  await expect(message(page)).toHaveValue(`We need help with: ${long}.\n\n`)
})

for (const [width, height] of [[320, 568], [390, 664]] as const) {
  test(`the first screen shows the started message at ${width}px`, async ({ page, open }) => {
    await page.setViewportSize({ width, height })
    await open('/')
    await business(page).fill('a bakery')
    await next(page).click()
    await expect(page.getByRole('blockquote').filter({ hasText: 'a bakery' })).toBeInViewport({ ratio: 1 })
  })
}

for (const [filled, words, expected] of [
  ['neither blank', ['', '  '], ''],
  ['only the business', ['a bakery', ''], 'Our business is a bakery.\n\n'],
  ['only the need', ['', 'a new website'], 'We need help with: a new website.\n\n'],
] as const) {
  test(`${filled} still leads to a sensible form`, async ({ page, open }) => {
    await open('/')
    await business(page).fill(words[0])
    await need(page).fill(words[1])
    await next(page).click()
    await expect(page).toHaveURL('/contact')
    await expect(message(page)).toHaveValue(expected)
    await expect(page.getByText('Your message was started')).toHaveCount(expected ? 1 : 0)
  })
}

test('Enter moves to the second blank, then continues', async ({ page, open }) => {
  await open('/')
  await business(page).fill('a bakery')
  await business(page).press('Enter')
  await expect(need(page)).toBeFocused()
  await need(page).fill('orders by phone')
  await need(page).press('Enter')
  await expect(message(page)).toHaveValue(/a bakery\. We need help with: orders by phone/)
})

test('Back keeps the words', async ({ page, open }) => {
  await open('/')
  await business(page).fill('a bakery')
  await next(page).click()
  await expect(page).toHaveURL('/contact')
  await page.goBack()
  await expect(business(page)).toHaveValue('a bakery')
})

test('words typed before the page is ready are kept', async ({ page }) => {
  let release = () => {}
  const held = new Promise<void>((resolve) => { release = resolve })
  await page.route('**/_nuxt/*.js', async (route) => {
    await held
    await route.fallback()
  })
  await page.goto('/', { waitUntil: 'commit' })
  await business(page).fill('a bakery')
  await need(page).fill('orders by phone')
  await need(page).press('Enter')
  await expect(page).toHaveURL('/')
  release()
  await page.waitForFunction(() => (document.querySelector('#__nuxt') as unknown as { __vue_app__?: { $nuxt?: { isHydrating: boolean } } })?.__vue_app__?.$nuxt?.isHydrating === false)
  await expect(business(page)).toHaveValue('a bakery')
  await next(page).click()
  await expect(message(page)).toHaveValue(/a bakery\. We need help with: orders by phone/)
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })
  test('the page points to the email address', async ({ page }) => {
    await page.goto('/')
    await expect(next(page)).toBeDisabled()
    await page.locator('.home-hero noscript a').click()
    await expect(page).toHaveURL('/contact')
    // Text searches skip noscript.
    await expect(page.locator('.contact-panel noscript p')).toBeVisible()
  })
})

test('it fits every width and passes axe with long answers @chromium', async ({ page, open }) => {
  await open('/')
  await need(page).fill('copying every booking from the website into two calendars and an accounting program')
  for (const width of [320, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 844 })
    expect(await overflow(page), `${width}px`).toBe(0)
  }
  expect(await accessibilityProblems(page)).toEqual([])
})
