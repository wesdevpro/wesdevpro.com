import { expect, test } from './support/fixtures'

test('nothing leaves this computer', async ({ page, open, blocked }) => {
  await open('/')
  await page.evaluate(async () => {
    const image = new Image()
    image.src = 'https://example.com/pixel.png'
    navigator.sendBeacon('/collect', 'test')
    await fetch('/somewhere', { method: 'POST', body: 'test' }).catch(() => {})
  })
  // The site's own policy may stop the image before it becomes a request.
  await expect.poll(() => blocked.filter((entry) => entry.startsWith('POST')).length).toBe(2)
  blocked.length = 0
})

test('the production form address is refused', async ({ page, context, blocked }) => {
  // A page without the site's policy, so only the guard can stop it.
  await context.route('**/no-policy', (route) => route.fulfill({ contentType: 'text/html', body: '<p>Test</p>' }))
  await page.goto('/no-policy')
  const delivered = await page.evaluate(() =>
    fetch('https://forms.wesdevpro.com/', { method: 'POST', mode: 'no-cors', body: 'test' }).then(() => true, () => false))
  expect(delivered).toBe(false)
  expect(blocked).toEqual(['POST https://forms.wesdevpro.com/'])
  blocked.length = 0
})
