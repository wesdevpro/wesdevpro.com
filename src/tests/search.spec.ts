import { expect, test } from './support/fixtures'

test('the keyboard opens search, finds a page and goes there', async ({ page, open }) => {
  await open('/about')
  await page.keyboard.press('/')
  const search = page.getByRole('dialog', { name: 'Search the Site' })
  const input = search.getByRole('combobox')
  await expect(input).toBeFocused()
  await input.fill('imagine')
  await expect(search.getByRole('option').first()).toBeVisible()
  await page.keyboard.press('Enter')
  await expect(search).toBeHidden()
  await expect(page).toHaveURL('/work/imagine-land-works')
})

test('Ctrl+K opens search and Escape closes it', async ({ page, open }) => {
  await open('/')
  await page.keyboard.press('Control+k')
  const search = page.getByRole('dialog', { name: 'Search the Site' })
  await expect(search).toBeVisible()
  await search.getByRole('combobox').fill('zzzz')
  await expect(search.getByText('Nothing matches')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(search).toBeHidden()
})

test('"/" types a slash inside a field', async ({ page, open }) => {
  await open('/contact')
  await page.getByLabel('Name', { exact: true }).focus()
  await page.keyboard.press('/')
  await expect(page.getByLabel('Name', { exact: true })).toHaveValue('/')
  await expect(page.getByRole('dialog')).toBeHidden()
})

for (const [word, title] of [
  ['maintenance', 'Custom Software, Integrations, and Websites'],
  ['invoice', 'Custom Software'],
  ['spreadsheet', 'Custom Software'],
  ['how much', 'Web Development'],
]) {
  test(`searching "${word}" finds the page that answers it @chromium`, async ({ page, open }) => {
    await open('/')
    await page.keyboard.press('/')
    const search = page.getByRole('dialog', { name: 'Search the Site' })
    await search.getByRole('combobox').fill(word)
    await expect(search.getByRole('option').filter({ hasText: title }).first()).toBeVisible()
  })
}

for (const words of ['quote', 'estimate', 'hire']) {
  test(`searching for "${words}" finds the contact page`, async ({ page, open }) => {
    await open('/')
    await page.keyboard.press('Control+k')
    const search = page.getByRole('dialog', { name: 'Search the Site' })
    await search.getByRole('combobox').fill(words)
    await search.getByRole('option').filter({ hasText: 'Discuss Your' }).first().click()
    await expect(page).toHaveURL('/contact')
  })
}
