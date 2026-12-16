import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/api',

  timeout: 30_000,

  expect: {
    timeout: 5_000,
  },

  fullyParallel: false,
  workers: 1,
  retries: 0,

  reporter: [
    ['list'],
    ['html', {
      outputFolder: 'playwright-report',
      open: 'never',
    }],
  ],

  outputDir: 'test-results',

  use: {
    baseURL: 'https://restful-booker.herokuapp.com',
  },
});
