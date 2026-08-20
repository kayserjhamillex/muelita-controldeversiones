import { Page } from '@playwright/test';
import path from 'path';

const SCREENSHOT_DIR = 'docs/manual_usuario/capturas';

/**
 * Toma una captura de pantalla organizada por frontend y modulo.
 */
export async function takeScreenshot(page: Page, frontend: string, modulo: string, nombre: string) {
  const dir = path.join(SCREENSHOT_DIR, frontend, modulo);
  const filePath = path.join(dir, `${nombre}.png`);
  await page.screenshot({ path: filePath, fullPage: true });
  return filePath;
}

/**
 * Toma captura solo del viewport (no full page).
 */
export async function takeViewportScreenshot(page: Page, frontend: string, modulo: string, nombre: string) {
  const dir = path.join(SCREENSHOT_DIR, frontend, modulo);
  const filePath = path.join(dir, `${nombre}.png`);
  await page.screenshot({ path: filePath, fullPage: false });
  return filePath;
}
