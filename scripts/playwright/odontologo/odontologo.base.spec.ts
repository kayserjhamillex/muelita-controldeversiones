import { test, expect } from '@playwright/test';
import { takeScreenshot } from '../utils';

test.describe('Odontologo Angular - Smoke Test', () => {
  test('01 - Abrir login', async ({ page }) => {
    await page.goto('http://localhost:4201/auth/login');
    await page.waitForLoadState('networkidle');
    await takeScreenshot(page, 'odontologo', 'smoke', '01-login');
  });
});
