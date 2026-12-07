import { defineConfig, devices } from '@playwright/test'

// Default: local preview builds. Set PLAYWRIGHT_EN_ORIGIN / PLAYWRIGHT_PT_ORIGIN
// to run the same recruiter flow against production (no preview servers then).
const EN_ORIGIN = process.env.PLAYWRIGHT_EN_ORIGIN ?? 'http://127.0.0.1:4174'
const PT_ORIGIN = process.env.PLAYWRIGHT_PT_ORIGIN ?? 'http://127.0.0.1:4175'
const againstExternal = Boolean(process.env.PLAYWRIGHT_EN_ORIGIN)

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? [['github'], ['list']] : [['list']],
  use: {
    baseURL: EN_ORIGIN,
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: againstExternal ? undefined : [
    {
      command: 'npm run preview:en',
      url: EN_ORIGIN,
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
    },
    {
      command: 'npm run preview:pt',
      url: `${PT_ORIGIN}/pt/`,
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
    },
  ],
})
