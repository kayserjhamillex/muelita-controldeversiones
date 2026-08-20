# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: landingpage\landingpage.base.spec.ts >> Landingpage Angular - Smoke Test >> 01 - Abrir home
- Location: scripts\playwright\landingpage\landingpage.base.spec.ts:5:7

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4202/home
Call log:
  - navigating to "http://localhost:4202/home", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { takeScreenshot } from '../utils';
  3  | 
  4  | test.describe('Landingpage Angular - Smoke Test', () => {
  5  |   test('01 - Abrir home', async ({ page }) => {
> 6  |     await page.goto('http://localhost:4202/home');
     |                ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4202/home
  7  |     await page.waitForLoadState('networkidle');
  8  |     await takeScreenshot(page, 'landingpage', 'smoke', '01-home');
  9  |   });
  10 | });
  11 | 
```