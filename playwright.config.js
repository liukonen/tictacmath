// @ts-check
const { defineConfig, devices } = require('@playwright/test');

const PORT = 8080;

/**
 * Playwright configuration for Tic Tac Math.
 *
 * The game is a static site served from the ./docs directory. A tiny Node
 * static file server (tests/static-server.js) is started automatically by
 * Playwright's `webServer` option so tests always run against the exact files
 * in the repo without needing GitHub Pages or a build step.
 */
module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI ? [['html', { open: 'never' }], ['list']] : 'html',

  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 7'] },
    },
  ],

  /* Serve the docs/ folder for the duration of the test run */
  webServer: {
    command: 'node tests/static-server.js',
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 30 * 1000,
  },
});
