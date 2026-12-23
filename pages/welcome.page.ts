import type { Locator, Page } from '@playwright/test';

export class WelcomePage {
  readonly title: Locator;
  readonly tagline: Locator;
  readonly processHeading: Locator;
  readonly getStarted: Locator;

  constructor(readonly page: Page) {
    this.title = page.getByText('EcoRoute AI', { exact: true }).first();
    this.tagline = page.getByRole('heading', { name: /Waste collection,\s*made smarter/i });
    this.processHeading = page.getByText('How EcoRoute works');
    this.getStarted = page.getByRole('button', { name: /Get Started/ })
      .or(page.getByRole('link', { name: /Get Started/ }));
  }

  async goto() {
  await this.page.goto('/welcome');
}
}
