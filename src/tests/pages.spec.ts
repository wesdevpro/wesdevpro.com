import { expect, test } from './support/fixtures'
import { accessibilityProblems, overflow } from './support/measure'
import { PAGES } from './support/pages'
import { SCREENS } from './support/sizes'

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
      expect(await accessibilityProblems(page)).toEqual([])
    })
  }

  test(`${path} passes axe in the purple theme @chromium`, async ({ page, open }) => {
    await page.addInitScript(() => localStorage.setItem('nuxt-color-mode', 'night'))
    await open(path)
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'night')
    expect(await accessibilityProblems(page)).toEqual([])
  })

  test(`${path} never scrolls sideways @chromium`, async ({ page, open }) => {
    await open(path)
    for (const [width, height] of SCREENS) {
      await page.setViewportSize({ width, height })
      expect(await overflow(page), `at ${width}x${height}`).toBe(0)
    }
  })
}

test('the header is one row at every normal text size @chromium', async ({ page, open }) => {
  await open('/about')
  // Every screen size, plus widths where the desktop bar is tightest.
  for (const [width, height] of [...SCREENS, [1060, 844], [1100, 844], [1216, 844]] as const) {
    await page.setViewportSize({ width, height })
    expect((await page.locator('.site-navbar').boundingBox())!.height, `at ${width}x${height}`).toBeLessThan(80)
  }
})

test('AI assistants get a guide to every public page', async ({ page, request }) => {
  const guide = await (await request.get('/llms.txt')).text()
  expect(guide).toMatch(/^# wesdevpro\n\n> /)
  const sitemap = await (await request.get('/sitemap.xml')).text()
  for (const [, url] of sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)) expect(guide).toContain(`](${url!.replace(/\/$/, '')}`)
  expect(guide).not.toMatch(/TODO|undefined|bluebird|\): $/im)

  await page.goto('/')
  await expect(page.locator('link[href="/llms.txt"]')).toHaveCount(1)
})
