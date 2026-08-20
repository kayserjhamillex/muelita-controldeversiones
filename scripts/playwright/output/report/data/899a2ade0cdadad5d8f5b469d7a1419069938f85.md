# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: paginaweb\paginaweb.base.spec.ts >> Paginaweb - Smoke Test >> 02 - Verificar rutas principales
- Location: scripts\playwright\paginaweb\paginaweb.base.spec.ts:11:7

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:3202/
Call log:
  - navigating to "http://localhost:3202/", waiting until "networkidle"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { takeScreenshot } from '../utils';
  3  | 
  4  | test.describe('Paginaweb - Smoke Test', () => {
  5  |   test('01 - Cargar pagina de inicio', async ({ page }) => {
  6  |     await page.goto('/');
  7  |     await page.waitForLoadState('networkidle');
  8  |     await takeScreenshot(page, 'paginaweb', 'smoke', '01-home');
  9  |   });
  10 | 
  11 |   test('02 - Verificar rutas principales', async ({ page }) => {
  12 |     const routes = ['/', '/servicios', '/sedes', '/especialistas', '/contacto', '/nosotros'];
  13 |     for (const route of routes) {
> 14 |       const resp = await page.goto(route, { waitUntil: 'networkidle' });
     |                               ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:3202/
  15 |       expect(resp?.status()).toBe(200);
  16 |     }
  17 |   });
  18 | });
  19 | 
```