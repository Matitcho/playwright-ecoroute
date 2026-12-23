// Captures the real screens so page objects and .env.test can be corrected.
// Run: npm run discover, log in by hand, visit each page, press Enter on each one, type q to finish.
import { chromium } from '@playwright/test';
import { mkdirSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';
import { config } from 'dotenv';

config({ path: '.env.test', quiet: true });
mkdirSync('discovery', { recursive: true });
const browser = await chromium.launch({ headless: false });
const page = await browser.newPage();
const requests = new Set();
page.on('request', (r) => {
  if (['fetch', 'xhr'].includes(r.resourceType())) requests.add(`${r.method()} ${r.url().split('?')[0]}`);
});
await page.goto(process.env.BASE_URL || 'https://ecorouteai.com');
const rl = createInterface({ input: process.stdin, output: process.stdout });
for (let n = 1; ; n++) {
  if ((await rl.question('Open a screen, then press Enter (q to finish): ')) === 'q') break;
  const snapshot = await page.locator('body').ariaSnapshot();
  writeFileSync(`discovery/screen-${n}.txt`, `${page.url().split(/[?#]/)[0]}\n\n${snapshot}\n`);
  await page.screenshot({ path: `discovery/screen-${n}.png`, fullPage: true });
}
writeFileSync('discovery/requests.txt', [...requests].join('\n'));
rl.close();
await browser.close();
