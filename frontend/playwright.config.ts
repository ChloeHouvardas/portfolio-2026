import { defineConfig, devices } from '@playwright/test'

// PREVIEW_PORT lets parallel sessions run the suite without fighting over
// the default preview port.
const port = Number(process.env.PREVIEW_PORT ?? 4173)

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30_000,
  expect: {
    timeout: 5_000,
  },
  fullyParallel: false,
  workers: 1,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    trace: 'on-first-retry',
  },
  webServer: {
    command: `pnpm preview --host 127.0.0.1 --port ${port}`,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // Safari's engine, for the home page. The clouds page is WebGL and keeps
    // its screenshot diffs to Chromium.
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
      testMatch: 'portfolio.spec.ts',
    },
  ],
})
