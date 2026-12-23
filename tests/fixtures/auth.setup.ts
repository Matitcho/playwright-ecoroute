import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { test as setup, expect } from './index';
import { AUTH_FILE, SETUP_AUTH_FILE, atPath, env } from '../../utils/env';

const accounts = [
  { name: 'main', file: AUTH_FILE, creds: () => [env.email, env.password] },
  { name: 'new (setup step 1)', file: SETUP_AUTH_FILE, creds: () => [env.setupEmail, env.setupPassword] },
];

for (const { name, file, creds } of accounts) {
  setup(`authenticate ${name} account`, async ({ page, loginPage }) => {
    const [email, password] = creds();
    if (!email || !password) {
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, JSON.stringify({ cookies: [], origins: [] }));
      setup.skip(true, `no credentials for the ${name} account`);
    }
    await loginPage.goto();
    await loginPage.login(email, password);
    await expect(page).not.toHaveURL(atPath(env.loginPath));
    await page.context().storageState({ path: file, indexedDB: true });
  });
}
