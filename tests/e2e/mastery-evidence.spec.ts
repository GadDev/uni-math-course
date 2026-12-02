import { test, expect, type BrowserContext } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import { selectedL05Exercises, selectedL05Version } from './released-bank';

const app = 'http://127.0.0.1:4321';
const fixture = 'http://127.0.0.1:54329';

async function identify(context: BrowserContext) {
  const issued = await (
    await context.request.post(fixture + '/__fixture/session', { data: {} })
  ).json();
  await context.addCookies([
    {
      name: issued.cookieName,
      value: issued.cookieValue,
      url: app,
      httpOnly: true,
      sameSite: 'Lax',
    },
    { name: 'um-session', value: '1', url: app },
  ]);
  return issued.session.user.id as string;
}

for (const locale of ['fr', 'en'] as const) {
  test(
    'private mastery evidence separates reading, hints and first successes (' +
      locale +
      ')',
    async ({ page, context }) => {
      const owner = await identify(context);
      const fr = locale === 'fr';
      await page.setViewportSize({ width: 320, height: 900 });
      const complete = await context.request.post('/api/lesson-completions/', {
        headers: { Origin: app },
        data: { expectedLearnerId: owner, lessonId: 'L05', completed: true },
      });
      expect(complete.ok()).toBe(true);
      await page.goto('/' + locale + '/progress/');
      const panel = page.locator('[data-mastery-panel]');
      const objective = panel.locator('[data-mastery-objective="L05-O02"]');
      await expect(panel.locator('[data-evidence-reading]')).toHaveText(
        /^1\s*\/\s*\d+$/,
      );
      await expect(objective).toHaveAttribute('data-mastery-status', 'unknown');
      const exercise = selectedL05Exercises.find(
        (e: { id: string }) => e.id === 'L05-E02',
      )!;
      const body = {
        expectedLearnerId: owner,
        submissionId: randomUUID(),
        exerciseId: exercise.id,
        version: selectedL05Version,
        locale,
        hintUsed: true,
        response: { cells: exercise.answer },
      };
      const submit = (data: typeof body) =>
        context.request.post('/api/attempts/', {
          headers: { Origin: app },
          data,
        });
      expect((await submit(body)).status()).toBe(201);
      expect((await submit(body)).status()).toBe(200);
      expect(
        (
          await submit({ ...body, submissionId: randomUUID(), hintUsed: false })
        ).status(),
      ).toBe(201);
      const next = selectedL05Exercises.find(
        (e: { id: string }) => e.id === 'L05-E14',
      )!;
      expect(
        (
          await submit({
            ...body,
            exerciseId: next.id,
            submissionId: randomUUID(),
            hintUsed: false,
            response: { cells: next.answer },
          })
        ).status(),
      ).toBe(201);
      await page.reload();
      await expect(panel.locator('[data-evidence-assisted]')).toHaveText('1');
      await expect(panel.locator('[data-evidence-repeat]')).toHaveText('1');
      await expect(panel.locator('[data-evidence-independent]')).toHaveText(
        '1',
      );
      await expect(panel.locator('[data-evidence-written]')).toHaveText(
        fr ? 'Non enregistré' : 'Not saved',
      );
      await expect(objective).toHaveAttribute(
        'data-mastery-status',
        'awaiting-repeat',
      );
      await expect(objective.locator('[data-mastery-wait]')).toBeVisible();
      await expect(objective.getByRole('link')).toHaveCount(0);
      // The panel itself must fit; the page hero overflows at 320px
      // independently of this panel.
      const fits = await panel.evaluate((element) => {
        const right = element.getBoundingClientRect().right;
        const widest = Math.max(
          ...[...element.querySelectorAll('*')].map(
            (child) => child.getBoundingClientRect().right,
          ),
        );
        return {
          right,
          widest,
          overflow: element.scrollWidth - element.clientWidth,
        };
      });
      expect(fits.right).toBeLessThanOrEqual(320);
      expect(fits.widest).toBeLessThanOrEqual(320);
      expect(fits.overflow).toBeLessThanOrEqual(0);
      await identify(context);
      await page.reload();
      await expect(panel.locator('[data-evidence-assisted]')).toHaveText('0');
      await expect(panel.locator('[data-evidence-independent]')).toHaveText(
        '0',
      );
      await expect(objective).toHaveAttribute('data-mastery-status', 'unknown');
    },
  );
}
