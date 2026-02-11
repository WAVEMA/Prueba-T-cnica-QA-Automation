import { test, expect } from "@playwright/test";
//import pdfParse from "pdf-parse";
test("test", async ({ page }) => {
 await page.goto("https://www.bancocajasocial.com/");
 await page.pause();
 await page.getByRole("link", { name: "Empresas" }).click();
 await page
   .locator("#nav-wrapper div")
   .filter({ hasText: "Pagos y Recaudos" })
   .nth(2)
   .click();

  await page.pause();
  await page.getByRole('link', { name: 'Pagos y Recaudos' }).click();
  await page.getByRole('link', { name: 'Conoce más-1', exact: true }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Enlace Reglamento de Recaudos' }).click();
   await page.pause();
  const page1 = await page1Promise;
  await page1.locator('iframe[name="17D5635B97637282F8ABBAE04EFE8164"]').contentFrame().getByRole('button', { name: 'Descargar' }).click();
  });