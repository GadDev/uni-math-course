import { expect, test, type Page } from '@playwright/test';

const targets = [
  {
    route: 'lessons/L29/',
    selector: '[data-geometry-lab="slope"]',
    module: 'GeometryLab',
  },
  {
    route: 'lessons/L38/',
    selector: '[data-l38-explorer="secant"]',
    module: 'DerivativeExplorer',
  },
  {
    route: 'chapters/C04/lzw/',
    selector: '[data-testid="lzw-input"]',
    module: 'LzwWorkshop',
  },
] as const;

type Target = (typeof targets)[number];

async function exercise(page: Page, target: Target) {
  const activity = page.locator(target.selector);
  await expect(activity).toHaveCount(1);
  await activity.scrollIntoViewIfNeeded();
  const island = activity.locator('xpath=ancestor::astro-island[1]');
  await expect(island).toHaveCount(1);
  await expect
    .poll(() => island.getAttribute('ssr'), { timeout: 15_000 })
    .toBeNull();
  if (target.module === 'GeometryLab') {
    const slider = activity.locator('input[type="range"]').first();
    await expect(slider).toBeVisible();
    await slider.focus();
    const before = await slider.inputValue();
    await slider.press('ArrowRight');
    await expect(slider).not.toHaveValue(before);
    await activity.getByRole('button', { name: /Réinitialiser|Reset/ }).click();
    await expect(slider).toHaveValue('2');
  } else if (target.module === 'DerivativeExplorer') {
    await activity.locator('[data-h="0.1"]').click();
    await expect(activity.locator('[data-secant-value]')).toHaveText(/1[.,]05/);
    const slider = activity.locator('[data-control="h"]');
    await slider.focus();
    const before = await slider.inputValue();
    await slider.press('ArrowLeft');
    await expect(slider).not.toHaveValue(before);
  } else {
    const next = page.getByRole('button', {
      name: /^(Étape suivante|Next step)$/,
    });
    const output = page.getByTestId('lzw-output');
    await expect(output).toHaveText('—');
    await next.focus();
    await next.press('Enter');
    await expect(output).toHaveText('2');
    await page.getByRole('button', { name: /^(Recommencer|Restart)$/ }).click();
    await expect(output).toHaveText('—');
  }
}

// Opt-in characterization: failure states are observations, not permanent UX
// contracts. The existing interaction suites remain the normal CI gate.
test.describe('public activity loading investigation', () => {
  test.skip(
    process.env.ACTIVITY_DIAGNOSTICS !== '1',
    'Run explicitly with ACTIVITY_DIAGNOSTICS=1; see investigation notes.',
  );
  test.use({ serviceWorkers: 'block' });

  for (const locale of ['fr', 'en']) {
    for (const target of targets) {
      const path = '/' + locale + '/' + target.route;

      test(`${locale} ${target.module}: normal load and reload`, async ({
        page,
      }) => {
        await page.goto(path);
        await exercise(page, target);
        await page.reload();
        await exercise(page, target);
      });

      for (const mode of ['delay', 'abort'] as const) {
        test(`${locale} ${target.module}: ${mode} component asset`, async ({
          page,
          browser,
          request,
        }, testInfo) => {
          // Discover the emitted module from this build, not a pinned hash.
          const response = await request.get(path);
          expect(response.ok()).toBe(true);
          const html = await response.text();
          const urls = [
            ...new Set(
              [...html.matchAll(/component-url="([^"]+)"/g)]
                .map((match) => new URL(match[1]!, response.url()))
                .filter((url) =>
                  url.pathname
                    .split('/')
                    .at(-1)
                    ?.startsWith(target.module + '.'),
                )
                .map((url) => url.pathname),
            ),
          ];
          expect(urls, 'Expected one emitted component module').toHaveLength(1);
          const asset = urls[0]!;
          const events: string[] = [];
          let intercepted = 0;
          let failed = 0;
          page.on('pageerror', (error) =>
            events.push('pageerror: ' + error.message),
          );
          page.on('requestfailed', (req) => {
            if (new URL(req.url()).pathname === asset) {
              failed++;
              events.push(
                'component request failed: ' + req.failure()?.errorText,
              );
            }
          });
          let release = () => {};
          const gate = new Promise<void>((resolve) => {
            release = resolve;
          });
          const matches = (url: URL) => url.pathname === asset;
          await page.route(matches, async (route) => {
            intercepted++;
            if (mode === 'abort') await route.abort('failed');
            else {
              await gate;
              await route.continue();
            }
          });
          try {
            await page.goto(path, { waitUntil: 'commit' });
            const activity = page.locator(target.selector);
            await activity.scrollIntoViewIfNeeded();
            await expect.poll(() => intercepted).toBeGreaterThan(0);
            if (mode === 'abort')
              await expect.poll(() => failed).toBeGreaterThan(0);
            const island = activity.locator('xpath=ancestor::astro-island[1]');
            await expect(island).toHaveAttribute('ssr', '');
            if (target.module !== 'LzwWorkshop') {
              await expect(
                activity.locator('[data-static-note]'),
              ).toBeVisible();
              await expect(activity.locator('fieldset')).toBeHidden();
            } else {
              await expect(page.getByTestId('lzw-output')).toHaveText('—');
            }
            events.push('server-rendered activity retained before hydration');
            release();
            if (mode === 'abort') {
              await page.unroute(matches);
              await page.reload();
            }
            await exercise(page, target);
            events.push('interaction verified after ' + mode);
          } finally {
            release();
            await testInfo.attach('activity-observation', {
              contentType: 'application/json',
              body: JSON.stringify(
                {
                  path,
                  mode,
                  browser: browser.version(),
                  viewport: page.viewportSize(),
                  serviceWorkers: 'blocked',
                  asset,
                  intercepted,
                  failed,
                  events,
                },
                null,
                2,
              ),
            });
          }
        });
      }
    }

    test(`${locale} L29: chapter link, anchor, history and reload`, async ({
      page,
    }) => {
      const target = targets[0];
      const path = '/' + locale + '/' + target.route;
      await page.goto('/' + locale + '/chapters/C02/');
      await page
        .locator('.programme-part a[href="' + path + '"]')
        .first()
        .click();
      await exercise(page, target);
      const heading = page.getByRole('heading', {
        name:
          locale === 'fr'
            ? '3. Calculer — Une opération à la fois'
            : '3. Calculate — One operation at a time',
        exact: true,
      });
      const anchor = await heading.getAttribute('id');
      expect(anchor).toBeTruthy();
      await page.goto(path + '#' + anchor);
      await exercise(page, target);
      await page
        .locator('.lesson-next a[href="/' + locale + '/lessons/L30/"]')
        .click();
      await page.goBack();
      await exercise(page, target);
      await page.goForward();
      await expect(page).toHaveURL(/\/lessons\/L30\//);
      await page.goBack();
      await page.reload();
      await exercise(page, target);
    });
  }
});
