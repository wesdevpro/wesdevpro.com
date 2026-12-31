import type { Locator } from '@playwright/test'
import { expect, test } from './support/fixtures'
import { accessibilityProblems, overflow } from './support/measure'

const TARGET = 43.5 // 44px, less rounding.

/** Height that answers a tap, including an area drawn with ::after. */
async function tapHeight(locator: Locator) {
  return locator.evaluate((element) => {
    const { height } = element.getBoundingClientRect()
    const area = getComputedStyle(element, '::after')
    return Math.max(height, area.position === 'absolute' ? parseFloat(area.height) || 0 : 0)
  })
}

async function expectTall(locator: Locator) {
  await expect(locator.first()).toBeVisible()
  for (const target of await locator.filter({ visible: true }).all()) {
    expect(await tapHeight(target), await target.innerText()).toBeGreaterThanOrEqual(TARGET)
  }
}

test('the phone menu has 44px targets, even with a mouse', async ({ page, open }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await open('/')
  await page.getByRole('button', { name: 'Menu', exact: true }).click()
  const header = page.getByRole('navigation', { name: 'main navigation' })
  const targets = await header.locator('.navbar-start a, .navbar-burger, .site-search-trigger, .theme-switch__option').all()
  // Five links, the menu button, search and three theme options.
  expect(targets).toHaveLength(10)
  for (const target of targets) {
    const box = (await target.boundingBox())!
    expect(box.height).toBeGreaterThanOrEqual(TARGET)
    expect(box.width).toBeGreaterThanOrEqual(TARGET)
  }
})

test('the contact button in the header keeps one line', async ({ page, open }) => {
  await open('/about')
  const button = page.locator('.site-navbar__cta-item--touch .button')
  for (const width of [320, 360, 375, 380, 384, 390, 412, 768]) {
    await page.setViewportSize({ width, height: 844 })
    // An inline label has one box per line, and none while it's hidden.
    expect(await button.evaluate((element) =>
      [...element.children].reduce((lines, label) => lines + label.getClientRects().length, 0),
    ), `at ${width}px`).toBe(1)
  }
})

test.describe('with a finger', () => {
  test.beforeEach(({ isMobile }) => test.skip(!isMobile, 'Needs a coarse pointer'))

  test('forms, buttons and footer links have 44px targets', async ({ page, open }) => {
    await open('/contact')
    await expectTall(page.locator('.contact-panel :is(.taginput-container, select, .button, textarea, #contact-name)'))
    await expectTall(page.locator('.site-footer :is(li a, .site-footer__email, .site-footer__legal a)'))
    await open('/services')
    await page.locator('#fit-guide .fit-option').first().tap()
    await expectTall(page.locator('#fit-guide :is(.fit-option, .fit-guide__back)'))
    await open('/')
    await expectTall(page.locator('.calc :is(input, .button)'))
    await expectTall(page.locator('.home-about__link a, .home-principles__more a, .home-services__title a, .work-item__links a'))
  })

  test('nothing overlaps or overflows on a wide touch screen', async ({ page, open }) => {
    for (const width of [320, 390, 768, 1024, 1280]) {
      await page.setViewportSize({ width, height: 844 })
      for (const path of ['/', '/contact', '/work/buefy']) {
        await open(path)
        expect(await overflow(page), `${path} at ${width}px`).toBe(0)
      }
    }
  })
})

test('larger targets pass axe @chromium', async ({ browser, baseURL }) => {
  // This context has no network guard, so it only opens this server's pages.
  const context = await browser.newContext({ baseURL, hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })
  await context.route((url) => url.origin !== baseURL, (route) => route.abort())
  const page = await context.newPage()
  for (const path of ['/', '/contact', '/work']) {
    await page.goto(path)
    expect(await accessibilityProblems(page), path).toEqual([])
  }
  await context.close()
})

test('a mouse keeps the compact desktop layout', async ({ page, open, isMobile }) => {
  test.skip(isMobile, 'Needs a mouse')
  await page.setViewportSize({ width: 1440, height: 900 })
  await open('/')
  const footerLink = page.locator('.site-footer li a').first()
  expect((await footerLink.boundingBox())!.height).toBeLessThan(30)
  const header = page.getByRole('navigation', { name: 'main navigation' })
  expect((await header.boundingBox())!.height).toBeLessThan(90)
})
