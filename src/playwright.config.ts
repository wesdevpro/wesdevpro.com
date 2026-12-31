import { defineConfig, devices } from '@playwright/test'

const inCI = Boolean(process.env.CI)

// Layout and automated accessibility checks give the same answer in every
// engine, so they run once.
const oneEngine = /@chromium/

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: inCI,
  retries: inCI ? 1 : 0,
  failOnFlakyTests: inCI,
  workers: inCI ? 2 : 4,
  reporter: inCI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    serviceWorkers: 'block',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'chromium', use: devices['Desktop Chrome'] },
    { name: 'phone-chromium', use: devices['Pixel 7'], grepInvert: oneEngine },
    { name: 'firefox', use: devices['Desktop Firefox'], grepInvert: oneEngine },
    { name: 'webkit', use: devices['Desktop Safari'], grepInvert: oneEngine },
    { name: 'phone-webkit', use: devices['iPhone 13'], grepInvert: oneEngine },
  ],
  webServer: {
    command: 'node scripts/serve-dist.mjs',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: !inCI,
  },
})
