import type { Page } from '@playwright/test'
import { expect, test } from './support/fixtures'

const menuButton = (page: Page) => page.getByRole('button', { name: 'Menu', exact: true })
const search = (page: Page) => page.getByRole('dialog', { name: 'Search the Site' })
const menuLink = (page: Page, name: string) => page.getByRole('navigation', { name: 'main navigation' }).getByRole('link', { name, exact: true })

async function openMenu(page: Page) {
  await menuButton(page).press('Enter')
  await expect(menuButton(page)).toHaveAttribute('aria-expanded', 'true')
}

const expectClosed = (page: Page) => expect(menuButton(page)).toHaveAttribute('aria-expanded', 'false')

test.describe('phone menu', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test.beforeEach(({ open }) => open('/about'))

  test('Escape closes it and returns to the menu button', async ({ page }) => {
    await openMenu(page)
    await menuLink(page, 'Work').focus()
    await page.keyboard.press('Escape')
    await expectClosed(page)
    await expect(menuButton(page)).toBeFocused()
  })

  test('Escape outside it closes it without moving focus', async ({ page }) => {
    await openMenu(page)
    // The logo is in the bar, which stays visible.
    const logo = page.getByRole('navigation').getByRole('link', { name: /wesdevpro/i }).first()
    await logo.focus()
    await page.keyboard.press('Escape')
    await expectClosed(page)
    await expect(logo).toBeFocused()
  })

  test('Escape in search closes both and returns to the menu button', async ({ page }) => {
    await openMenu(page)
    await page.getByRole('button', { name: 'Search' }).press('Enter')
    await expect(search(page).getByRole('combobox')).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(search(page)).toBeHidden()
    await expectClosed(page)
    await expect(menuButton(page)).toBeFocused()
  })

  test('closing search with its button or backdrop leaves the menu open', async ({ page, hasTouch }) => {
    await openMenu(page)
    const trigger = page.getByRole('button', { name: 'Search' })
    await trigger.press('Enter')
    const close = search(page).getByRole('button', { name: 'Esc, close search' })
    await (hasTouch ? close.tap() : close.click())
    await expect(search(page)).toBeHidden()
    await expect(menuButton(page)).toHaveAttribute('aria-expanded', 'true')
    await expect(trigger).toBeFocused()

    await trigger.press('Enter')
    await (hasTouch ? page.touchscreen.tap(200, 820) : page.mouse.click(200, 820))
    await expect(search(page)).toBeHidden()
    await expect(menuButton(page)).toHaveAttribute('aria-expanded', 'true')
  })

  test('a menu link closes it and focuses the new page', async ({ page }) => {
    await openMenu(page)
    await menuLink(page, 'Services').press('Enter')
    await expect(page).toHaveURL('/services')
    await expectClosed(page)
    await expect(page.locator('#main-content')).toBeFocused()
  })

  test('the contact button closes it', async ({ page }) => {
    await openMenu(page)
    await menuLink(page, 'Discuss Your Project').press('Enter')
    await expect(page).toHaveURL('/contact')
    await expectClosed(page)
  })

  test('a search result closes it and focuses the new page', async ({ page }) => {
    await openMenu(page)
    await page.getByRole('button', { name: 'Search' }).press('Enter')
    await search(page).getByRole('combobox').fill('imagine')
    await expect(search(page).getByRole('option').first()).toBeVisible()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL('/work/imagine-land-works')
    await expectClosed(page)
    await expect(page.locator('#main-content')).toBeFocused()
  })

  test('the current page closes it and focuses the page', async ({ page }) => {
    await openMenu(page)
    await menuLink(page, 'About').press('Enter')
    await expectClosed(page)
    await expect(page.locator('#main-content')).toBeFocused()
  })

  test('focus is handled before a busy phone has settled', async ({ page, open }) => {
    await page.addInitScript(() => { window.requestIdleCallback = () => 0 })
    await open('/about')
    await openMenu(page)
    await menuLink(page, 'About').press('Enter')
    await expectClosed(page)
    await expect(page.locator('#main-content')).toBeFocused()
  })

  test('Back and Forward close it', async ({ page }) => {
    await openMenu(page)
    await menuLink(page, 'Work').press('Enter')
    await expect(page).toHaveURL('/work')
    await openMenu(page)
    await page.goBack()
    await expect(page).toHaveURL('/about')
    await expectClosed(page)
    await openMenu(page)
    await menuLink(page, 'Blog').focus()
    await page.goForward()
    await expect(page).toHaveURL('/work')
    await expectClosed(page)
    await expect(page.locator('#main-content')).toBeFocused()
  })

  test('a tap outside closes it', async ({ page, hasTouch }) => {
    await openMenu(page)
    await (hasTouch ? page.touchscreen.tap(200, 830) : page.mouse.click(200, 830))
    await expectClosed(page)
  })

  // WebKit skips links with Tab unless a setting is on.
  test('tabbing past the last item closes it', async ({ page, browserName }) => {
    test.skip(browserName === 'webkit', 'WebKit skips links with Tab')
    await openMenu(page)
    await page.getByRole('radio', { checked: true }).focus()
    await page.keyboard.press('Tab')
    await expectClosed(page)
    await expect(page.locator('main :focus')).toBeInViewport()
  })

  test('the last of several quick presses wins', async ({ page }) => {
    await menuButton(page).focus()
    for (let press = 0; press < 5; press++) await page.keyboard.press('Enter')
    await expect(menuButton(page)).toHaveAttribute('aria-expanded', 'true')
    await page.keyboard.press('Enter')
    await expectClosed(page)
    await expect(menuButton(page)).toBeFocused()
  })

  test('widening to the desktop layout closes it', async ({ page }) => {
    await openMenu(page)
    await menuLink(page, 'Work').focus()
    await page.setViewportSize({ width: 1280, height: 800 })
    // The desktop layout hides the button, so find it without its role. Going
    // back before the browser draws the wide page would skip the change.
    await expect(page.locator('.navbar-burger')).toHaveAttribute('aria-expanded', 'false')
    await expect(menuLink(page, 'Work')).toBeFocused()
    await page.setViewportSize({ width: 390, height: 844 })
    await expectClosed(page)
  })
})

test.describe('focus after a navigation', () => {
  test('a link to a section of another page goes to the section', async ({ page, open }) => {
    await open('/about')
    await page.locator('main a[href="/services#process"]').press('Enter')
    await expect(page).toHaveURL('/services#process')
    const section = page.getByRole('region', { name: 'How a Project Runs' })
    await expect(section).toBeFocused()
    await expect(section).toBeInViewport()
  })

  test('Back goes to the page, not to the section', async ({ page, open }) => {
    await open('/about')
    await page.locator('main a[href="/services#process"]').press('Enter')
    await expect(page.locator('#process')).toBeFocused()
    await page.goBack()
    await expect(page).toHaveURL('/about')
    await expect(page.locator('#main-content')).toBeFocused()
  })

  test('a link in the bar keeps its focus', async ({ page, open }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await open('/about')
    await menuLink(page, 'Work').press('Enter')
    await expect(page).toHaveURL('/work')
    await expect(menuLink(page, 'Work')).toBeFocused()
  })

  test('the first page load moves nothing', async ({ page, open }) => {
    await open('/services#process')
    await expect(page.locator('#process')).toBeInViewport()
    await expect(page.locator('#process')).not.toHaveAttribute('tabindex')
  })

  test('the skip link still goes to the content', async ({ page, open }) => {
    await open('/about')
    await page.getByRole('link', { name: 'Skip to content' }).press('Enter')
    await expect(page.locator('#main-content')).toBeFocused()
  })
})
