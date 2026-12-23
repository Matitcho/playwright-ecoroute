import type { Locator, Page } from '@playwright/test';
import { env } from '../utils/env';

/** Account setup, step 1: Choose Talamban Collection Areas. */
export class AreasPage {
  readonly heading: Locator;
  readonly checkboxes: Locator;
  readonly search: Locator;
  readonly selectAll: Locator;
  readonly clear: Locator;
  readonly continueButton: Locator;
  readonly logout: Locator;
  readonly destination: Locator;
  readonly changeDestination: Locator;
  readonly zoomIn: Locator;
  readonly zoomOut: Locator;

  constructor(readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Choose Talamban Collection Areas' });
    this.checkboxes = page.getByRole('checkbox');
    this.search = page.getByPlaceholder('Search collection areas...');
    this.selectAll = page.getByRole('button', { name: 'Select All' });
    this.clear = page.getByRole('button', { name: 'Clear', exact: true });
    this.continueButton = page.getByRole('button', { name: 'Continue', exact: true });
    this.logout = page.getByRole('button', { name: 'Logout' });
    this.destination = page.getByText('SRP Dumpsite');
    this.changeDestination = page.getByRole('button', { name: 'Change' });
    this.zoomIn = page.getByRole('button', { name: /zoom in|^\+$/i });
    this.zoomOut = page.getByRole('button', { name: /zoom out|^[-−]$/i });
  }

  area(name: string): Locator {
    return this.page.getByRole('checkbox', { name });
  }

  counter(n: number): Locator {
    return this.page.getByText(`${n} / 17 selected`);
  }

  async goto() {
    await this.page.goto('/welcome');
    await this.page.getByRole('button', { name: 'Get Started' }).click();
  }
}

