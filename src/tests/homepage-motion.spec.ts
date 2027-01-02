import type { Page } from '@playwright/test'
import { expect, test } from './support/fixtures'

const logo = (page: Page) => page.locator('.home-hero__mark')

/** The timed animations running on the logo, without the scroll-driven one. */
const moving = (page: Page) => logo(page).evaluate((mark) =>
  mark.getAnimations({ subtree: true })
    .filter((animation) => animation.timeline === document.timeline && animation.playState === 'running')
    .length)

test.describe('the homepage logo', () => {
  test('moves as it comes on screen, then rests', async ({ page, open }) => {
    await page.setViewportSize({ width: 390, height: 500 })
    await open('/')
    expect(await moving(page)).toBe(0)
    await logo(page).scrollIntoViewIfNeeded()
    await expect.poll(() => moving(page)).toBeGreaterThan(0)
    await expect.poll(() => moving(page)).toBe(0)
  })

  test('turns once each time a mouse reaches it, on desktop only', async ({ page, open, isMobile }) => {
    test.skip(isMobile, 'Needs a mouse')
    await page.setViewportSize({ width: 1280, height: 800 })
    await open('/')
    await expect(logo(page)).toHaveClass(/is-landed/)
    for (let visit = 0; visit < 2; visit++) {
      await page.mouse.move(10, 790)
      await page.mouse.move(1150, 400)
      await expect.poll(() => moving(page)).toBe(1)
      await expect.poll(() => moving(page)).toBe(0)
    }
  })

  test('stays still with reduced motion', async ({ page, open, isMobile }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await open('/')
    await logo(page).scrollIntoViewIfNeeded()
    if (!isMobile) await logo(page).dispatchEvent('pointerenter')
    expect(await logo(page).evaluate((mark) => mark.getAnimations({ subtree: true }).length)).toBe(0)
  })
})

test('the street follows the examples, and its button stops both', async ({ page, open }) => {
  await page.clock.install()
  await open('/')
  const openShop = () => page.locator('.street .shop').evaluateAll((shops) => shops.findIndex((shop) => shop.classList.contains('is-open')))
  expect(await openShop()).toBe(0)
  await page.clock.runFor(3_500)
  await expect.poll(openShop).toBe(1)
  await page.getByRole('button', { name: 'Pause Street' }).click()
  await page.clock.runFor(10_000)
  expect(await openShop()).toBe(1)
  await expect(page.getByRole('button', { name: 'Play Examples' })).toBeVisible()
  await page.getByRole('button', { name: 'Play Street' }).click()
  await page.clock.runFor(3_500)
  await expect.poll(openShop).toBe(2)
})
