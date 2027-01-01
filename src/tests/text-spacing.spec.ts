import type { Page } from '@playwright/test'
import { expect, test } from './support/fixtures'
import { overflow } from './support/measure'
import { PAGES } from './support/pages'

// The values of WCAG 1.4.12, which a visitor may force onto any page.
const SPACING = `
  * { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }
  p { margin-bottom: 2em !important; }
`

/** Text that a box with hidden overflow cuts off. */
function clippedText(page: Page) {
  return page.evaluate(() => {
    const clipped = new Set<string>()
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    const range = document.createRange()
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = node.textContent!.trim()
      const parent = node.parentElement!
      if (!text || !parent.checkVisibility({ visibilityProperty: true })) continue
      range.selectNodeContents(node)
      const rects = [...range.getClientRects()]
      for (let box: Element | null = parent; box && box !== document.body; box = box.parentElement) {
        const { overflowX, overflowY } = getComputedStyle(box)
        // Whatever can be scrolled to is not lost.
        if (/auto|scroll/.test(overflowX + overflowY)) break
        const bounds = box.getBoundingClientRect()
        // A box a pixel wide hides its text from sight on purpose, as for
        // screen readers.
        if (bounds.width <= 1) break
        const cut = (/hidden|clip/.test(overflowX) && rects.some((rect) => rect.left < bounds.left - 1 || rect.right > bounds.right + 1))
          || (/hidden|clip/.test(overflowY) && rects.some((rect) => rect.top < bounds.top - 1 || rect.bottom > bounds.bottom + 1))
        if (cut) clipped.add(`"${text.slice(0, 40)}" in .${[...box.classList].join('.')}`)
      }
    }
    return [...clipped]
  })
}

for (const path of PAGES) {
  test(`${path} keeps all its text with wider text spacing @chromium`, async ({ page, open }) => {
    await open(path)
    await page.addStyleTag({ content: SPACING })
    for (const [width, height] of [[390, 844], [1024, 800], [1100, 800], [1280, 800]] as const) {
      await page.setViewportSize({ width, height })
      // The header measures itself just after the window changes size.
      await expect.poll(() => overflow(page), `sideways scroll at ${width}px`).toBe(0)
      expect(await clippedText(page), `clipped text at ${width}px`).toEqual([])
    }
  })
}

test('the header wraps only while the spacing needs it @chromium', async ({ page, open }) => {
  await page.setViewportSize({ width: 1024, height: 800 })
  await open('/about')
  const height = () => page.locator('.site-navbar').evaluate((bar) => bar.getBoundingClientRect().height)
  const usual = await height()
  expect(usual).toBeLessThan(80)
  const style = await page.addStyleTag({ content: SPACING })
  await expect.poll(height).toBeGreaterThan(usual)
  await style.evaluate((element) => (element as HTMLStyleElement).remove())
  await expect.poll(height).toBe(usual)
})
