import { expect, test } from './support/fixtures'

// Linux rounds letter widths to whole pixels, which phones and most laptops don't.
// The option is Chromium's own: WebKit doesn't start with it.
test.use({
  launchOptions: async ({ browserName }, use) => {
    await use(browserName === 'chromium' ? { args: ['--font-render-hinting=none'] } : {})
  },
})

// Text first shows in a font the device has. The stand-ins in tokens.css match
// Inter's size, so the lines stay where they are when it arrives.
for (const [path, width] of [['/blog/buefy-migration', 1440], ['/about', 1440], ['/contact', 390], ['/', 390]] as const) {
  test(`${path} stays still at ${width}px when its fonts arrive late`, async ({ page, open, browserName }) => {
    test.skip(browserName !== 'chromium', 'Only Chromium reports layout shift')
    await page.setViewportSize({ width, height: 900 })
    await page.addInitScript(() => {
      const target = window as unknown as { __shift: number }
      target.__shift = 0
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as unknown as { value: number }[]) target.__shift += entry.value
      }).observe({ type: 'layout-shift', buffered: true })
    })
    let release = () => {}
    const held = new Promise<void>((resolve) => { release = resolve })
    await page.route('**/fonts/*.woff2', async (route) => {
      await held
      await route.fallback()
    })

    // The page's load event waits for the fonts, so don't wait for it here.
    const opened = open(path)
    await expect(page.locator('h1')).toBeVisible()
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
    expect(await page.evaluate(() => document.fonts.check('16px Inter'))).toBe(false)
    release()
    await opened
    await page.evaluate(async () => {
      await document.fonts.ready
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    })

    expect(await page.evaluate(() => document.fonts.check('16px Inter'))).toBe(true)
    expect(await page.evaluate(() => (window as unknown as { __shift: number }).__shift)).toBeLessThanOrEqual(0.015)
  })
}
