import { test, expect } from '../../src/fixtures/test-fixtures';

test.describe('Playwright site smoke', () => {
  test('should open docs and search content', async ({ homePage }) => {
    await homePage.open();
    await homePage.goToDocs();
    await homePage.searchDocs('test');
    await expect(homePage['page']).toHaveURL(/docs/);
  });
});
