import type { Locator, Page } from '@playwright/test'
import { expect, test } from './support/fixtures'

// Windows contrast themes replace the site's colours. Backgrounds no longer
// set a button apart, so it needs a border, and a mark painted in the page
// colour disappears.
test.beforeEach(({ page }) => page.emulateMedia({ forcedColors: 'active' }))

const SIZES = [{ width: 1280, height: 800 }, { width: 390, height: 844 }]

/** Sides of a button with no border that shows against the page. */
function missingEdges(button: Locator) {
  return button.evaluate((element) => {
    const style = getComputedStyle(element)
    const page = getComputedStyle(document.body).backgroundColor
    return ['top', 'right', 'bottom', 'left'].filter((side) => {
      const color = style.getPropertyValue(`border-${side}-color`)
      return parseFloat(style.getPropertyValue(`border-${side}-width`)) === 0
        || style.getPropertyValue(`border-${side}-style`) === 'none'
        || color === page || color === 'rgba(0, 0, 0, 0)'
    })
  })
}

for (const path of ['/', '/contact', '/services/web-development']) {
  test(`${path} primary buttons keep a visible edge in forced colors @chromium`, async ({ page, open }) => {
    for (const size of SIZES) {
      await page.setViewportSize(size)
      await open(path)
      const buttons = await page.locator('.button.is-primary, .button.on-band').filter({ visible: true }).all()
      expect(buttons.length).toBeGreaterThan(0)
      for (const button of buttons) {
        expect.soft(await missingEdges(button), `${await button.innerText()} at ${size.width}px`).toEqual([])
      }
    }
  })
}

/** What sets a menu link apart without relying on its colour. */
function mark(link: Locator) {
  return link.evaluate((element) => {
    const style = getComputedStyle(element)
    const page = getComputedStyle(document.body).backgroundColor
    const shows = (color: string) => color !== page && color !== 'rgba(0, 0, 0, 0)'
    const pseudo = ['::before', '::after'].map((name) => {
      const part = getComputedStyle(element, name)
      // A bar scaled down to nothing, as on the other links, shows nothing.
      const drawn = part.content !== 'none' && part.display !== 'none' && !part.transform.startsWith('matrix(0,')
      return drawn && shows(part.backgroundColor)
    })
    const border = ['top', 'right', 'bottom', 'left'].map((side) =>
      parseFloat(style.getPropertyValue(`border-${side}-width`)) > 0 && shows(style.getPropertyValue(`border-${side}-color`)))
    const outline = style.outlineStyle !== 'none' && shows(style.outlineColor)
    return JSON.stringify([pseudo, border, outline, style.textDecorationLine, style.fontWeight])
  })
}

const menu = (page: Page) => page.getByRole('navigation', { name: 'main navigation' })

for (const size of SIZES) {
  test(`the current page stays marked in the menu in forced colors at ${size.width}px @chromium`, async ({ page, open }) => {
    await page.setViewportSize(size)
    await open('/about')
    if (size.width < 1024) await menu(page).getByRole('button', { name: 'Menu', exact: true }).press('Enter')
    const current = menu(page).getByRole('link', { name: 'About', exact: true })
    await expect(current).toBeVisible()
    // The underline grows in.
    await current.evaluate((element) => Promise.all(element.getAnimations({ subtree: true }).map((animation) => animation.finished)))
    expect(await mark(current)).not.toBe(await mark(menu(page).getByRole('link', { name: 'Work', exact: true })))
  })
}
