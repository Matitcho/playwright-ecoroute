import { test, expect } from '../../fixtures';
import { atPath, env } from '../../../utils/env';
import { INVALID_LOGIN } from '../../../test-data/auth';

test.describe('Authentication and session', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('TC-01 valid login leaves the login page', { tag: '@high' }, async ({ page, loginPage }) => {
    test.skip(!env.hasCredentials, 'needs a test account');
    await loginPage.login(env.email, env.password);
    await expect(page).not.toHaveURL(atPath(env.loginPath));
    await expect(loginPage.passwordInput).toBeHidden();
  });

  test('TC-02 wrong credentials show an error', { tag: '@high' }, async ({ page, loginPage }) => {
    await loginPage.login(INVALID_LOGIN.email, INVALID_LOGIN.password);
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(page).toHaveURL(atPath(env.loginPath));
  });

  test('TC-03 empty submit is rejected', { tag: '@medium' }, async ({ page, loginPage }) => {
    await loginPage.submitButton.click();
    await expect(loginPage.emailInput).toBeVisible();
    await expect(page).toHaveURL(atPath(env.loginPath));
  });

  test('TC-04 missing password is rejected', { tag: '@medium' }, async ({ page, loginPage }) => {
    await loginPage.emailInput.fill('some-user');
    await loginPage.submitButton.click();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(page).toHaveURL(atPath(env.loginPath));
  });

  test('TC-05 password field masks its input', { tag: '@medium' }, async ({ loginPage }) => {
    await loginPage.passwordInput.fill('secret-value');
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
  });

  test('TC-06 logout clears the session', { tag: '@high' }, async ({ page, loginPage, areas, welcome }) => {
    test.skip(!env.hasCredentials, 'needs a test account');
    // Logs in fresh so this test does not depend on any other test.
    await loginPage.login(env.email, env.password);
    await expect(page).not.toHaveURL(atPath(env.loginPath));
    await welcome.getStarted.click();
    await areas.logout.click();
    await expect(areas.logout).toBeHidden();
    await page.goto(env.importPath);
    await expect(page).toHaveURL(atPath(env.loginPath));
  });

  test('TC-07 welcome page requires login when signed out', { tag: '@high' }, async ({ page, loginPage, welcome }) => {
    await page.goto('/welcome');
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(welcome.getStarted).toBeHidden();
  });
});



