import { expect, test } from '@playwright/test';

for (const locale of ['fr', 'en'] as const) {
  test(`L24 diagnoses equivalent steps and accepts alternative paths (${locale})`, async ({
    page,
  }) => {
    const fr = locale === 'fr';
    await page.setViewportSize({ width: 320, height: 900 });
    await page.goto(`/${locale}/lessons/L24/`);
    const lab = page.locator('[data-equation-diagnostic]');
    await lab.scrollIntoViewIfNeeded();
    const input = lab.getByRole('textbox');
    const status = lab.getByRole('status');
    await expect(input).toBeVisible();
    await input.fill('2x=8');
    await input.press('Enter');
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(input).toBeFocused();
    await expect(status).toContainText(fr ? 'solutions' : 'solution set');
    await expect(lab.locator('li')).toHaveCount(0);
    for (const step of ['4x=2x+7', '7=2x', '3,5=x']) {
      await input.fill(step);
      await input.press('Enter');
    }
    await expect(lab.locator('[data-equation-complete]')).toContainText(
      fr ? 'avec aide' : 'with help',
    );
    await lab.getByRole('combobox').selectOption('1');
    await input.fill('x>=-2');
    await input.press('Enter');
    await expect(status).toContainText(fr ? 'sens' : 'direction');
    await input.fill('x<-2');
    await input.press('Enter');
    await expect(status).toContainText(fr ? 'borne' : 'boundary');
    await lab
      .getByRole('button', {
        name: fr ? 'Indice de transformation' : 'Transformation hint',
      })
      .click();
    await expect(lab.locator('[data-equation-complete]')).toHaveCount(0);
    await input.fill('x<=-2');
    await input.press('Enter');
    await expect(lab.locator('[data-equation-complete]')).toBeVisible();
    await lab.getByRole('combobox').selectOption('3');
    await input.fill('0=1');
    await input.press('Enter');
    await lab.getByRole('combobox').nth(1).selectOption('none');
    await lab
      .getByRole('button', { name: fr ? 'Vérifier S' : 'Check S' })
      .click();
    await expect(lab.locator('[data-equation-complete]')).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(320);
    await page.emulateMedia({ media: 'print' });
    await expect(lab).toBeHidden();
  });
}
