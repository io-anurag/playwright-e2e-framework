import { Page, Locator, expect } from '@playwright/test';

export async function waitForVisible(locator: Locator, timeout = 10000) {
  await locator.waitFor({ state: 'visible', timeout });
}

export async function waitForUrl(page: Page, urlPart: string, timeout = 10000) {
  await expect(page).toHaveURL(new RegExp(urlPart), { timeout });
}

export async function waitForResponse(page: Page, predicate: RegExp | ((url: string) => boolean), timeout = 10000) {
  await page.waitForResponse((response) => {
    const url = response.url();
    if (predicate instanceof RegExp) return predicate.test(url);
    return predicate(url);
  }, { timeout });
}
