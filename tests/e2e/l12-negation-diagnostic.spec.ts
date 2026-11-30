import { expect, test } from '@playwright/test';

for (const locale of ['fr', 'en'] as const) {
  test(
    'L12 diagnostic supports correction without revealing answers (' +
      locale +
      ')',
    async ({ page }) => {
      const fr = locale === 'fr';
      await page.setViewportSize({ width: 320, height: 900 });
      await page.goto('/' + locale + '/lessons/L12/');
      const lab = page.locator('[data-negation-diagnostic]');
      await lab.scrollIntoViewIfNeeded();
      const answer = lab.locator('input');
      const status = lab.getByRole('status');
      const check = lab.getByRole('button', {
        name: fr ? 'Vérifier cette étape' : 'Check this step',
      });
      const solution = lab.locator('[data-negation-solution]');
      await expect(answer).toBeVisible();
      await expect(check).toBeDisabled();
      await answer.fill('∀x∈ℤ');
      await check.click();
      await expect(answer).toBeFocused();
      await expect(answer).toHaveAttribute('aria-invalid', 'true');
      await expect(status).toContainText(fr ? 'domaine' : 'domain');
      await expect(solution).toHaveCount(0);
      await answer.fill('exists x in R');
      await check.click();
      await expect(lab.locator('li')).toHaveCount(1);
      await answer.fill('¬A∨¬B');
      await check.click();
      await expect(status).toContainText(fr ? 'connecteur' : 'connective');
      await expect(lab.locator('li')).toHaveCount(1);
      await answer.fill('not B and A');
      await check.click();
      await answer.fill('>=');
      await check.click();
      await answer.fill('<');
      await check.click();
      await expect(status).toContainText(fr ? 'égalité' : 'equality');
      await expect(solution).toHaveCount(0);
      await lab
        .getByRole('button', { name: fr ? 'Indice' : 'Hint', exact: true })
        .click();
      await expect(solution).toHaveCount(0);
      await answer.fill('<=');
      await answer.press('Enter');
      await answer.fill('2');
      await answer.press('Enter');
      await expect(solution).toContainText('(x² ≥ 4) ∧ (x ≤ 2)');
      await expect(solution).toContainText(fr ? 'avec aide' : 'with help');
      await lab.locator('select').selectOption('2');
      await expect(solution).toHaveCount(0);
      await answer.fill('∀y∈Y ∃x∈X');
      await check.click();
      await expect(status).toContainText(fr ? 'ordre' : 'order');
      await expect(lab.locator('li')).toHaveCount(0);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(320);
      await page.emulateMedia({ media: 'print' });
      await expect(lab).toBeHidden();
    },
  );
}
