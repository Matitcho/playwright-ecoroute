import { defineConfig, devices } from '@playwright/test';
import { config } from 'dotenv';
import { AUTH_FILE } from './utils/env';

config({ path: '.env.test', quiet: true });

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 2, // low on purpose: the target is a live site
  timeout: 60_000,
  expect: { timeout: 15_000 },
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL || 'https://ecorouteai.com',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: process.env.VIDEO === 'on' ? 'on' : 'retain-on-failure',
  },
  projects: [
    { name: 'setup', testMatch: /fixtures\/auth\.setup\.ts/ },
    {
      name: 'public',
      testDir: './tests/e2e/auth',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'app',
      testDir: './tests/e2e',
      testIgnore: /auth\//,
      dependencies: ['setup'],
      use: { ...devices['Desktop Chrome'], storageState: AUTH_FILE },
    },
  ],
});
