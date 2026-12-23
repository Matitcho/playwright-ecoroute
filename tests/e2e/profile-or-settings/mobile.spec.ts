import { test, expect } from '../../fixtures';

test.describe('Mobile viewport signed out', () => {
  test.use({ viewport: { width: 390, height: 844 }, storageState: { cookies: [], origins: [] } });

  test('TC-33 login form fits a mobile screen', { tag: '@medium' }, async ({ page, loginPage }) => {
    await loginPage.goto();
    await expect(loginPage.submitButton).toBeInViewport();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth))
      .toBeLessThanOrEqual(1);
  });
});
