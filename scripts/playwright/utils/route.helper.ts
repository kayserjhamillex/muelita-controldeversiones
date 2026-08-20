import { Page, Response } from '@playwright/test';

/**
 * Verifica que una ruta existe (status 200).
 */
export async function verifyRoute(page: Page, url: string): Promise<boolean> {
  const response = await page.goto(url, { waitUntil: 'networkidle' });
  return response !== null && response.status() === 200;
}

/**
 * Verifica que multiples rutas respondan correctamente.
 */
export async function verifyRoutes(page: Page, routes: string[]): Promise<{ route: string; ok: boolean }[]> {
  const results: { route: string; ok: boolean }[] = [];
  for (const route of routes) {
    const ok = await verifyRoute(page, route);
    results.push({ route, ok });
    await page.waitForTimeout(300);
  }
  return results;
}
