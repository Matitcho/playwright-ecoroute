import type { Page, Route } from '@playwright/test';

/**
 * Intercepts only fetch/XHR requests that match, and counts the hits.
 * Tests must assert `hits() > 0`, otherwise a wrong pattern would give a false pass.
 */
export async function intercept(
  page: Page,
  matches: (url: string, method: string) => boolean,
  handle: (route: Route) => Promise<void>,
) {
  let count = 0;
  await page.route('**/*', async (route) => {
    const req = route.request();
    const isApi = ['fetch', 'xhr'].includes(req.resourceType());
    if (isApi && matches(req.url(), req.method())) {
      count += 1;
      await handle(route);
    } else {
      await route.fallback();
    }
  });
  return { hits: () => count };
}

export const isWrite = (method: string) => ['POST', 'PUT', 'PATCH', 'DELETE'].includes(method);
