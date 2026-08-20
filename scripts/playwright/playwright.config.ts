import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: 1,
  reporter: [
    ['html', { outputFolder: 'output/report' }],
    ['list'],
  ],
  use: {
    baseURL: 'http://localhost:3201',
    trace: 'on-first-retry',
    screenshot: 'on',
    video: 'on-first-retry',
    actionTimeout: 15000,
    navigationTimeout: 30000,
  },
  projects: [
    {
      name: 'dashboard',
      use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:3201' },
      testMatch: 'dashboard/**/*.spec.ts',
    },
    {
      name: 'paginaweb',
      use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:3202' },
      testMatch: 'paginaweb/**/*.spec.ts',
    },
    {
      name: 'administrador',
      use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:4200' },
      testMatch: 'administrador/**/*.spec.ts',
    },
    {
      name: 'odontologo',
      use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:4201' },
      testMatch: 'odontologo/**/*.spec.ts',
    },
    {
      name: 'landingpage',
      use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:4202' },
      testMatch: 'landingpage/**/*.spec.ts',
    },
  ],
});
