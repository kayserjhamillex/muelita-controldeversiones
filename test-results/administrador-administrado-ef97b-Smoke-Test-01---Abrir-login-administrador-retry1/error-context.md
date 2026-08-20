# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: administrador\administrador.base.spec.ts >> Administrador Angular - Smoke Test >> 01 - Abrir login
- Location: scripts\playwright\administrador\administrador.base.spec.ts:5:7

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4200/auth/login
Call log:
  - navigating to "http://localhost:4200/auth/login", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { takeScreenshot } from '../utils';
  3  | 
  4  | test.describe('Administrador Angular - Smoke Test', () => {
  5  |   test('01 - Abrir login', async ({ page }) => {
> 6  |     await page.goto('http://localhost:4200/auth/login');
     |                ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4200/auth/login
  7  |     await page.waitForLoadState('networkidle');
  8  |     await takeScreenshot(page, 'administrador', 'smoke', '01-login');
  9  |   });
  10 | });
  11 | 
```