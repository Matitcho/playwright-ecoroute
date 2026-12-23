import type { Locator, Page } from '@playwright/test';
import { env } from '../utils/env';

export class LoginPage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;

  constructor(readonly page: Page) {
    this.emailInput = page.getByRole('textbox', { name: 'Username' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.submitButton = page.getByRole('button', { name: /^(log ?in|sign ?in)/i }).first();
    this.errorMessage = page.getByRole('alert')
      .or(page.getByText(/invalid|incorrect|wrong|not found|failed/i)).first();
  }

  async goto() {
    await this.page.goto(env.loginPath);
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}

