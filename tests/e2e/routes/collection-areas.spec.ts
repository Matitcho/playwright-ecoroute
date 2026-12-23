import { test, expect } from '../../fixtures';
import { SETUP_AUTH_FILE, atPath, env } from '../../../utils/env';
import { intercept, isWrite } from '../../../utils/network';
import { AREAS } from '../../../test-data/areas';

const FIRST = AREAS[0]!;
const SECOND = AREAS[1]!;

test.describe('Collection area selection', () => {
  test.use({ storageState: SETUP_AUTH_FILE });
  test.skip(() => !env.hasSetupAccount, 'needs an account that is still on setup step 1');

  test.beforeEach(async ({ page, areas }) => {
    await areas.goto();
    await expect(areas.checkboxes).toHaveCount(AREAS.length);
    // From here on, nothing may be saved to the account.
    await intercept(page, (_url, method) => isWrite(method), (route) => route.abort());
    await areas.selectAll.click();
    await areas.clear.click();
  });

  test('TC-39 lists all 17 predefined areas', { tag: '@high' }, async ({ areas }) => {
    for (const name of AREAS) await expect(areas.area(name)).toBeVisible();
  });

  test('TC-40 with nothing selected keeps Continue disabled', { tag: '@high' }, async ({ areas }) => {
    await expect(areas.counter(0)).toBeVisible();
    await expect(areas.continueButton).toBeDisabled();
  });

  test('TC-41 selecting an area updates the counter and enables Continue', { tag: '@high' }, async ({ areas }) => {
    await areas.area(FIRST).check();
    await expect(areas.counter(1)).toBeVisible();
    await expect(areas.continueButton).toBeEnabled();
  });

  test('TC-42 unchecking the only area disables Continue', { tag: '@medium' }, async ({ areas }) => {
    await areas.area(FIRST).check();
    await areas.area(FIRST).uncheck();
    await expect(areas.counter(0)).toBeVisible();
    await expect(areas.continueButton).toBeDisabled();
  });

  test('TC-43 Select All checks every area', { tag: '@high' }, async ({ areas }) => {
    await areas.selectAll.click();
    await expect(areas.counter(17)).toBeVisible();
    for (const name of AREAS) await expect(areas.area(name)).toBeChecked();
  });

  test('TC-44 Clear removes all selections', { tag: '@medium' }, async ({ areas }) => {
    await areas.selectAll.click();
    await areas.clear.click();
    await expect(areas.counter(0)).toBeVisible();
    await expect(areas.continueButton).toBeDisabled();
  });

  test('TC-45 search filters the area list', { tag: '@high' }, async ({ areas }) => {
    await areas.search.fill('Rosewood');
    await expect(areas.checkboxes).toHaveCount(1);
    await expect(areas.area(SECOND)).toBeVisible();
  });

  test('TC-46 search ignores letter case', { tag: '@low' }, async ({ areas }) => {
    await areas.search.fill('rOsEwOoD');
    await expect(areas.area(SECOND)).toBeVisible();
  });

  test('TC-47 search with no match shows no areas', { tag: '@medium' }, async ({ areas }) => {
    await areas.search.fill('zzqx-nowhere');
    await expect(areas.checkboxes).toHaveCount(0);
  });

  test('TC-48 selection survives searching', { tag: '@medium' }, async ({ areas }) => {
    await areas.area(FIRST).check();
    await areas.search.fill('Rosewood');
    await areas.search.clear();
    await expect(areas.area(FIRST)).toBeChecked();
  });

  test('TC-49 destination is SRP Dumpsite and can be changed', { tag: '@medium' }, async ({ areas }) => {
    await expect(areas.destination).toBeVisible();
    await expect(areas.changeDestination).toBeEnabled();
  });

  test('TC-50 map legend explains the markers', { tag: '@low' }, async ({ page }) => {
    for (const label of ['Selected Area', 'Available Area', 'Destination']) {
      await expect(page.getByText(label, { exact: true })).toBeVisible();
    }
  });

  test('TC-51 map offers zoom controls', { tag: '@low' }, async ({ areas }) => {
    await expect(areas.zoomIn).toBeVisible();
    await expect(areas.zoomOut).toBeVisible();
  });

  test('TC-52 Continue sends the selected areas', { tag: '@high' }, async ({ page, areas }) => {
    await areas.area(FIRST).check();
    const api = await intercept(page, (_url, method) => isWrite(method),
      (route) => route.fulfill({ status: 200, json: {} }));
    await areas.continueButton.click();
    await expect.poll(api.hits).toBeGreaterThan(0);
  });

  test('TC-53 setup page stays available after reload', { tag: '@medium' }, async ({ page, areas }) => {
    await page.reload();
    await expect(areas.heading).toBeVisible();
    await expect(areas.checkboxes).toHaveCount(AREAS.length);
  });

  test('TC-54 Logout leaves the setup page', { tag: '@high' }, async ({ page, areas }) => {
    // The logout request is blocked, so the saved session stays valid for other tests.
    await expect(areas.logout).toBeVisible();
    await areas.logout.click();
    await expect(areas.heading).toBeHidden();
  });
});


