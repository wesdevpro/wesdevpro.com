import { expect, test } from './support/fixtures'
import { overflow } from './support/measure'
import { PAGES } from './support/pages'

// The browser's own text setting at 200%. Page styles can't imitate it,
// because media queries in em follow the setting and nothing else.
test.use({ launchOptions: { args: ['--blink-settings=defaultFontSize=32'] } })

test('the header fits the screen with 200% text @chromium', async ({ page, open }) => {
  await open('/about')
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).fontSize)).toBe('32px')
  for (const width of [320, 390, 768, 1024, 1100, 1216, 1280, 1440]) {
    await page.setViewportSize({ width, height: 844 })
    const controls = await page.locator('.site-navbar').evaluate((header) =>
      [...header.querySelectorAll('a, button')]
        .filter((control) => control.getClientRects().length)
        .map((control) => ({ right: control.getBoundingClientRect().right, spill: control.scrollWidth - control.clientWidth })))
    expect(Math.max(...controls.map(({ right }) => right)), `right edge at ${width}px`).toBeLessThanOrEqual(width)
    expect(Math.max(...controls.map(({ spill }) => spill)), `text past its button at ${width}px`).toBeLessThanOrEqual(1)
  }
})

test('pages fit tablets and desktops with 200% text @chromium', async ({ page, open }) => {
  for (const path of ['/', '/services', '/services/systems-integration', '/contact', '/work/buefy']) {
    await open(path)
    for (const width of [820, 1440]) {
      await page.setViewportSize({ width, height: 900 })
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `${path} at ${width}px`).toBeLessThanOrEqual(width)
      // The large logo leaves, because the text needs its room.
      await expect(page.locator('.home-hero__mark, .page-band__mark').filter({ visible: true })).toHaveCount(0)
    }
  }
})

for (const path of PAGES) {
  test(`${path} fits a phone with 200% text @chromium`, async ({ page, open }) => {
    await open(path)
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 844 })
      expect(await overflow(page), `${width}px`).toBe(0)
    }
  })
}
