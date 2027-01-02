import type { Page } from '@playwright/test'
import { expect, test } from './support/fixtures'
import { accessibilityProblems, overflow, recordShift } from './support/measure'

const calculator = (page: Page) => page.locator('.calc').filter({ visible: true }).first()
const perWeek = (page: Page) => calculator(page).getByRole('textbox').first()
const link = (page: Page) => calculator(page).getByRole('link', { name: 'Start a message with these numbers' })
const height = (page: Page) => calculator(page).evaluate((element) => element.getBoundingClientRect().height)
const needs = (page: Page) => page.getByLabel('What do you need?')

test.describe('home page calculator', () => {
  test.beforeEach(({ open }) => open('/'))

  for (const width of [320, 390, 1440]) {
    test(`a missing or wrong number changes no height at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 })
      const before = await height(page)
      for (const value of ['', '5000', 'abc']) {
        await perWeek(page).fill(value)
        expect(Math.abs(await height(page) - before)).toBeLessThanOrEqual(1)
        await perWeek(page).blur()
        await expect(calculator(page).getByText('Enter 0 to 2,000.', { exact: true })).toBeVisible()
        expect(Math.abs(await height(page) - before)).toBeLessThanOrEqual(1)
      }
      expect(await overflow(page)).toBe(0)
    })
  }

  test('no old number stays readable while one is missing', async ({ page }) => {
    await perWeek(page).fill('')
    const result = calculator(page).locator('.calc__result')
    await expect(result).toContainText('Enter all three numbers')
    expect(await result.innerText()).not.toMatch(/\d/)
    expect(await result.ariaSnapshot()).not.toMatch(/\d/)
    await expect(link(page)).toBeHidden()
  })

  test('numbers that save nothing never ask to automate the work', async ({ page }) => {
    const fields = calculator(page).getByRole('textbox')
    for (const [index, value] of ['40', '2', '5'].entries()) await fields.nth(index).fill(value)
    await expect(calculator(page).locator('.calc__summary')).toContainText('would not save time')
    // No link is a fine answer. A link must not contradict the result.
    if (!await link(page).isVisible()) return
    await link(page).click()
    await expect(needs(page)).toHaveValue(/40/)
    expect(await needs(page).inputValue()).not.toMatch(/(?:like|want) to automate|hours? (?:a week )?back|save (?:us )?time/i)
  })

  test('typing shows no error until the field is left', async ({ page }) => {
    const input = perWeek(page)
    await input.fill('12.')
    await expect(calculator(page).getByText(/^12 × /).first()).toBeVisible()
    await input.fill('5000')
    await expect(input).not.toHaveAttribute('aria-invalid')
    await expect(calculator(page).locator('.calc__summary')).toContainText('Invoices a week: Enter 0 to 2,000.')
    await input.blur()
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(input).toHaveAccessibleDescription('Enter 0 to 2,000.')
    await expect(calculator(page).getByText('Fix the highlighted number')).toBeVisible()
    await input.fill('.5')
    await expect(input).not.toHaveAttribute('aria-invalid')
    await input.fill('')
    await input.blur()
    await calculator(page).getByRole('button', { name: 'Reset to Example' }).click()
    await expect(input).not.toHaveAttribute('aria-invalid')
    await expect(link(page)).toBeVisible()
  })

  test('a screen reader hears one finished result', async ({ page }) => {
    const status = calculator(page).getByRole('status')
    await expect(status).toBeEmpty()
    await perWeek(page).fill('')
    await perWeek(page).pressSequentially('120', { delay: 60 })
    await expect(status).toBeEmpty()
    await expect(status).toContainText('a week back')
    await perWeek(page).fill('')
    await expect(status).toBeEmpty()
  })

  test('its message reaches the contact form once', async ({ page }) => {
    await perWeek(page).fill('77')
    await link(page).click()
    await expect(page).toHaveURL(/\/contact\?service=/)
    await expect(needs(page)).toHaveValue(/^We handle about 77 /)

    await page.reload()
    await expect(needs(page)).toHaveValue('')
    await page.getByRole('link', { name: 'Privacy Notice', exact: true }).click()
    await expect(page).toHaveURL('/privacy')
    await page.goBack()
    await expect(needs(page)).toHaveValue('')
  })

  test('opening the link in a new tab leaves nothing behind', async ({ page, context, isMobile }) => {
    test.skip(isMobile, 'No modifier keys')
    for (const open of [
      () => link(page).click({ modifiers: ['ControlOrMeta'] }),
      () => link(page).click({ button: 'middle' }),
    ]) {
      const [tab] = await Promise.all([context.waitForEvent('page'), open()])
      await expect(tab).toHaveURL(/\/contact\?service=/)
      await expect(needs(tab)).toHaveValue('')
      await tab.close()
    }
    await expect(page).toHaveURL('/')
    await page.getByRole('contentinfo').getByRole('link', { name: 'Contact' }).first().click()
    await expect(page).toHaveURL(/\/contact/)
    await expect(needs(page)).toHaveValue('')
  })

  test('it passes axe while a number is missing @chromium', async ({ page }) => {
    await perWeek(page).fill('')
    await perWeek(page).blur()
    expect(await accessibilityProblems(page)).toEqual([])
  })

  test('editing it moves nothing else @chromium', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await perWeek(page).scrollIntoViewIfNeeded()
    const shift = await recordShift(page)
    await perWeek(page).fill('')
    await page.waitForTimeout(600)
    await perWeek(page).blur()
    await page.waitForTimeout(200)
    expect(await shift()).toBeLessThanOrEqual(0.005)
  })
})

test('fixing one of two wrong numbers clears its error for a screen reader', async ({ page, open }) => {
  await open('/services/systems-integration')
  const fields = calculator(page).getByRole('textbox')
  await fields.nth(1).fill('9999')
  await fields.nth(0).fill('9999')
  await fields.nth(0).blur()
  const status = calculator(page).getByRole('status')
  await expect(status).toContainText('Enter 0 to 2,000')
  await fields.nth(0).fill('50')
  await expect(status).toBeEmpty()
})

test('every workflow example has a working calculator', async ({ page, open }) => {
  await open('/services/systems-integration')
  const tabs = page.getByRole('tablist').first().getByRole('tab')
  const count = await tabs.count()
  expect(count).toBe(5)
  for (let index = 0; index < count; index++) {
    await tabs.nth(index).click()
    await expect(tabs.nth(index)).toHaveAttribute('aria-selected', 'true')
    await calculator(page).getByRole('textbox').nth(0).fill('60')
    await calculator(page).getByRole('textbox').nth(1).fill('10')
    await calculator(page).getByRole('textbox').nth(2).fill('0')
    await expect(calculator(page).locator('.calc__summary')).toContainText('10 hours a week back, or roughly 480 hours a year')
    await calculator(page).getByRole('textbox').nth(2).fill('10')
    await expect(calculator(page).locator('.calc__summary')).toContainText('would not save time')
    await expect(link(page)).not.toHaveClass(/button/)
  }
  await link(page).click()
  await expect(needs(page)).toHaveValue(/60/)
})
