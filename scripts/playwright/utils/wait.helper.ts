import { Page, expect } from '@playwright/test';

/**
 * Espera a que la pagina termine de cargar (network idle).
 */
export async function waitForPageReady(page: Page) {
  await page.waitForLoadState('networkidle');
}

/**
 * Espera a que un selector sea visible.
 */
export async function waitForSelector(page: Page, selector: string, timeout = 10000) {
  await page.waitForSelector(selector, { state: 'visible', timeout });
}

/**
 * Valida que una ruta existe (no devuelve 404).
 */
export async function validateRoute(page: Page, url: string): Promise<boolean> {
  const response = await page.goto(url, { waitUntil: 'networkidle' });
  return response !== null && response.status() < 400;
}

/**
 * Valida que el titulo de la pagina contenga texto.
 */
export async function validateTitle(page: Page, text: string) {
  await expect(page).toHaveTitle(new RegExp(text, 'i'));
}
