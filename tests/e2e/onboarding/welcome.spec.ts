import { test, expect } from '../../fixtures';

test.describe('Welcome page', () => {
  test.beforeEach(async ({ welcome }) => {
    await welcome.goto();
  });

  test('TC-34 shows the product name and tagline', { tag: '@medium' }, async ({ welcome }) => {
    await expect(welcome.title).toBeVisible();
    await expect(welcome.tagline).toBeVisible();
  });

  test('TC-35 explains the four process steps', { tag: '@low' }, async ({ page, welcome }) => {
    await expect(welcome.processHeading).toBeVisible();
    for (const text of ['Collection data is organized', 'AI predicts future waste',
      'Routes are planned efficiently', 'Collectors know what to do next']) {
      await expect(page.getByText(text)).toBeVisible();
    }
  });

  test('TC-36 Get Started leaves the welcome page', { tag: '@high' }, async ({ welcome }) => {
    await welcome.getStarted.click();
    await expect(welcome.tagline).toBeHidden();
  });

  test('TC-37 Get Started is reachable on a mobile screen', { tag: '@medium' }, async ({ page, welcome }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await welcome.getStarted.scrollIntoViewIfNeeded();
    await expect(welcome.getStarted).toBeInViewport();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth))
      .toBeLessThanOrEqual(1);
  });

  test('TC-38 Get Started is visible on desktop', { tag: '@low' }, async ({ page, welcome }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await expect(welcome.getStarted).toBeInViewport();
  });
});
