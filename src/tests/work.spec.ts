import { expect, test } from './support/fixtures'

for (const path of ['/', '/work']) {
  test(`every project title on ${path} links to its case study @chromium`, async ({ page, open }) => {
    await open(path)
    const projects = await page.locator('main article').all()
    expect(projects.length).toBeGreaterThan(1)
    for (const project of projects) {
      const title = project.getByRole('heading')
      const name = await title.innerText()
      const link = title.getByRole('link')
      await expect(link, `${name} is a link`).toHaveCount(1)
      await expect(link, name).toHaveAttribute('href', /^\/work\/[\w-]+$/)
      // The picture goes to the same page without a second keyboard stop.
      const picture = project.locator('a:has(img)')
      if (await picture.count()) {
        await expect(picture).toHaveAttribute('href', (await link.getAttribute('href'))!)
        await expect(picture).toHaveAttribute('tabindex', '-1')
      }
    }
  })
}
