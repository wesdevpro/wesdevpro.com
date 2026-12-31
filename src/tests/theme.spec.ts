import { expect, test } from './support/fixtures'

for (const colorScheme of ['light', 'dark'] as const) {
  test(`the purple theme looks the same on a ${colorScheme} device, and stays after a reload`, async ({ page, open }) => {
    const color = (property: string) => page.locator('body').evaluate((body, name) => getComputedStyle(body).getPropertyValue(name).trim(), property)
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.emulateMedia({ colorScheme })
    await open('/')
    const purple = page.getByRole('radio', { name: 'Purple theme' })
    await purple.click()
    await expect(purple).toBeChecked()
    await page.reload()
    await expect(purple).toBeChecked()
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(23, 14, 32)')
    expect(await color('--bulma-scheme-main-l')).toBe('9%')
    expect(await color('--bulma-primary-l')).toBe('75%')
  })
}
