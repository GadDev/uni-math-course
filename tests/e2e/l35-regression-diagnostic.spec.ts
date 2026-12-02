import { expect, test } from '@playwright/test';

for (const locale of ['fr', 'en'] as const) {
  test(`L35 diagnoses intermediate calculations (${locale})`, async ({
    page,
  }) => {
    const fr = locale === 'fr';
    await page.setViewportSize({ width: 320, height: 900 });
    await page.goto(`/${locale}/lessons/L35/`);
    const lab = page.locator('[data-regression-diagnostic]');
    await lab.scrollIntoViewIfNeeded();
    const field = lab.getByRole('textbox');
    const status = lab.getByRole('status');
    await expect(field).toBeVisible();

    async function submit(value: string) {
      await field.fill(value);
      await field.press('Enter');
    }

    await submit('3');
    await expect(field).toBeFocused();
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(status).toContainText(fr ? 'divisez' : 'divide');
    await expect(lab.locator('tbody td').nth(2)).toHaveText('—');
    await submit('2');
    await submit('3,67');
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await submit('22/6');
    await submit('1');
    await expect(status).toContainText(fr ? 'signe' : 'sign');
    await submit('-1');
    await submit('-5/3');
    await submit('1');
    await submit('5/3');
    await expect(lab.locator('tbody td').nth(5)).toHaveText('5/3');
    await lab
      .getByRole('button', { name: fr ? 'Indice' : 'Hint', exact: true })
      .click();
    await expect(lab.locator('[data-regression-complete]')).toHaveCount(0);
    for (const value of [
      '0',
      '4/3',
      '0',
      '0',
      '1',
      '1/3',
      '1',
      '1/3',
      '2',
      '2',
      '1',
      '5/3',
      '11/3',
      '-2/3',
      '4/3',
      '-2/3',
      '8/3',
      '17/3',
    ])
      await submit(value);
    await expect(lab.locator('[data-regression-complete]')).toContainText(
      fr ? 'avec aide' : 'with help',
    );
    await lab.getByRole('combobox').selectOption('3');
    await expect(lab.locator('[data-regression-complete]')).toHaveCount(0);
    for (const value of [
      '2',
      '3',
      '0',
      '-2',
      '0',
      '0',
      '0',
      '0',
      '0',
      '0',
      '0',
      '2',
      '0',
      '0',
      '0',
      '0',
    ])
      await submit(value);
    await submit('0');
    await expect(status).toContainText('Sxx = 0');
    for (const value of ['non unique', '1', '3', '-2', '0', '2', '8', '3'])
      await submit(value);
    await expect(lab.locator('[data-regression-complete]')).toContainText(
      '2m + p = 3',
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(320);
    await page.emulateMedia({ media: 'print' });
    await expect(lab).toBeHidden();
  });
}
