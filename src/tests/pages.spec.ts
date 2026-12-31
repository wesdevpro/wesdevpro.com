import AxeBuilder from '@axe-core/playwright'
import { expect, test } from './support/fixtures'
import { overflow } from './support/measure'
import { PAGES } from './support/pages'

test('the sitemap lists every public page', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text()
  const paths = [...sitemap.matchAll(/<loc>https:\/\/wesdevpro\.com([^<]*)<\/loc>/g)].map(([, path]) => path || '/')
  expect(paths.sort()).toEqual([...PAGES].sort())
})

test('an unknown address gives a 404', async ({ page }) => {
  const response = await page.goto('/not-a-page')
  expect(response?.status()).toBe(404)
})

for (const path of PAGES) {
  test(`${path} loads without errors`, async ({ page, open }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    await open(path)
    await expect(page.locator('h1')).toBeVisible()
    expect(errors).toEqual([])
  })

  for (const colorScheme of ['light', 'dark'] as const) {
    test(`${path} passes axe in the ${colorScheme} theme @chromium`, async ({ page, open }) => {
      await page.emulateMedia({ colorScheme })
      await open(path)
      const { violations } = await new AxeBuilder({ page })
        .options({
          runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
          // Off by default in axe, even for WCAG 2.2.
          rules: { 'target-size': { enabled: true } },
        })
        .analyze()
      expect(violations.map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.target).join(', ')}`)).toEqual([])
    })
  }

  test(`${path} never scrolls sideways @chromium`, async ({ page, open }) => {
    await open(path)
    const sizes = [[320, 640], [390, 844], [768, 1024], [1024, 768], [1280, 800], [1440, 900], [1920, 1080], [844, 390]]
    for (const [width, height] of sizes as [number, number][]) {
      await page.setViewportSize({ width, height })
      expect(await overflow(page), `at ${width}px`).toBe(0)
    }
  })

  test(`${path} never scrolls sideways with 200% text @chromium`, async ({ page, open }) => {
    test.fail(true, 'The header is wider than the screen')
    await open(path)
    await page.addStyleTag({ content: 'html { font-size: 200% !important; }' })
    for (const width of [390, 1280]) {
      await page.setViewportSize({ width, height: 844 })
      expect(await overflow(page), `at ${width}px`).toBe(0)
    }
  })
}
