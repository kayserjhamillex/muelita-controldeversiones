import { test, expect } from '@playwright/test';
import { takeScreenshot } from '../utils';

test.describe('Landingpage Angular - Smoke Test', () => {
  test('01 - Abrir home', async ({ page }) => {
    await page.goto('http://localhost:4202/home');
    await page.waitForLoadState('networkidle');
    await takeScreenshot(page, 'landingpage', 'smoke', '01-home');
  });
});
