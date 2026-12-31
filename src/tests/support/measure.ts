import AxeBuilder from '@axe-core/playwright'
import type { Locator, Page } from '@playwright/test'

/** Starts adding up layout shift. Shifts within 500ms of a tap don't count,
 *  as in the real metric, so give slow replies longer than that. */
export async function recordShift(page: Page) {
  await page.evaluate(() => {
    const target = window as unknown as { __shift: number }
    target.__shift = 0
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as unknown as { value: number; hadRecentInput: boolean }[]) {
        if (!entry.hadRecentInput) target.__shift += entry.value
      }
    }).observe({ type: 'layout-shift' })
  })
  return () => page.evaluate(() => (window as unknown as { __shift: number }).__shift)
}

/** Distance from the top of the document, so scrolling doesn't change it. */
export function documentTop(locator: Locator) {
  return locator.evaluate((element) => element.getBoundingClientRect().top + window.scrollY)
}

/** Records which properties animate from now on. */
export async function recordTransitions(page: Page) {
  await page.evaluate(() => {
    const seen: string[] = []
    ;(window as unknown as { __transitions: string[] }).__transitions = seen
    document.addEventListener('transitionrun', (event) => seen.push(event.propertyName), true)
    document.addEventListener('animationstart', (event) => seen.push(event.animationName), true)
  })
  return () => page.evaluate(() => (window as unknown as { __transitions: string[] }).__transitions)
}

/** The page is wider than the screen, so it scrolls sideways. */
export function overflow(page: Page) {
  return page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
}

/** What axe finds under WCAG 2.2 AA, one line per rule. */
export async function accessibilityProblems(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .options({
      runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
      // Off by default in axe, even for WCAG 2.2.
      rules: { 'target-size': { enabled: true } },
    })
    .analyze()
  return violations.map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.target).join(', ')}`)
}
