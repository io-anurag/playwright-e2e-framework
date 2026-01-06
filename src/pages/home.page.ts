import { expect } from '@playwright/test';
import { BasePage } from './base.page';

export class HomePage extends BasePage {
  async open() {
    await this.goto('/', { waitUntil: 'load' });
    await expect(this.page.locator('header')).toBeVisible();
  }

  async goToDocs() {
    await this.page.getByRole('link', { name: 'Docs' }).first().click();
    await this.assertOnUrl('/docs/intro');
  }

  async searchDocs(term: string) {
    const searchButton = this.page.getByRole('button', { name: 'Search' });
    const searchBox = this.page.getByPlaceholder(/search/i);
    await searchButton.click();
    try {
      await searchBox.waitFor({ state: 'visible', timeout: 2000 });
    } catch {
      await searchButton.click();
      await searchBox.waitFor({ state: 'visible' });
    }

    await searchBox.fill(term);
    await expect(searchBox).toHaveValue(term);
  }

  async goToApi() {
    await this.page.getByRole('link', { name: /api/i }).first().click();
    await this.assertOnUrl('/docs/api');
  }
}
