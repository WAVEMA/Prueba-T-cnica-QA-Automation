import { Page } from "@playwright/test";

export const centerClickUntilContinue = async (page: Page, name: string) => {
    await page.waitForTimeout(1000);
    while (true) {
      await page.mouse.click(page.viewportSize()?.width! / 2, page.viewportSize()?.height! / 2);
      const continueButton = await page.getByRole('button', { name }).first().isVisible();
      if (continueButton) {
        await page.getByRole('button', { name }).first().click();
        break;
      }
    }
  };