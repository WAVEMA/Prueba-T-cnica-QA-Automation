import { test, devices } from '@playwright/test';
import { logData } from '../../utils/log-data';
import { centerClickUntilContinue } from '../../utils/center-click-until-continue';

const baseUrl = 'https://dev.bancocajasocialsa.org';
const documentNumber = '1000100002'; //10176439//12627940
const password = '12345678';

test.use({
  ...devices['Galaxy S5'], //...devices['Galaxy S5'],
});

test('test', async ({ page }) => {
  logData(`${baseUrl}/bcs-loans`, page, {
    onRequest: (url) => {},
    onResponse: (url, status) => {},
  });

  await page.pause();

  await page.goto(`${baseUrl}/credito/sign-in`);
  await page.getByRole('combobox', { name: 'Tipo de documento' }).click();
  await page.getByRole('option', { name: 'Cédula de ciudadanía' }).click();
  await page.locator('#documentNumber').click();
  await page.locator('#documentNumber').fill(documentNumber);
  await page.getByLabel('', { exact: true }).check();
  await page.getByRole('button', { name: 'Solicitar mi crédito' }).click();

  // Login
  await page.getByRole('textbox', { name: 'Contraseña' }).click();
  await page.getByRole('textbox', { name: 'Contraseña' }).fill(password);
  await page.getByRole('button', { name: 'Continuar' }).click();
  await page.pause();
  // Datos personales
  await page.getByRole('combobox', { name: 'Ocupación' }).click();
  await page.getByRole('option', { name: 'Empleado' }).click();
  await page.getByRole('combobox', { name: 'Ocupación Empleado' }).press('CapsLock');
  await page.getByRole('combobox', { name: 'Ocupación Empleado' }).click();
  await page.getByRole('option', { name: 'Empleado' }).click();
  await page.getByTestId('company').click();
  await page.getByTestId('company').fill('BCS');
  await page.getByRole('combobox', { name: 'Tipo de Contrato' }).click();
  await page.getByRole('option', { name: 'Indefinido' }).click();
  await page.getByTestId('input-income').click();
  await page.getByTestId('input-income').fill('900.0000');
  await page.getByRole('combobox', { name: 'Años' }).click();
  await page.getByRole('option', { name: '10' }).click();
  await page.getByRole('combobox', { name: 'Meses' }).click();
  await page.getByRole('option', { name: '0', exact: true }).click();
  await page.getByTestId('searchAutocompleteInput').locator('#city').click();
  await page.getByTestId('searchAutocompleteInput').locator('#city').fill('BOGO');
  await page.getByRole('option', { name: 'Bogota - Bogota D.C.' }).click();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await page.pause();
  // Personalizar oferta
  await page.getByRole('textbox', { name: 'Autocomplete' }).click();
  await page.getByRole('textbox', { name: 'Autocomplete' }).fill('$2.000.0000');
  await page.getByRole('textbox', { name: 'Autocomplete' }).press('Tab');
  await page.getByTestId('term-minor').click();
  await page.getByRole('button', { name: 'Continuar' }).click();
  
  await page.pause();
  // Oferta cliente
  await page.getByRole('button', { name: 'Continuar' }).click();
  //await page.getByTestId('cedula').click();
  //await page.getByTestId('cedula').press('CapsLock');
  //await page.getByTestId('cedula').fill('');
  //await page.getByTestId('cedula').press('CapsLock');
  //await page.getByTestId('cedula').fill('BASQA102');
  //await page.getByTestId('cedula').press('Tab');
  //await page.getByRole('combobox', { name: 'Oficina de preferencia' }).fill('NOGAL');
  //await page.getByRole('option', { name: 'Kr 7 No 77 83 Nogal - Bogota' }).click();
  await page.getByRole('button', { name: 'Continuar' }).nth(1).click();
  await page.getByRole('button', { name: 'Aceptar oferta' }).click();


  // Beneficiarios
  await page.getByRole('button', { name: 'Continuar' }).click();
  await page.getByRole('textbox', { name: 'Primer nombre' }).click();
  await page.getByRole('textbox', { name: 'Primer nombre' }).fill('PEDRO');
  await page.getByRole('textbox', { name: 'Primer nombre' }).press('Tab');
  await page.getByRole('textbox', { name: 'Primer apellido' }).fill('PASCAL');
  await page.getByRole('button', { name: 'Continuar' }).click();
  
  await page.pause();
  // Aceptar oferta
  await page.getByRole('button', { name: 'Aceptar oferta' }).click();
  await page.getByRole('button', { name: 'Firmar pagaré' }).click();

  await page.pause();

  // OTC
  await page.getByRole('textbox', { name: 'Please enter verification' }).fill('0');
  await page.getByRole('textbox', { name: 'Digit 2' }).fill('0');
  await page.getByRole('textbox', { name: 'Digit 3' }).fill('0');
  await page.getByRole('textbox', { name: 'Digit 4' }).fill('0');
await page.pause();
  // Calificación
  await page.getByRole('button', { name: 'Finalizaremos' }).click();
  await page.pause();
});