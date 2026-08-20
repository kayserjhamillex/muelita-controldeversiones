import { test, expect } from '@playwright/test';
import { loginDashboard, takeScreenshot } from '../utils';

test.describe('Dashboard - Smoke Test', () => {
  test('01 - Abrir login y verificar carga', async ({ page }) => {
    await page.goto('/login');
    await expect(page.locator('h1')).toContainText('Dental Imagen');
    await takeScreenshot(page, 'dashboard', 'smoke', '01-login');
  });

  test('02 - Verificar health check del backend', async ({ request }) => {
    const resp = await request.get('http://localhost:3001/health');
    expect(resp.ok()).toBeTruthy();
  });
});
