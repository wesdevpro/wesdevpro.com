import { expect, test } from './support/fixtures'
import { recordTransitions } from './support/measure'

const MOVEMENT = ['transform', 'width', 'height', 'top', 'left']

test('changing page starts no page transition', async ({ page, open }) => {
  await page.addInitScript(() => {
    if (!('startViewTransition' in document)) return
    document.startViewTransition = () => {
      throw new Error('A page transition started')
    }
  })
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await open('/about')
  await page.locator('main a[href="/services#process"]').click()
  await expect(page).toHaveURL('/services#process')
  expect(errors).toEqual([])
})

test('a primary button stays in place under the mouse', async ({ page, open, isMobile }) => {
  test.skip(isMobile, 'No mouse')
  await open('/contact')
  const button = page.getByRole('button', { name: 'Send Message' })
  await button.scrollIntoViewIfNeeded()
  const before = await button.boundingBox()
  await button.hover()
  await page.waitForTimeout(200) // Longer than any transition on the site.
  expect(await button.boundingBox()).toEqual(before)
})

test.describe('with reduced motion', () => {
  test.use({ viewport: { width: 390, height: 844 } })
  test.beforeEach(({ page }) => page.emulateMedia({ reducedMotion: 'reduce' }))

  test('the menu, tabs and page changes move nothing', async ({ page, open }) => {
    await open('/services/systems-integration')
    const seen = await recordTransitions(page)
    await page.getByRole('button', { name: 'Menu', exact: true }).press('Enter')
    await page.keyboard.press('Enter')
    await expect(page.locator('.navbar-menu')).toBeHidden()
    await page.getByRole('tab').nth(1).click()
    await expect(page.getByRole('tab').nth(1)).toHaveAttribute('aria-selected', 'true')
    await page.getByRole('contentinfo').getByRole('link', { name: 'About' }).click()
    await expect(page).toHaveURL('/about')
    await page.waitForTimeout(100)
    expect((await seen()).filter((name) => MOVEMENT.includes(name) || name.includes('-in'))).toEqual([])
  })

  test('Bulma\'s own timing is off', async ({ page, open }) => {
    await open('/')
    const duration = await page.locator('.navbar-burger span').first().evaluate((line) => getComputedStyle(line).transitionDuration)
    expect(duration.split(', ').every((part) => parseFloat(part) === 0)).toBe(true)
  })
})
