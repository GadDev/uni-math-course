import { expect, test } from '@playwright/test';

for (const locale of ['fr', 'en'] as const) {
  test(
    'L48 diagnoses entropy calculations (' + locale + ')',
    async ({ page }) => {
      const fr = locale === 'fr';
      await page.setViewportSize({ width: 320, height: 900 });
      await page.goto('/' + locale + '/lessons/L48/');
      await page.locator('[data-info-lesson="48"]').scrollIntoViewIfNeeded();
      const lab = page.locator('[data-entropy-diagnostic]');
      await expect(lab).toBeVisible();
      const input = lab.getByRole('textbox');
      const status = lab.getByRole('status');
      const check = lab.getByRole('button', {
        name: fr ? 'Vérifier cette étape' : 'Check this step',
      });
      const mode = lab.getByRole('combobox').first();
      const choice = lab.getByRole('combobox').last();

      async function number(value: string) {
        await input.fill(value);
        await input.press('Enter');
      }
      async function choose(value: string) {
        await choice.selectOption(value);
        await check.click();
      }

      await number('2');
      await expect(input).toHaveAttribute('aria-invalid', 'true');
      await expect(input).toBeFocused();
      await number('1');
      await choose('yes');
      await choose('10');
      await expect(status).toContainText('1/2');
      await choose('2');
      await number('1');
      await expect(status).toContainText(fr ? 'négatif' : 'negative');
      await number('-1');
      await number('-1');
      await expect(status).toContainText(fr ? 'signe' : 'sign');
      await number('1');
      await number('1/2');
      await expect(
        lab.locator('tbody tr').first().locator('td').last(),
      ).toHaveText(fr ? '0,5' : '0.5');
      await lab
        .getByRole('button', { name: fr ? 'Indice' : 'Hint', exact: true })
        .click();
      for (const value of [
        '-2',
        '2',
        '1/2',
        '-3',
        '3',
        '3/8',
        '-4',
        '4',
        '1/4',
        '-4',
        '4',
        '1/4',
      ])
        await number(value);
      await choose('bits');
      await number('15/8');
      await choose('bits');
      await expect(status).toContainText(fr ? 'moyenne' : 'mean');
      await choose('per-symbol');
      await number('17/8');
      await choose('per-symbol');
      await number('16');
      await choose('bits');
      await expect(lab.locator('[data-entropy-complete]')).toContainText(
        fr ? 'avec aide' : 'with help',
      );

      await mode.selectOption('2');
      await number('1');
      await choose('yes');
      await choose('2');
      await choose('0');
      await expect(status).toContainText(fr ? 'zéro' : 'zero');
      await choose('undefined');
      await choose('undefined');
      await number('0');
      for (const value of ['0', '0', '0']) await number(value);
      await choose('bits');
      await number('0');
      await choose('per-symbol');
      await number('1');
      await choose('per-symbol');
      await number('2');
      await choose('bits');
      await expect(lab.locator('[data-entropy-complete]')).toBeVisible();

      await mode.selectOption('4');
      await number('1');
      await choose('yes');
      await expect(lab.locator('[data-entropy-complete]')).toHaveCount(0);
      await choose('no');
      await expect(lab.locator('[data-entropy-complete]')).toContainText(
        fr ? 'invalide' : 'Invalid',
      );
      await mode.selectOption('5');
      await number('1');
      await choose('yes');
      await choose('2');
      for (let i = 0; i < 3; i++) {
        await number('-1.5850');
        await number('1.5850');
        await number('0.5283');
      }
      await choose('bits');
      await number('1.5849');
      await expect(input).toHaveAttribute('aria-invalid', 'true');
      await number('1.5850');
      await choose('per-symbol');
      await number('2');
      await choose('per-symbol');
      await number('8');
      await choose('bits');
      await expect(lab.locator('[data-entropy-complete]')).toBeVisible();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(320);
      await page.emulateMedia({ media: 'print' });
      await expect(lab).toBeHidden();
    },
  );
}
