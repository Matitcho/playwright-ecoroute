import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { AreasPage } from '../../pages/areas.page';
import { WelcomePage } from '../../pages/welcome.page';

type Fixtures = { loginPage: LoginPage; areas: AreasPage; welcome: WelcomePage };

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  areas: async ({ page }, use) => use(new AreasPage(page)),
  welcome: async ({ page }, use) => use(new WelcomePage(page)),
});

export { expect };
