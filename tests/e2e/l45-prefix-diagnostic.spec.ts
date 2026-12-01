import { expect, test } from '@playwright/test';

for (const locale of ['fr', 'en'] as const) {
  test('L45 prefix diagnostic (' + locale + ')', async ({ page }) => {
    const fr = locale === 'fr';
    await page.setViewportSize({ width: 320, height: 900 });
    await page.goto('/' + locale + '/lessons/L45/');
    await page.locator('[data-info-lesson="45"]').scrollIntoViewIfNeeded();
    const lab = page.locator('[data-prefix-diagnostic]');
    await expect(lab).toBeAttached();
    await lab.scrollIntoViewIfNeeded();
    const input = lab.getByRole('textbox');
    const status = lab.getByRole('status');
    await expect(input).toBeVisible();

    async function submit(value: string) {
      await input.fill(value);
      await input.press('Enter');
    }

    await submit('0');
    await submit('01');
    await expect(input).toBeFocused();
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(status).toContainText('x → 0');
    await expect(lab.locator('.info-words code')).toHaveCount(1);
    await submit('10');
    await submit('110');
    await submit('110');
    await expect(status).toContainText('z → 110');
    await submit('111');
    await expect(lab.locator('[data-prefix-complete]')).toBeVisible();

    const mode = lab.getByRole('combobox').first();
    await mode.selectOption('1');
    const check = lab.getByRole('button', {
      name: fr ? 'Vérifier cette étape' : 'Check this step',
    });
    const choice = lab.getByRole('combobox').last();
    for (const value of ['no', 'no']) {
      await choice.selectOption(value);
      await check.click();
    }
    await submit('z/z');
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await submit('yx/z');
    await expect(lab.locator('[data-prefix-complete]')).toBeVisible();
    await mode.selectOption('2');
    for (const value of ['no', 'yes', 'sample']) {
      await choice.selectOption(value);
      await check.click();
    }
    await expect(lab.locator('[data-prefix-complete]')).toHaveCount(0);
    await choice.selectOption('ones');
    await check.click();
    await expect(lab.locator('[data-prefix-complete]')).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(320);
    await page.emulateMedia({ media: 'print' });
    await expect(lab).toBeHidden();
  });
}
