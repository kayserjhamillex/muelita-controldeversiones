import { Page } from '@playwright/test';

/**
 * Realiza login en el dashboard (Next.js) via API.
 * Credenciales por defecto del seed.
 */
export async function loginDashboard(page: Page, email = 'admin@dentalimagen.pe', password = 'Admin123!') {
  await page.goto('/login');
  await page.fill('#login-email', email);
  await page.fill('#login-password', password);
  await page.click('button[type="submit"]');
  await page.waitForURL('/', { timeout: 10000 });
}

/**
 * Realiza login en frontends Angular via API directa.
 */
export async function loginAngular(page: Page, baseUrl: string, email: string, password: string) {
  await page.goto(`${baseUrl}/auth/login`);
  // Los formularios Angular usan binding, se llenan con selectores genericos
  await page.fill('input[type="email"]', email);
  await page.fill('input[type="password"]', password);
  await page.click('button[type="submit"]');
  // Esperar redireccion al dashboard
  await page.waitForURL('**/dashboard/**', { timeout: 10000 });
}

/**
 * Obtiene token JWT desde localStorage.
 */
export async function getToken(page: Page): Promise<string | null> {
  return page.evaluate(() => localStorage.getItem('crm_token'));
}
