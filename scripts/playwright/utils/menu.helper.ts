import { Page } from '@playwright/test';

/**
 * Navega a una seccion del sidebar del dashboard por texto del enlace.
 */
export async function navigateDashboardMenu(page: Page, menuText: string) {
  await page.click(`nav a:has-text("${menuText}")`);
  await page.waitForLoadState('networkidle');
}

/**
 * Navega en Angular por ruta directa.
 */
export async function navigateAngularRoute(page: Page, baseUrl: string, route: string) {
  await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' });
}
