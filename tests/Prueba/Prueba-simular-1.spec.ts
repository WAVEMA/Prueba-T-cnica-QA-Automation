import { test, expect } from "@playwright/test";
//import pdfParse from "pdf-parse";
test("test", async ({ page }) => {
 await page.goto("https://qa.bancocajasocialsa.org/vivienda/simulador/");
 await page.pause();
   await page.getByTestId('hoseValue').click();
  await page.getByTestId('hoseValue').fill('$ 34.000.0000');
  await page.getByTestId('city').click();
  await page.getByTestId('city').fill('bogo');
  await page.getByText('BOGOTA - BOGOTA D.C.').click();
  await page.getByTestId('amortizationType').click();
  await page.getByTestId('fixedFeePesos').click();
  await page.getByTestId('termFinance').click();
  await page.getByTestId('10').click();
  await page.getByTestId('gender').click();
  await page.getByTestId('M').click();
  await page.getByTestId('userAge').click();
  await page.getByTestId('userAge').fill('53');
  await page.getByTestId('buttonLabel-testid').click();
  await page.getByRole('button', { name: 'Solicitar' }).click();
  await page.goto('https://qa.bancocajasocialsa.org/vivienda/hipotecario/solicitantes');

  await page.pause();
});