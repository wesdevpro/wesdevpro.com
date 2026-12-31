import type { Page } from '@playwright/test'
import { expect, test } from './support/fixtures'
import { accessibilityProblems } from './support/measure'

// What a page shows only after a tap, which the page-by-page scans never see.
const STATES: { name: string; path: string; reach: (page: Page) => Promise<void> }[] = [
  {
    name: 'the open phone menu',
    path: '/about',
    async reach(page) {
      await page.setViewportSize({ width: 390, height: 844 })
      const button = page.getByRole('button', { name: 'Menu', exact: true })
      await button.press('Enter')
      await expect(button).toHaveAttribute('aria-expanded', 'true')
    },
  },
  {
    name: 'the open search dialog',
    path: '/about',
    async reach(page) {
      await page.keyboard.press('/')
      const search = page.getByRole('dialog', { name: 'Search the Site' })
      await search.getByRole('combobox').fill('imagine')
      await expect(search.getByRole('option').first()).toBeVisible()
    },
  },
  {
    name: "the questionnaire's result",
    path: '/services',
    async reach(page) {
      const guide = page.getByRole('region', { name: 'Find the Right Service' })
      await guide.getByRole('link').first().click()
      await guide.getByRole('listitem').getByRole('button').first().click()
      await expect(guide.getByRole('link', { name: 'Discuss Your Project' })).toBeVisible()
    },
  },
]

for (const { name, path, reach } of STATES) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`${name} passes axe in the ${colorScheme} theme @chromium`, async ({ page, open }) => {
      // Colours are measured once nothing is fading in.
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
      await open(path)
      await reach(page)
      expect(await accessibilityProblems(page)).toEqual([])
    })
  }
}
