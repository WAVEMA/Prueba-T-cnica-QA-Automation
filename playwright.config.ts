import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 6000000,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI ? 'line' : 'list',
  use: {
    trace: 'on-first-retry',
    permissions: ['camera', 'microphone'],
  },
  projects: [
    // {
    //   name: 'Galaxy S9+',
    //   use: {
    //     ...devices['Galaxy S9+'],
    //     ignoreHTTPSErrors: true,
    //     headless: false,
    //     launchOptions: {
    //       slowMo: 1000,
    //     },
    //   },
    // },
    {
      name: 'chrome',
      use: {
        ...devices['Desktop Chrome'],
        ignoreHTTPSErrors: true,
        headless: false,
        launchOptions: {
          slowMo: 250,
          args: [
            '--use-fake-ui-for-media-stream',
            '--use-fake-device-for-media-stream'
          ]
        },
      },
    },
  ],
});