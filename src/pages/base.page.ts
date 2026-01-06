import { Page, expect } from '@playwright/test';
import { waitForUrl } from '../utils/waiters';

export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(path: string, options?: { waitUntil?: 'load' | 'domcontentloaded' | 'networkidle' | 'commit' }) {
    await this.page.goto(path, { waitUntil: 'domcontentloaded', ...options });
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('networkidle');
  }

  async assertOnUrl(urlFragment: string) {
    await waitForUrl(this.page, urlFragment);
  }

  async expectTitleContains(text: string) {
    await expect(this.page).toHaveTitle(new RegExp(text, 'i'));
  }
}
