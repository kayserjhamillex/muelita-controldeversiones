import { test, expect } from '@playwright/test';
import { takeScreenshot } from '../utils';

test.describe('Administrador Angular - Smoke Test', () => {
  test('01 - Abrir login', async ({ page }) => {
    await page.goto('http://localhost:4200/auth/login');
    await page.waitForLoadState('networkidle');
    await takeScreenshot(page, 'administrador', 'smoke', '01-login');
  });
});
