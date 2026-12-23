import { test, expect } from '../../fixtures';
import { atPath, env } from '../../../utils/env';
import { intercept, isWrite } from '../../../utils/network';

test.describe('Login API failure', () => {
  test('TC-58 server error 500 keeps the user on login', { tag: '@high' }, async ({ page, loginPage }) => {
    await loginPage.goto();
    const api = await intercept(page, (_url, method) => isWrite(method),
      (route) => route.fulfill({ status: 500, json: { message: 'mocked' } }));
    await loginPage.login('some-user', 'some-password');
    await expect.poll(api.hits).toBeGreaterThan(0);
    await expect(loginPage.submitButton).toBeEnabled();
    await expect(page).toHaveURL(atPath(env.loginPath));
  });
});
