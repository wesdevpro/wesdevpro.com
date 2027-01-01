import type { Page } from '@playwright/test'
import { expect, test } from './support/fixtures'

const guide = (page: Page) => page.getByRole('region', { name: 'Find the Right Service' })
const question = (page: Page) => guide(page).getByRole('heading', { level: 3 })
const count = (page: Page) => guide(page).getByText(/^Question \d of 2$/)

test.beforeEach(({ open }) => open('/services'))

test('the keyboard alone gets from question to contact form', async ({ page }) => {
  await guide(page).getByRole('link').first().press('Enter')
  await expect(count(page)).toHaveText('Question 2 of 2')
  await expect(question(page)).toBeFocused()
  await guide(page).getByRole('listitem').getByRole('button').first().press('Enter')
  await expect(question(page)).toBeFocused()
  const starter = await guide(page).locator('q').innerText()
  await guide(page).getByRole('link', { name: 'Discuss Your Project' }).press('Enter')
  await expect(page).toHaveURL(/\/contact\?service=.+&need=.+/)
  await expect(page.getByLabel('What do you need?')).toHaveValue(new RegExp(`^${starter.slice(0, 20)}`))
})

test('Back and Start Over return to the first question', async ({ page }) => {
  await guide(page).getByRole('link').first().click()
  await guide(page).getByRole('button', { name: 'Back' }).click()
  await expect(count(page)).toHaveText('Question 1 of 2')
  await expect(question(page)).toBeFocused()
  await guide(page).getByRole('link').first().click()
  await guide(page).getByRole('listitem').getByRole('button').first().click()
  await guide(page).getByRole('button', { name: 'Start Over' }).click()
  await expect(count(page)).toHaveText('Question 1 of 2')
  await expect(question(page)).toBeFocused()
})

test('a double click or double tap answers one question', async ({ page, hasTouch }) => {
  const option = guide(page).getByRole('link').first()
  await option.scrollIntoViewIfNeeded()
  const box = (await option.boundingBox())!
  const [x, y] = [box.x + 40, box.y + box.height / 2]
  if (hasTouch) {
    await page.touchscreen.tap(x, y)
    await page.touchscreen.tap(x, y)
  } else {
    await page.mouse.dblclick(x, y)
  }
  await expect(count(page)).toHaveText('Question 2 of 2')
  await page.waitForTimeout(300)
  await expect(count(page)).toHaveText('Question 2 of 2')
  await expect(question(page)).toBeFocused()
})

test('a quick answer somewhere else still counts', async ({ page, hasTouch }) => {
  await guide(page).getByRole('link').first().click()
  const answer = guide(page).getByRole('listitem').getByRole('button').last()
  await (hasTouch ? answer.tap() : answer.click())
  await expect(guide(page).getByRole('link', { name: 'Discuss Your Project' })).toBeVisible()
})

test('Ctrl-click opens a first answer in a new tab', async ({ page, context, isMobile }) => {
  test.skip(isMobile, 'No modifier keys')
  const [tab] = await Promise.all([
    context.waitForEvent('page'),
    guide(page).getByRole('link').first().click({ modifiers: ['ControlOrMeta'] }),
  ])
  await expect(tab).toHaveURL(/\/services\//)
  await expect(count(page)).toHaveText('Question 1 of 2')
})

test('every answer starts the right message', async ({ page }) => {
  const results: string[] = []
  const paths = await guide(page).getByRole('link').count()
  for (let first = 0; first < paths; first++) {
    await guide(page).getByRole('link').nth(first).click()
    const needs = guide(page).getByRole('listitem').getByRole('button')
    const answers = await count(page).isVisible() ? await needs.count() : 0
    for (let second = 0; second < Math.max(answers, 1); second++) {
      if (answers) await needs.nth(second).click()
      const starter = answers ? await guide(page).locator('q').innerText() : ''
      await guide(page).getByRole('link', { name: 'Discuss Your Project' }).click()
      await expect(page).toHaveURL(/\/contact\?service=/)
      await expect(page.getByLabel('Service (optional)')).toHaveValue(new URL(page.url()).searchParams.get('service')!)
      const message = page.getByLabel('What do you need?')
      if (starter) await expect(message).toHaveValue(`${starter}\n\n`)
      else await expect(message).toHaveValue('')
      results.push(starter)
      // Back shows the same suggestion.
      await page.goBack()
      await expect(guide(page).getByRole('link', { name: 'Discuss Your Project' })).toBeVisible()
      if (starter) await expect(guide(page).locator('q')).toHaveText(starter)
      await guide(page).getByRole('button', { name: 'Start Over' }).click()
      await expect(count(page)).toHaveText('Question 1 of 2')
      if (second < answers - 1) await guide(page).getByRole('link').nth(first).click()
    }
  }
  expect(results).toHaveLength(11)
  expect(new Set(results).size).toBe(11)
})
