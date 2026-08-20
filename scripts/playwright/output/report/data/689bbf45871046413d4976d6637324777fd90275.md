# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dashboard\dashboard.base.spec.ts >> Dashboard - Smoke Test >> 01 - Abrir login y verificar carga
- Location: scripts\playwright\dashboard\dashboard.base.spec.ts:5:7

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:3201/login
Call log:
  - navigating to "http://localhost:3201/login", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { loginDashboard, takeScreenshot } from '../utils';
  3  | 
  4  | test.describe('Dashboard - Smoke Test', () => {
  5  |   test('01 - Abrir login y verificar carga', async ({ page }) => {
> 6  |     await page.goto('/login');
     |                ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:3201/login
  7  |     await expect(page.locator('h1')).toContainText('Dental Imagen');
  8  |     await takeScreenshot(page, 'dashboard', 'smoke', '01-login');
  9  |   });
  10 | 
  11 |   test('02 - Verificar health check del backend', async ({ request }) => {
  12 |     const resp = await request.get('http://localhost:3001/health');
  13 |     expect(resp.ok()).toBeTruthy();
  14 |   });
  15 | });
  16 | 
```