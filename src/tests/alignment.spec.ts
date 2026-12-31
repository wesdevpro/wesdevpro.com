import { expect, test } from './support/fixtures'

// Colored bands reach the window edges, so they set their own side padding.
for (const width of [390, 820, 1280]) {
  test(`bands, sections and footer share a left edge at ${width}px @chromium`, async ({ page, open }) => {
    await page.setViewportSize({ width, height: 900 })
    for (const path of ['/', '/services', '/work/buefy']) {
      await open(path)
      const edges = await page.locator('main h1, main .bleed h2, main .section > .wrap, footer .site-brand').evaluateAll(
        elements => elements.map(element => Math.round(element.getBoundingClientRect().left)),
      )
      expect(edges.length).toBeGreaterThan(2)
      expect([...new Set(edges)], path).toHaveLength(1)
    }
  })
}
