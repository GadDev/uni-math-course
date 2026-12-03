import { expect, test } from '@playwright/test';

for (const locale of ['fr', 'en'] as const) {
  test(
    'written rubric is local self-review (' + locale + ')',
    async ({ page }) => {
      const fr = locale === 'fr';
      await page.setViewportSize({ width: 320, height: 900 });
      await page.goto('/' + locale + '/lessons/L05/');
      const review = page.locator('[data-written-review]');
      const reveal = review.locator('summary').first();
      const selects = review.locator('select');
      const status = review.getByRole('status');
      await expect(selects.first()).toBeHidden();
      await expect(review.locator('[data-review-example]')).toBeHidden();
      await reveal.focus();
      await page.keyboard.press('Enter');
      await expect(selects.first()).toBeVisible();
      await selects.nth(1).selectOption('revise');
      await expect(status).toContainText(fr ? 'À examiner' : 'Next criterion');
      await selects.first().selectOption('met');
      await expect(status).toContainText(fr ? 'À retravailler' : 'To revise');
      for (const select of await selects.all()) {
        await select.selectOption('met');
      }
      await expect(status).toContainText(
        fr ? 'Ce n’est pas une validation' : 'not automatic proof validation',
      );
      await expect(review.locator('[data-review-example]')).toBeHidden();
      await review.locator('summary').last().click();
      await expect(review.locator('[data-review-example]')).toBeVisible();
      await review
        .getByRole('button', {
          name: fr ? 'Réinitialiser mes choix' : 'Reset my choices',
        })
        .click();
      await expect(selects.first()).toHaveValue('unreviewed');
      await expect(status).toContainText(fr ? 'À examiner' : 'Next criterion');
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(320);
      await page.emulateMedia({ media: 'print' });
      await expect(review).toBeHidden();
      await page.emulateMedia({ media: 'screen' });
      await page.reload();
      await expect(selects.first()).toHaveValue('unreviewed');
      for (const lesson of ['L06', 'L12', 'L17', 'L45', 'L53']) {
        await page.goto('/' + locale + '/lessons/' + lesson + '/');
        await expect(review).toHaveCount(1);
        await expect(review.locator('summary').first()).toBeVisible();
      }
      await page.goto('/' + locale + '/lessons/L01/');
      await expect(review).toHaveCount(0);
    },
  );
}
