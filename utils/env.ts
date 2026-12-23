/** Values are read lazily so that .env.test is already loaded when they are used. */
export const AUTH_FILE = 'playwright/.auth/user.json';
export const SETUP_AUTH_FILE = 'playwright/.auth/setup-user.json';

export const env = {
  get email() { return process.env.TEST_USER_EMAIL ?? ''; },
  get password() { return process.env.TEST_USER_PASSWORD ?? ''; },
  get hasCredentials() { return Boolean(this.email && this.password); },
  get loginPath() { return process.env.LOGIN_PATH || '/login'; },
  get importPath() { return process.env.IMPORT_PATH || '/dashboard'; },
  get setupPath() { return process.env.SETUP_PATH || '/setup'; },
  get setupEmail() { return process.env.SETUP_USER_EMAIL ?? ''; },
  get setupPassword() { return process.env.SETUP_USER_PASSWORD ?? ''; },
  get hasSetupAccount() { return Boolean(this.setupEmail && this.setupPassword); },
};

/** Matches a URL whose pathname is exactly `path`. */
export const atPath = (path: string) => (url: URL) =>
  url.pathname.replace(/\/$/, '') === path.replace(/\/$/, '');
