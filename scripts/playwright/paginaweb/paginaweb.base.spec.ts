import { test, expect } from '@playwright/test';
import { takeScreenshot } from '../utils';

test.describe('Paginaweb - Smoke Test', () => {
  test('01 - Cargar pagina de inicio', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await takeScreenshot(page, 'paginaweb', 'smoke', '01-home');
  });

  test('02 - Verificar rutas principales', async ({ page }) => {
    const routes = ['/', '/servicios', '/sedes', '/especialistas', '/contacto', '/nosotros'];
    for (const route of routes) {
      const resp = await page.goto(route, { waitUntil: 'networkidle' });
      expect(resp?.status()).toBe(200);
    }
  });
});
