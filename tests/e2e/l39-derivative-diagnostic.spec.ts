import { expect, test } from '@playwright/test';

for (const locale of ['fr', 'en'] as const) {
  test(
    'L39 diagnoses the first submitted error and accepts alternatives (' +
      locale +
      ')',
    async ({ page }) => {
      const fr = locale === 'fr';
      await page.setViewportSize({ width: 320, height: 900 });
      await page.goto('/' + locale + '/lessons/L39/');
      const lab = page.locator('[data-derivative-diagnostic]');
      await lab.scrollIntoViewIfNeeded();
      const field = lab.getByRole('textbox');
      const status = lab.getByRole('status');
      const complete = lab.locator('[data-derivative-complete]');
      await expect(field).toBeVisible();

      async function submit(value: string) {
        await field.fill(value);
        await field.press('Enter');
      }

      await submit('4x^4');
      await expect(field).toHaveAttribute('aria-invalid', 'true');
      await expect(field).toBeFocused();
      await expect(status).toContainText(fr ? 'exposant' : 'exponent');
      await expect(complete).toHaveCount(0);
      await submit('4x^3');
      await submit('4x^3');
      await expect(status).toContainText(fr ? 'facteur' : 'factor');
      await expect(lab.locator('li')).toHaveCount(1);

      await lab.getByRole('combobox').first().selectOption('1');
      await lab.getByRole('combobox').last().selectOption('1');
      await submit('x^2(2x+1)');
      await expect(complete).toHaveCount(0);
      await submit('2x^3+x^2');
      await submit('2x(3x+1)');
      await expect(complete).toBeVisible();

      await lab.getByRole('combobox').first().selectOption('3');
      await submit('2');
      await submit('3(2x-3)^2');
      await submit('3(2x-3)^2');
      await expect(status).toContainText(fr ? 'intérieure' : 'inner');
      await expect(complete).toHaveCount(0);
      await lab
        .getByRole('button', { name: fr ? 'Indice' : 'Hint', exact: true })
        .click();
      await submit('24x^2-72x+54');
      await expect(complete).toContainText(fr ? 'avec aide' : 'with help');

      await lab.getByRole('combobox').first().selectOption('4');
      await submit('R');
      await expect(field).toHaveAttribute('aria-invalid', 'true');
      await submit('x!=3');
      await submit('x+3');
      await submit('1');
      await submit('R');
      await expect(complete).toHaveCount(0);
      await submit('x≠3');
      await expect(complete).toContainText('x ≠ 3');

      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(320);
      await page.emulateMedia({ media: 'print' });
      await expect(lab).toBeHidden();
    },
  );
}
