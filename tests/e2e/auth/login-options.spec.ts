import { test, expect } from '../../fixtures';

test.describe('Login page options', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('TC-55 Sign up link opens the signup page', { tag: '@medium' }, async ({ page }) => {
    await page.getByRole('link', { name: 'Sign up' }).click();
    await expect(page).toHaveURL(/\/signup$/);
  });

  test('TC-56 Forgot password link opens the reset page', { tag: '@medium' }, async ({ page }) => {
    await page.getByRole('link', { name: 'Forgot password?' }).click();
    await expect(page).toHaveURL(/\/forgot-password$/);
  });

  test('TC-57 Remember me can be ticked', { tag: '@low' }, async ({ page }) => {
    await page.getByText('Remember me').click();
    await expect(page.getByRole('checkbox', { name: 'Remember me' })).toBeChecked();
  });
});
